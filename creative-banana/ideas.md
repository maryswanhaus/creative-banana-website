# Creative Banana — Design Brainstorm

## Three Design Approaches

<response>
<idea>
**Design Movement:** Neo-Brutalism meets Editorial Magazine

**Core Principles:**
1. Raw, unapologetic typography — massive type that bleeds off the screen
2. High-contrast black/white base with a single electric accent (banana yellow)
3. Asymmetric layouts with deliberate tension — nothing is centered unless intentional
4. Content-first: let the work breathe, strip away decoration

**Color Philosophy:**
- Background: near-black (#0A0A0A) — makes video thumbnails pop like cinema
- Foreground: pure white for text
- Accent: electric banana yellow (#F5E642) — used sparingly for hover states, underlines, and punctuation
- Secondary: cool grey (#1C1C1C) for card surfaces

**Layout Paradigm:**
- Full-bleed hero with oversized wordmark that scrolls at a parallax rate
- Work section: staggered masonry grid — videos at different sizes, no uniform rows
- Navigation: fixed left-side vertical nav on desktop, hamburger on mobile
- Sections separated by thick typographic dividers (giant numbers or words)

**Signature Elements:**
1. Banana-yellow underline/highlight that animates in on scroll
2. Cursor that transforms into a yellow circle on hover over video cards
3. Giant outlined text ("WORK", "ABOUT") as decorative section headers

**Interaction Philosophy:**
- Hover on video cards: slight scale + reveal play button with yellow ring
- Page transitions: horizontal wipe in yellow
- Scroll-triggered text reveals: lines slide up from below

**Animation:**
- Entrance: staggered text reveal (each word/line slides up with 80ms delay)
- Scroll: parallax on hero image, sticky section labels
- Hover: 200ms ease-out transforms, no bounce

**Typography System:**
- Display: "Space Grotesk" Bold 900 — for hero and section titles
- Body: "DM Sans" Regular 400 — for descriptions and paragraphs
- Accent: "Space Mono" — for labels, categories, metadata
</idea>
<probability>0.08</probability>
</response>

<response>
<idea>
**Design Movement:** Kinetic Swiss Modernism

**Core Principles:**
1. Strict grid with deliberate breaks — the grid exists to be violated
2. Motion as content — every element earns its place through movement
3. Monochromatic with chromatic aberration accents
4. Typography IS the design — words are visual objects

**Color Philosophy:**
- Background: warm off-white (#F7F4EF) — feels like premium paper
- Primary text: deep charcoal (#1A1A1A)
- Accent: vivid orange-yellow (#FFBE00) — energetic, warm, confident
- Structural lines: thin 1px charcoal rules that organize the page

**Layout Paradigm:**
- Horizontal scrolling work section — cinematic filmstrip feel
- Fixed header with animated logo that morphs on scroll
- Split-screen layouts for About page (image left, text right with offset)
- Footer as a full-screen statement

**Signature Elements:**
1. Rotating circular badge/stamp with "CREATIVE BANANA" text
2. Thin horizontal rules that animate across the screen between sections
3. Video cards with a filmstrip border effect

**Interaction Philosophy:**
- Magnetic buttons that pull toward the cursor
- Video hover: desaturate everything else, spotlight the hovered card
- Smooth momentum scrolling

**Animation:**
- Logo: draws itself on page load (SVG stroke animation)
- Section transitions: horizontal lines sweep across
- Cards: 3D tilt on mouse move (subtle, max 5deg)

**Typography System:**
- Display: "Bebas Neue" — tall, condensed, commanding
- Body: "Outfit" Regular — modern, geometric, readable
- Labels: "Courier New" — typewriter feel for metadata
</idea>
<probability>0.07</probability>
</response>

<response>
<idea>
**Design Movement:** Dark Cinematic / Creative Agency

**Core Principles:**
1. Deep dark background that makes video content the star
2. Neon-tinged accents that feel like a film premiere
3. Layered depth — foreground, midground, background elements
4. Confident, minimal copy — let the work speak

**Color Philosophy:**
- Background: deep black (#080808) — pure cinema
- Surface: #111111 for cards
- Accent: electric lime-yellow (#D4FF00) — punchy, modern, unexpected
- Secondary accent: warm amber (#FF9500) for hover states
- Text: crisp white with 80% opacity for body

**Layout Paradigm:**
- Full-viewport hero with animated noise texture overlay
- Work grid: large feature video at top, 2-column grid below
- Floating navigation that becomes opaque on scroll
- About page: full-bleed portrait image with overlaid text

**Signature Elements:**
1. Animated grain/noise texture overlay on hero (CSS-based)
2. Glowing yellow border that appears on card hover
3. "CB" monogram logo mark that pulses subtly

**Interaction Philosophy:**
- Everything responds to cursor position (subtle parallax)
- Video cards: play on hover with smooth fade-in overlay
- Buttons: fill animation from left on hover

**Animation:**
- Hero: text fades in with blur-to-sharp effect
- Cards: stagger in on scroll with opacity + translateY
- Nav: smooth opacity transition, backdrop blur on scroll

**Typography System:**
- Display: "Clash Display" or "Syne" ExtraBold — editorial, distinctive
- Body: "Satoshi" or "General Sans" — clean, modern
- Mono: "JetBrains Mono" — for technical labels
</idea>
<probability>0.09</probability>
</response>

## Selected Approach: Dark Cinematic / Creative Agency

Deep black background, electric lime-yellow (#D4FF00) accent, cinematic depth with grain texture, Syne ExtraBold display font + Satoshi body. Bold, slick, and makes the video work the star.
