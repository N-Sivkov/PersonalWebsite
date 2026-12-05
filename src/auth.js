import { supabase } from './supabase.js';

export async function getSession() {
  const { data, error } = await supabase.auth.getSession();
  if (error) throw new Error('Unable to read the authentication session.');
  return data.session;
}

export function listenForAuthChanges(callback) {
  const { data } = supabase.auth.onAuthStateChange((_event, session) => {
    callback(session);
  });
  return () => data.subscription.unsubscribe();
}

export async function signInWithCredentials(username, password) {
  const { data, error } = await supabase.functions.invoke('authenticate-visitor', {
    body: { username, password },
  });

  if (error || !data?.session?.access_token || !data.session.refresh_token) {
    throw new Error('Invalid username or password.');
  }

  const { data: sessionData, error: sessionError } = await supabase.auth.setSession({
    access_token: data.session.access_token,
    refresh_token: data.session.refresh_token,
  });

  if (sessionError || !sessionData.session) {
    throw new Error('Unable to start the authentication session.');
  }

  return sessionData.session;
}

export async function signOut() {
  const { error } = await supabase.auth.signOut();
  if (error) throw new Error('Unable to end the authentication session.');
}

export async function getRestrictedContent() {
  const { data, error } = await supabase.functions.invoke('restricted-content');
  if (error) {
    const requestError = new Error('Unable to load restricted information.');
    requestError.status = error.context?.status;
    throw requestError;
  }
  if (typeof data?.paragraph !== 'string') {
    throw new Error('Unable to load restricted information.');
  }
  return data.paragraph;
}
