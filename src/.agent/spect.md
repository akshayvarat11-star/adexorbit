TASK: Convert the entire website (adexorbit.com, current dark navy + electric blue theme) into a strict BLACK & WHITE (monochrome) theme with glassmorphism. Do NOT change layout, content, copy, routing, component structure, or functionality. Only change the visual theme (colors, backgrounds, borders, shadows, effects).

========================================
1. STRICT MONOCHROME RULE
========================================
- Allowed colors: pure black, white, and neutral grays only (R=G=B).
- REMOVE all blue, navy, cyan, and any tinted color: backgrounds, buttons, badges, borders, glows, gradients, SVG strokes/fills, box-shadows, focus rings, selection color, scrollbar.
- Search the whole codebase (SCSS/CSS, component styles, inline styles, SVG, assets) for any hex/rgb/hsl that is not neutral and replace it.

========================================
2. DESIGN TOKENS (create as CSS variables in global styles, use them everywhere, no hardcoded colors in components)
========================================
:root {
  --black: #000000;
  --white: #ffffff;
  --gray-900: #0a0a0a;
  --gray-800: #141414;
  --gray-700: #1f1f1f;
  --gray-500: #737373;
  --gray-300: #d4d4d4;
  --gray-100: #f5f5f5;

  /* Dark glass (used on black sections) */
  --glass-dark-bg: rgba(255,255,255,0.06);
  --glass-dark-border: rgba(255,255,255,0.14);
  --glass-dark-shadow: 0 8px 32px rgba(0,0,0,0.6);

  /* Light glass (used on white sections) */
  --glass-light-bg: rgba(255,255,255,0.55);
  --glass-light-border: rgba(0,0,0,0.10);
  --glass-light-shadow: 0 8px 32px rgba(0,0,0,0.12);

  --glass-blur: 16px;
}

