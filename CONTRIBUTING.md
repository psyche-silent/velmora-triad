# Contributing to Velmora Triad

Keep the skill portable: Markdown, HTML, CSS and small dependency-free scripts are preferred. Make design rules specific enough to change decisions while leaving room for each business to develop its own identity.

Preserve visible content without JavaScript, respect `prefers-reduced-motion`, use original or properly licensed assets, and never add credentials, tracking identifiers or unverified customer claims. Update `CHANGELOG.md` and bump `VERSION` for user-visible changes.

## Verify locally

```bash
python3 -m http.server 8768
npm run check
```

Explain the user-facing result, the theme or workflow affected, and the checks you ran. Include desktop and phone screenshots for visual changes.
