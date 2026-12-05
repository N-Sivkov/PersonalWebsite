# Project memory

## Product intent & audience

- Small personal website: a single individual presenting themselves (bio, interests, achievements) to visitors — likely recruiters, colleagues, acquaintances.
- Spec source of truth lives in the repo: `README.md`, `docs/` (sitemap, diagrams, wireframes for PC and phone).
- Current deliverable: client-side prototype tagged **v0.1 — Initial prototype**; user manages version tagging manually.

## Brand personality & voice

- Personal, professional yet approachable; copy is placeholder demo text.

## Visual design & UX direction

- Content reduced to hero (name/intro + portrait) and content tabs (Biography, Interests, Achievements, Extra); "Start a conversation" and "Selected work & notes" sections were removed; the "Independent designer & developer" tagline and the "Available for thoughtful collaborations…" line are gone.
- Resources tab sits **above** the content menu; both sections span full width within common margins.
- Resource links: icon-only (subtitles removed), "Find me elsewhere" label above GitHub/resume icons, "Email me" label above two email icons (GMail and Outlook as separate icons). Hover/interaction animation is slight enlargement, not shift-right.
- Top utility panel (auth status + login/logout button + language selector) is a thin persistent **header** on desktop; on phone it becomes a **footer** that also contains the privacy statement.
- Privacy statement placement: removed from the header on widescreen, now rendered at the bottom of the page there; on smartphone it stays only inside the fixed bottom footer bar.
- Vertical padding (top/bottom) around main content areas — hero, resources, and tab content — halved from previous values; header/footer and the content menu keep their original padding.
- Language selector: three interactive round elements (same style as resource links, 0.85x scale) in a row left of the login/logout button — not a dropdown. Placeholder-filled for now.
- Three language slots exist, all currently rendering English copy; localization templates are separated and ready.
- Restricted-area preview remains a non-functional client-side modal.
- Self-contained styling (no external font fetches, offline-capable); CSS placeholder portrait; keyboard focus states and accessible labels retained; responsive desktop split → mobile stacked.

## Decisions, constraints & rationale

- Client-only prototype: no backend, database, or real auth until later phases.
- No asset generation/downloads; everything placeholder-based.
- Utility controls isolated in a persistent bar to keep them visible at all times without adding page weight; placed as footer on mobile per phone wireframe logic.
- Content spacing kept deliberately tighter (half padding) to reduce dead space, while utility bars and the tab menu retain padding to preserve visual separation.

## Open questions & assumptions

- Real content (name, bio, links, portrait) not yet provided.
- Auth/server-side behavior for the restricted area is deferred; UX/API design unknown.
- Final visual design (colors, typography, brand assets) not yet specified beyond wireframes.
- Which three languages to target, and translations themselves, are undecided — templates are English-only placeholders.
- Exact privacy-statement styling/positioning at the desktop page bottom may need refinement once real copy exists.