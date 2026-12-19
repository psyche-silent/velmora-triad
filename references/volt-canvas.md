# Theme 2 — Volt Canvas

Volt Canvas is a bold graphic direction for creative studios, events, maker tools and expressive portfolios. Use condensed display type, visible borders, hard shadows, offset composition and a small mono status language.

## Tokens

| Role | Value |
| --- | --- |
| Background | `#fbfaee` |
| Ink | `#1b1c15` |
| Primary accent | `#ccff00` |
| Secondary accent | `#d43f00` |
| Cobalt | `#0047ff` |
| Surface variant | `#e4e3d7` |
| Desktop/mobile gutter | `64px` / `16px` |
| Hard shadow | `8px 8px 0 #1b1c15` |

Anton works for uppercase display type, Hanken Grotesk for body copy and Space Mono for labels. Start at 120px/110px desktop and 64px/60px phone for the display face; body 16px/24px; mono labels 14px/20px. Scale dense headlines and reduce shadow offsets on small screens.

## Composition

Lead with an asymmetric manifesto hero, a business-specific graphic, a framed demonstration, four process steps, one running ribbon, supplied proof and an oversized final action. Use square buttons, visible outlines and hard shadows. Cards should expose borders and direct titles. A real business object—crate, toolkit, recipe card or instrument—makes the illustration memorable.

CSS geometry is useful for original art: a 12×14 pixel grid with 3px cells, positioned blocks, window chrome, tool labels or simple orbital lines. Draw a new object for each business instead of borrowing a character or icon.

## Motion and responsive behavior

Use a 120–180ms button press with a 1–3px shift and matching shadow reduction. Decorative loops can run 6–12 seconds and need a pause control. Use `requestAnimationFrame` for scroll progress, IntersectionObserver for media playback and cleanup for every observer/frame. Keep the native cursor. Stack hero and project columns under 768px and keep controls touch friendly.
