# Build Prompt: Editorial Luxury Hotel Website (Multipage Demo)

## Project Summary
Build a multipage hotel website that feels like a **fashion/editorial magazine site that happens to be a hotel** — not a generic "luxury hotel template." Core identity: massive typography, strict monochrome photography, asymmetrical layouts, restrained cinematic motion, and generous whitespace. This is a master demo template designed to later be repurposed for salons, construction, restaurants, real estate, and other premium businesses by swapping content and imagery.

## Tech Stack
- Framework: React (or Next.js if routing/SSR needed) with a lightweight router for multipage navigation
- Animation: Framer Motion (or GSAP) for scroll/text reveal effects
- Styling: CSS with custom properties (CSS variables) for theming — no heavy component libraries, no glassmorphism, no drop shadows
- Images: Optimized WebP/AVIF, lazy-loaded

## Pages & Structure
1. **Home** — Hero, Introduction, Featured Rooms, Experience, Gallery teaser, Reviews, Final booking CTA
2. **Rooms** — Overview grid, individual room cards, room detail sub-pages, amenities, booking CTA
3. **Experience** — Spa, Pool, Dining, Activities, Local experiences
4. **Gallery** — Full-screen editorial image grid/masonry
5. **About** — Hotel story, architecture, philosophy, team
6. **Contact** — Location, contact details, inquiry form, map
7. **Book** — Dates, guests, room selection, guest details, confirmation

Every page shares a persistent navbar and footer, with page transitions that feel continuous (see Motion section).

## Design System

### Theme
- Strict black & white palette; warm off-white (#F5F3EF or similar) as the only secondary background
- No decorative colors — accents come from photography and typography scale, not color
- High-contrast monochrome photography throughout
- Thin 1px borders/dividers instead of cards, shadows, or rounded corners
- Generous negative space; avoid filling every area

### Typography
- Maximum 2 typefaces total (one display, one body)
- Display: very large (80–160px desktop), condensed/distinctive, tight line-height, sometimes uppercase, used for short confident headlines (e.g. "STAY SOMEWHERE UNFORGETTABLE.")
- Body: simple, highly readable, small size, generous line-height, used sparingly for supporting text (e.g. "A BOUTIQUE HOTEL · CHENNAI · INDIA")
- Avoid multiple font weights — let scale and spacing do the work, not boldness

### Layout
- 12-column grid as the base, broken deliberately in places (oversized headings extending past the grid, full-bleed images, asymmetric text/image pairings)
- Large margins on desktop, tight intentional spacing on mobile
- Should feel art-directed — not rows of uniform cards

### Navigation
- Minimal navbar: `LOGO | ROOMS · EXPERIENCE · GALLERY | BOOK`
- On scroll: navbar shrinks, background shifts transparent → solid, Book button stays pinned/visible
- Mobile: full-screen takeover menu, not a small dropdown

### Imagery
- Full-bleed, edge-to-edge, poster-like photography for key moments (not everything in rounded cards)
- Mix of architecture, room interiors, close-up details, food, landscape, and occasional people
- Square or slightly irregular crops; no gradients, shadows, or excessive rounding

### Interaction Language
- Consistent link/button pattern: text label + arrow that shifts/rotates on hover (e.g. `VIEW ROOM →` becomes `VIEW ROOM ↗` with a subtle image zoom)
- Custom minimal cursor on desktop: dot by default, "VIEW" over images, arrow over links (optional, subtle — not overly animated)

### Motion (cinematic, not flashy)
- Text reveals upward / staggers in on load and on scroll into view
- Images reveal through mask wipes rather than simple fades
- Large headings slide in horizontally on some sections
- Subtle image scale/parallax on scroll
- Smooth cross-fade section transitions
- Occasional horizontal marquee text bands
- Page-to-page transitions: outgoing page fades/slides out, incoming page's giant heading appears first, then images reveal beneath it
- No scroll-jacking — scrolling must always remain smooth and user-controlled
- Respect `prefers-reduced-motion`

### Sound
- No autoplay sound. If included at all, a small optional "SOUND ON/OFF" toggle only.

### Performance
- Optimized WebP/AVIF images, lazy loading below the fold
- Prefer CSS transforms and GPU-friendly properties over heavy JS animation loops
- Keep bundle/animation weight low — visually rich but fast-loading

## Guiding Principle
"Less UI. More composition." Favor the pattern of **image → massive type → small metadata line → arrow link** over conventional card + shadow + icon UI. Every section should read like an editorial magazine spread, reinforcing the black-and-white, high-fashion, high-luxury identity throughout all seven pages.
