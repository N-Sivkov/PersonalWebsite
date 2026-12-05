import { createClient } from "npm:@supabase/supabase-js@2.45.4";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, PUT, DELETE, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Authorization, X-Client-Info, Apikey",
};

const credentials = {
  Test1: {
    email: "test1@personal-website.invalid",
    salt: "Drfj7YdnonZN+bkRqQd2iw==",
    hash: "sEQ5/aMBWBT6FpIqpJCo3hJtNgMDL07EA3/NFg63/dw="
  },
  TestNumberTwo: {
    email: "testnumbertwo@personal-website.invalid",
    salt: "kWottLrQ639ble2uFQXEVA==",
    hash: "aV5X9mxvJlscSC2oZ4485+opdGeOg+movaotCfFItfc=",
  },
};

const encoder = new TextEncoder();

function jsonResponse(body: unknown, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { ...corsHeaders, "Content-Type": "application/json" },
  });
}

function decodeBase64(value: string) {
  return Uint8Array.from(atob(value), (character) => character.charCodeAt(0));
}

function encodeBase64(value: ArrayBuffer) {
  return btoa(String.fromCharCode(...new Uint8Array(value)));
}

async function matchesCredential(username: string, password: string) {
  const record = credentials[username as keyof typeof credentials];
  if (!record) return false;

  const key = await crypto.subtle.importKey(
    "raw",
    encoder.encode(`${username}:${password}`),
    { name: "PBKDF2" },
    false,
    ["deriveBits"],
  );
  const derived = await crypto.subtle.deriveBits(
    {
      name: "PBKDF2",
      salt: decodeBase64(record.salt),
      iterations: 210000,
      hash: "SHA-256",
    },
    key,
    256,
  );

  return encodeBase64(derived) === record.hash;
}

Deno.serve(async (request: Request) => {
  if (request.method === "OPTIONS") {
    return new Response(null, { status: 200, headers: corsHeaders });
  }

  try {
    if (request.method !== "POST") {
      return jsonResponse({ error: "Method not allowed" }, 405);
    }

    const body = await request.json();
    const username = typeof body?.username === "string" ? body.username.trim() : "";
    const password = typeof body?.password === "string" ? body.password : "";

    if (!username || !password || !(await matchesCredential(username, password))) {
      return jsonResponse({ error: "Invalid credentials" }, 401);
    }

    const supabaseUrl = Deno.env.get("SUPABASE_URL");
    const serviceRoleKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
    const anonKey = Deno.env.get("SUPABASE_ANON_KEY");

    if (!supabaseUrl || !serviceRoleKey || !anonKey) {
      return jsonResponse({ error: "Authentication is unavailable" }, 503);
    }

    const adminClient = createClient(supabaseUrl, serviceRoleKey, {
      auth: { autoRefreshToken: false, persistSession: false },
    });
    const signInClient = createClient(supabaseUrl, anonKey, {
      auth: { autoRefreshToken: false, persistSession: false },
    });

    const { data: usersData, error: usersError } = await adminClient.auth.admin.listUsers({
      page: 1,
      perPage: 1000,
    });

    if (usersError) return jsonResponse({ error: "Authentication is unavailable" }, 503);

    const record = credentials[username as keyof typeof credentials];
    let user = usersData.users.find((candidate) => candidate.email === record.email);

    if (!user) {
      const { data: createdUser, error: createError } = await adminClient.auth.admin.createUser({
        email: record.email,
        password,
        email_confirm: true,
        user_metadata: { display_name: username },
      });
      if (createError || !createdUser.user) {
        return jsonResponse({ error: "Authentication is unavailable" }, 503);
      }
      user = createdUser.user;
    } else {
      const { error: updateError } = await adminClient.auth.admin.updateUserById(user.id, {
        password,
        user_metadata: { display_name: username },
      });
      if (updateError) {
        return jsonResponse({ error: "Authentication is unavailable" }, 503);
      }
    }

    const { data: sessionData, error: signInError } = await signInClient.auth.signInWithPassword({
      email: record.email,
      password,
    });

    if (signInError || !sessionData.session) {
      return jsonResponse({ error: "Authentication is unavailable" }, 503);
    }

    return jsonResponse({ session: sessionData.session, username });
  } catch (_error) {
    return jsonResponse({ error: "Authentication is unavailable" }, 500);
  }
});