========================================
3. THE CORE RULE: OPPOSITE COLOR TEXT
========================================
- Black surface -> white text. White surface -> black text. Always.
- Primary text: full contrast (#fff on black, #000 on white).
- Secondary/muted text: white at 70% opacity on black, or #404040 / #525252 on white.
- Never put gray-on-gray text with low contrast. Minimum WCAG AA (4.5:1).
- Implement two theme scopes: `.theme-dark` (black bg, white text) and `.theme-light` (white bg, black text). Components must inherit color from the scope via variables (--bg, --fg, --fg-muted, --border, --glass-bg), not hardcode it.

========================================
4. PAGE STRUCTURE
========================================
- Header/Navbar + Hero: BLACK background, white text.
- Alternate remaining sections between black and white (e.g. Hero black -> Services white -> About black -> Case Studies white -> Contact black -> Footer black) so the black/white contrast is clearly visible down the page.
- Section dividers: 1px border using rgba(255,255,255,0.14) on black, rgba(0,0,0,0.10) on white.

========================================
5. GLASSMORPHISM
========================================
Apply to: navbar (on scroll), cards (services, stats, case studies, testimonials), badge/pill, modals, dropdowns, form containers.

Glass on BLACK sections (dark glass, white text):
  background: var(--glass-dark-bg);
  backdrop-filter: blur(var(--glass-blur)) saturate(140%);
  -webkit-backdrop-filter: blur(var(--glass-blur)) saturate(140%);
  border: 1px solid var(--glass-dark-border);
  box-shadow: var(--glass-dark-shadow);
  border-radius: 16px;
  color: #fff;

Glass on WHITE sections (frosted white glass, black text):
  background: var(--glass-light-bg);
  backdrop-filter: blur(var(--glass-blur)) saturate(140%);
  -webkit-backdrop-filter: blur(var(--glass-blur)) saturate(140%);
  border: 1px solid var(--glass-light-border);
  box-shadow: var(--glass-light-shadow);
  border-radius: 16px;
  color: #000;

IMPORTANT: Glass only looks like glass if there is something behind it to blur. So add soft grayscale backdrop shapes behind glass areas:
  - On black sections: large blurred radial gradients in gray/white at low opacity (e.g. radial-gradient(circle, rgba(255,255,255,0.12), transparent 60%)), plus the existing faint grid lines in white at ~4% opacity.
  - On white sections: large blurred gray blobs (#000 at 8-12% opacity, or #d4d4d4) behind the cards.
  - Add a subtle top-edge highlight on glass: `box-shadow: inset 0 1px 0 rgba(255,255,255,0.25)` (dark) for a realistic glass edge.
- Hover on glass cards: slightly increase background opacity, translateY(-4px), transition 250ms ease.
- Add a fallback for browsers without backdrop-filter: @supports not (backdrop-filter: blur(1px)) { use a solid rgba(10,10,10,0.9) on dark and rgba(255,255,255,0.9) on light }.

========================================
6. COMPONENT SPECS
========================================
Navbar: black glass (rgba(0,0,0,0.6) + blur) fixed on top, white links. Active link ("Home") = white with a 2px white underline (NOT blue). Hover = white at 100%, default = white at 70%.

Primary button ("Get Started"): background #fff, text #000, no blue. Hover: background #e5e5e5, slight lift. On WHITE sections invert: background #000, text #fff.

Secondary button ("Our Services"): transparent glass, 1px border white (rgba 0.3), white text. Hover: bg rgba(255,255,255,0.1). On white sections invert: black border/text.

Badge ("AI-Powered Marketing Platform"): dark glass pill, white text, the blue dot becomes a white dot with a soft white glow.

Hero heading: pure white on black. Paragraph: white at 70%.

Stats (500+, 10B+, 15+, 98%): numbers pure white (or black on white sections), labels muted; optionally wrap each in a glass card.

Orbit graphic (right side of hero): keep the same geometry and animation, but recolor all of it to monochrome: orbit rings = rgba(255,255,255,0.25) strokes, center circle = white with a soft white glow (box-shadow 0 0 40px rgba(255,255,255,0.5)), orbiting dots = white (some at 60% opacity), connecting lines = rgba(255,255,255,0.15). No blue anywhere.

Inputs/forms: dark glass on black sections (white text, white placeholder at 50%), light glass on white sections (black text). Focus ring: 2px white (or black on white sections), not blue.

Links: white on black, black on white, underline on hover.

Footer: black, white text, glass newsletter/contact boxes if present.

Scrollbar: black track, gray-500 thumb. ::selection = white background with black text.

Logo: render fully monochrome. White version on black backgrounds, black version on white backgrounds. Remove any blue/cyan from the SVG (ADEX inside the orbital ring, and the "RBIT" wordmark).

========================================
7. TYPOGRAPHY / SPACING
========================================
Keep existing fonts, sizes, and spacing exactly as they are.

========================================
8. RESPONSIVENESS & PERFORMANCE
========================================
- Must look correct on mobile, tablet, and desktop. On mobile reduce blur to 10px for performance.
- Avoid stacking many nested backdrop-filter elements.
- Use `will-change: transform` only on animated elements.

========================================
9. ACCEPTANCE CHECKLIST (verify before finishing)
========================================
[ ] Zero non-neutral colors remain anywhere (grep for blue/navy/cyan hex values and rgb with unequal channels)
[ ] Every black surface has white text, every white surface has black text
[ ] All cards/navbar/badges/modals have visible glassmorphism with blur + translucent bg + thin border
[ ] Black and white sections alternate clearly down the page
[ ] Buttons, links, focus states, hover states are all monochrome
[ ] Orbit hero graphic and logo are monochrome
[ ] Text contrast meets WCAG AA
[ ] No layout shifts, no broken functionality, no console errors
[ ] Works in latest Chrome, Safari (with -webkit- prefix), Firefox

Deliver: updated global theme file with tokens, updated component styles, and a short summary of the files changed.