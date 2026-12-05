# Project memory

## Product intent & audience

- Small personal website: a single individual presenting themselves (bio, interests, achievements) to visitors — likely recruiters, colleagues, acquaintances.
- Spec source of truth lives in the repo: `README.md`, `docs/` (sitemap, diagrams, wireframes for PC and phone).
- Deliverable: working prototype (tagged **v0.1 — Initial prototype**); user manages version tagging manually.

## Brand personality & voice

- Personal, professional yet approachable; copy is placeholder demo text.

## Visual design & UX direction

- Content reduced to hero (name/intro + portrait) and content tabs (Biography, Interests, Achievements, Extra); "Start a conversation" and "Selected work & notes" sections removed; tagline and availability line gone.
- Resources tab sits **above** the content menu; both sections span full width within common margins.
- Resource links: icon-only, "Find me elsewhere" label above GitHub/resume icons, "Email me" label above GMail and Outlook icons (separate). Hover/interaction animation is slight enlargement, not shift-right.
- Top utility panel is a thin persistent **header** on desktop; on phone it becomes a **footer** that also contains the privacy statement. Both variants share a three-zone layout: auth status left, privacy statement centered, language selector + login/logout button right.
- Vertical padding around main content areas (hero, resources, tabs) halved; header/footer and content menu keep original padding.
- Language selector: three interactive round elements (resource-link style, 0.85x scale) in a row left of the login/logout button — not a dropdown. Placeholder-filled; all three slots render English copy, localization templates ready.
- Login page: labeled username/password fields, return arrow, error area.
- Self-contained styling (no external fonts, offline-capable); CSS placeholder portrait; keyboard focus states and accessible labels retained; responsive desktop split → mobile stacked.

## Decisions, constraints & rationale

- Authentication is now functional: two predefined credential sets validated **server-side**; sessions persist securely. Auth status text ("Logged in as x" / "You are not logged in") now reflects the real logged-in username.
- Restricted area: sensitive-info button in Extra tab visible only when signed in; restricted page protected server-side and redirects to homepage if session ends.
- No asset generation/downloads; everything else remains placeholder-based.
- Utility controls isolated in a persistent bar for constant visibility; footer on mobile per phone wireframe logic; three-zone bar chosen for left–center–right separation on both breakpoints.

## Open questions & assumptions

- Real content (name, bio, links, portrait) not yet provided.
- Final visual design (colors, typography, brand assets) not yet specified beyond wireframes.
- Which three languages to target, and translations, undecided — English-only placeholders.
- Exact privacy-statement styling at the desktop page bottom may need refinement once real copy exists.
- Credential management story (how the two accounts are defined/stored, password changes) not yet specified.