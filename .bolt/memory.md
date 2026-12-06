# Project memory

## Product intent & audience

- Small personal website: a single individual presenting themselves (bio, interests, achievements) to visitors — likely recruiters, colleagues, acquaintances.
- Spec source of truth lives in the repo: `README.md`, `docs/` (sitemap, diagrams, wireframes for PC and phone).
- Deliverable: working prototype (tagged **v0.1 — Initial prototype**); user manages version tagging manually.
- Real name is "Nikita Sivkov" (page title); hero copy still placeholder "Alex Morgan".

## Brand personality & voice

- Personal, professional yet approachable; copy is mostly placeholder demo text.

## Visual design & UX direction

- Content: hero (name/intro + portrait) and content tabs (Biography, Interests, Achievements, Extra); "Start a conversation" and "Selected work & notes" sections removed; tagline/availability line gone.
- Resources tab sits **above** the content menu; both sections span full width within common margins.
- Resource links: icon-only, "Find me elsewhere" label above GitHub/resume icons, "Email me" label above GMail and Outlook icons. Hover animation is slight enlargement, not shift-right.
- Top utility panel: thin persistent **header** on desktop; on phone a **footer** also containing the privacy statement. Three-zone layout: auth status left, privacy statement centered, language selector + login/logout button right.
- Vertical padding around main content areas (hero, resources, tabs) halved; header/footer and content menu keep original padding.
- Language selector: three interactive round elements (0.85x scale) in a row, not a dropdown; all three slots render English copy, localization templates ready (EN/RU/KK; KK still placeholder English).
- Login page: labeled username/password fields, return arrow, error area.
- Self-contained styling (no external fonts, offline-capable); CSS placeholder portrait; keyboard focus states and accessible labels retained; responsive desktop split → mobile stacked. Uses CSS vars incl. `--muted` #73817b, `--paper` #f5f7f2, `--accent-strong` (borderline AA on paper).
- SPA re-renders whole tree on language/section changes.

## Decisions, constraints & rationale

- Auth is functional: two predefined credential sets, hashed (PBKDF2 210k) and verified **server-side** in a `authenticate-visitor` edge function before any Supabase call; sessions persist via Supabase; uniform "Invalid credentials" errors. Auth status reflects real username.
- Restricted content served by a `restricted-content` edge function validating the Bearer token; restricted-page button in Extra tab only visible signed in; client redirects to homepage on session loss.
- Password is rewritten via `updateUserById` on every successful login (design flagged as fragile).
- No asset generation/downloads; everything else placeholder-based.
- Utility controls in persistent bar for constant visibility; footer on mobile per phone-wireframe logic.
- No code changes made during the audit (review-only request).

## Open questions & assumptions

- Real content (name, bio, links, portrait) not yet provided; og:image/twitter:image still default Bolt graphic.
- Final visual design (colors, typography, brand assets) unspecified beyond wireframes.
- Which three languages to target, and translations, undecided — English-only placeholders.
- Privacy-statement styling at desktop page bottom may need refinement with real copy.
- Credential management story (how the two accounts are defined/stored, password changes) not yet specified.