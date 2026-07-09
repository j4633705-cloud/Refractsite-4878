# Design.md — Cluely Landing Page Recreation

Pixel-fidelity recreation of the attached screenshot (Cluely marketing site). This is NOT a redesign — every layout, spacing, color, and typography decision below is extracted directly from the source screenshot.

## Typography
- Font family: `Inter` (closest available match to the screenshot's rounded-geometric sans; loaded via Google Fonts)
- Headings: bold/extrabold, tight tracking, dark charcoal `#1a1d21`
- Body: regular weight, gray `#5b616e`
- Large section headers ~40-56px, hero ~64px

## Colors
- Background base: very light blue-gray `#eef1f7` fading to white `#ffffff` and back to a pale blue-lavender at footer `#e4e9f5`
- Text primary: `#17191c`
- Text secondary / muted: `#6b7280`
- Blue accent (links, "Get for Mac" button): gradient `#4f9bff → #2f6fed`
- Black (Windows button, header CTA): `#111214`
- Card surfaces: white `#ffffff` / very light gray `#f5f6fa` with soft shadow `0 20px 40px rgba(30,41,80,0.08)`
- Ghost/faded text (layered word stack): `#c9cdd6`

## Layout
- Max content width: `1120px` centered
- Section vertical padding: ~96-140px desktop
- Generous whitespace between hero and feature sections
- Two/three column grids for feature cards, gap ~24px
- Rounded corners: cards `20-24px`, buttons `9999px` (pill) for primary CTAs, `14px` for smaller UI chips

## Components
- Pill nav bar, transparent, logo left, links center-left, dark pill CTA right
- Primary CTA buttons: blue gradient pill ("Get for Mac", Apple logo) and black pill ("Get for Windows", grid icon)
- Floating keyboard-key illustrations (rounded squares with arrow/cmd glyphs, soft blue glow, slight rotation) decorate hero and footer CTA
- Layered "ghost text" stack effect (gray oversized words behind bold black emphasized phrase)
- Colorful diagonal sunburst gradient screenshot mockup (macOS menu bar chrome + floating translucent widget cards)
- 3-up feature card grid with mock UI screenshots inside rounded gray containers
- App screenshot mockup (sidebar + content + right panel) for "tells you where you went wrong" section
- FAQ accordion, simple rows with chevron, divider lines
- Footer: 5-column link grid + logo + compliance badges + bottom bar with copyright and social icons

## Motion
- Subtle fade/slide-up on scroll for each section (CSS-based, one pass, no scroll-jank)
- Floating keyboard icons gently bob (CSS keyframe float)
- Hover: buttons scale slightly + deepen shadow; FAQ rows expand on click
