# Design system and business adaptation

Give the page one dominant visual event per viewport. Keep body copy around 45–70 characters per line, preserve generous space around the main promise, and use a small repeated gap scale: 8, 12, 16, 24, 32, 48, 64 and 96px. Start with fluid gutters `clamp(20px, 4vw, 64px)` and section padding `clamp(56px, 8vw, 128px)`.

Use semantic tokens (`--surface`, `--ink`, `--accent`, `--action`, `--muted`, `--line`) so a palette change does not break contrast. Give filled buttons explicit foreground colors. Use `:focus-visible` with a 3px outline, provide 44px practical touch targets, and keep links recognizable without color alone.

| Business character | Type direction | Graphic vocabulary | Palette reasoning |
| --- | --- | --- | --- |
| Thoughtful SaaS or knowledge tools | Expressive serif plus clear sans | Sheets, nodes, transformations | Warm neutral with a trustworthy action hue |
| Creative studio or maker tool | Condensed display plus readable sans and mono labels | Frames, stamps, custom marks | Neutral base with one energetic accent |
| Premium service or architecture | Restrained serif plus geometric sans | Plans, measured lines, material silhouettes | Material-derived neutrals and one rich hue |
| Education or community | Friendly readable sans with selective serif | Paths, books, progression | Welcoming accents with readable dark text |
| Technical product | Precise sans plus mono metadata | System diagrams, status panels | Cool or neutral surface with meaningful states |

Choose from the audience and offer, and check language coverage before selecting a display face. Existing brand assets should guide the adaptation rather than being replaced.

## Original asset recipe

Write three nouns and three verbs from the offer. Turn one noun-and-verb pair into a silhouette. Draw the logo on a 48×48 grid and derive a simplified 32×32 favicon. Create sibling icons sharing cap, join, stroke, corner and optical-size rules. Use CSS or SVG for abstract product illustrations and supplied photography when real people or products matter. Record asset ownership and external licenses.

## Layout and production

Use semantic header/nav/main/section/footer, exactly one meaningful h1 and a logical h2/h3 hierarchy. Keep essential content static. A mobile menu reports `aria-expanded`, closes on Escape and returns focus to its trigger. Native `details/summary` is suitable for FAQs. Use `minmax(0, 1fr)`, `min-width:0` and explicit media aspect ratios. Clip only decorative overflow.

Supply title, description, favicon and useful social metadata when a deployment URL exists. Reserve media space, lazy-load below the fold, load only necessary font weights and keep the core action reachable when enhancement fails. Never ship credentials or tracking identifiers in an example.
