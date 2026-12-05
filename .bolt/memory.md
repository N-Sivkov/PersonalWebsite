# Project memory

## Product intent & audience

- Small personal website: a single individual presenting themselves (bio, interests, achievements, extras) to visitors — likely recruiters, colleagues, acquaintances.
- Spec source of truth lives in the repo: `README.md`, `docs/` (sitemap, use case & component diagrams as .png + PlantUML .txt in `docs/diagrams/`, wireframes for average PC and phone in `docs/wireframes/`).
- Current deliverable: blank prototype — sample text in every segment, CSS placeholder images, no authentication, no server-side, no generated/downloaded assets.

## Brand personality & voice

- Personal, professional yet approachable; copy is placeholder demo text for now.

## Visual design & UX direction

- Wireframe-driven layout: split profile header (name/intro + portrait placeholder) on desktop, stacked sections on mobile.
- Four content sections rendered as tabs (Biography, Interests, Achievements, Extra) — tab switching without page reload.
- Persistent navigation links to GitHub, resume, email.
- Restricted-area preview exists as a non-functional client-side modal (no real sign-in).
- Language selector EN/ES with browser-language detection.
- Self-contained styling; external font fetches were removed so the prototype works offline.
- Responsive: desktop split layout → mobile stacked; keyboard focus states and accessible labels retained.

## Decisions, constraints & rationale

- Client-only prototype: no backend, database, or auth until later phases.
- No asset generation/downloads (except repo communication) to minimize footprint and keep everything placeholder-based.
- Placeholder portrait done in CSS rather than image files.

## Open questions & assumptions

- Real content (name, bio, links, portrait) not yet provided — sample copy stands in.
- Auth/server-side behavior for the restricted area is deferred; UX/API design for it still unknown.
- Final visual design (colors, typography, brand assets) not yet specified beyond wireframes.