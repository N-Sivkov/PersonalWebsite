# Project memory

## Product intent & audience

- Small personal website: a single individual presenting themselves (bio, interests, achievements) to visitors — likely recruiters, colleagues, acquaintances.
- Spec source of truth lives in the repo: `README.md`, `docs/` (sitemap, diagrams, wireframes for PC and phone).
- Current deliverable: client-side prototype tagged **v0.1 — Initial prototype**; user manages version tagging manually.

## Brand personality & voice

- Personal, professional yet approachable; copy is placeholder demo text.

## Visual design & UX direction

- Content reduced to hero (name/intro + portrait) and content tabs (Biography, Interests, Achievements, Extra); "Start a conversation" and "Selected work & notes" sections removed; tagline and availability line gone.
- Resources tab sits **above** the content menu; both sections span full width within common margins.
- Resource links: icon-only, "Find me elsewhere" label above GitHub/resume icons, "Email me" label above GMail and Outlook icons (separate). Hover/interaction animation is slight enlargement, not shift-right.
- Top utility panel is a thin persistent **header** on desktop; on phone it becomes a **footer** that also contains the privacy statement. Both desktop and mobile variants share a three-zone layout: authentication status left, privacy statement centered, language selector + login/logout button right.
- Authentication status text: "Logged in as x" or "You are not logged in", driven by a placeholder boolean (default false → not-logged-in message).
- Privacy statement: at bottom of page on widescreen, inside the fixed bottom footer bar on smartphone; now center-aligned.
- Vertical padding around main content areas (hero, resources, tabs) halved; header/footer and content menu keep original padding.
- Language selector: three interactive round elements (resource-link style, 0.85x scale) in a row left of the login/logout button — not a dropdown. Placeholder-filled.
- Three language slots exist, all rendering English copy; localization templates separated and ready.
- Restricted-area preview remains a non-functional client-side modal.
- Self-contained styling (no external fonts, offline-capable); CSS placeholder portrait; keyboard focus states and accessible labels retained; responsive desktop split → mobile stacked.

## Decisions, constraints & rationale

- Client-only prototype: no backend, database, or real auth until later phases; login state is a placeholder boolean.
- No asset generation/downloads; everything placeholder-based.
- Utility controls isolated in a persistent bar for constant visibility; footer on mobile per phone wireframe logic.
- Three-zone utility bar (status / privacy / controls) chosen for clear left–center–right separation on both breakpoints.
- Halved content padding reduces dead space; utility bars and tab menu keep padding for visual separation.

## Open questions & assumptions

- Real content (name, bio, links, portrait) not yet provided.
- Auth/server-side behavior for the restricted area deferred; actual login state and "x" identity source unknown.
- Final visual design (colors, typography, brand assets) not yet specified beyond wireframes.
- Which three languages to target, and translations, undecided — English-only placeholders.
- Exact privacy-statement styling at the desktop page bottom may need refinement once real copy exists.