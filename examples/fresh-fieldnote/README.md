# Fieldnote

A complete static landing page and working local workshop planner for a fictional independent ceramics studio tool. Open `index.html` directly in a modern browser. No installation, build step, server or network connection is required. Deploy the directory as static files if desired.

## Design contract

- Audience: independent ceramics studios preparing small handbuilding classes.
- Primary action: “Plan your next workshop” navigates to an embedded planner. Update the studio sheet, then download it as a plain-text file.
- Direction: **Silken Flow**, chosen under delegated theme selection. Centered serif promise, italic emphasis, a generous cream canvas, floating framed navigation, deep olive actions, an asymmetric paper-and-pottery product demonstration, soft chapter surfaces and restrained interaction motion.
- Typography: local Georgia for expressive display and editorial notes, Arial for body and controls, monospace for timing and sheet metadata. Fallbacks are declared; no font files or remote font requests.
- Color: warm paper `#f8f5ed`, dark ink `#303b30`, olive action `#354737`, terracotta `#a65c40`, sage chapter surfaces, muted readable supporting copy.
- Visual metaphor: a handbuilt pot growing a small sprig, combined with note lines, represents a studio idea becoming a practical plan.
- Section order: navigation, promise and CTA, illustrated studio sheet, preparation benefits, working planner, fictional-product context, native FAQ disclosures, final CTA, footer.
- Motion: smooth anchor navigation, short button feedback, and a brief settling animation after an explicit plan update. No looping animation. Reduced-motion mode removes transitions, animation and smooth scrolling. Content is visible by default.
- No customer logos, invented endorsements, signup promises or fabricated business metrics.

## Functionality

The planner accepts a workshop name, 1–40 seats, 90/120/150/180 minutes, a clay allowance, a GBP ticket price and start time. It calculates clay with a 10% buffer rounded upward to 0.5 kg; gross ticket revenue at full capacity; and a four-stage timeline. Crossing midnight adds a next-day label. Revenue excludes costs and is explicitly not profit.

“Update my plan” applies edits. Download also applies the current valid inputs so the saved text is current. Validation rejects missing names, whitespace-only names, missing required values and out-of-range values. Names are inserted using `textContent`.

Information remains in page memory. There is no storage, network submission, analytics, account, booking or payment system. Reloading resets the example. Without JavaScript the landing content, example sheet and native FAQs remain available; planning controls are disabled and an explanation is displayed.

## Assets and design references

All graphics were drawn for this build: `assets/logo.svg` (48-unit pot/sprig/note mark), `assets/favicon.svg` (simplified 32-unit mark), `assets/studio.svg` (handbuilt vessels, sprig and tools), the CSS studio sheet, the drawn arrow and the inline 24-unit benefit icons. The example ships with no external photography, remote media or third-party libraries. The logo and favicon are original artwork for this fictional concept; no trademark registration is claimed.

Theme guidance consulted:

- `../../SKILL.md`
- `../../references/design-system.md`
- `../../references/silken-flow.md`
- `../../references/motion-and-qa.md`

This is an adaptation of the documented theme with a new business identity. No analytics or external runtime is used.

## Build report

Tested with installed Google Chrome through Playwright, using the actual local files:

- Captured desktop 1440×1000, 1024×900, tablet 768×1024, phone 390×844 and narrow phone 320×740. All reported no document horizontal overflow.
- Inspected the full desktop screenshot and dedicated 320px artwork/planner viewport screenshots. The narrow full-page capture exhibited repeated image tiles, so viewport captures were used for visual inspection instead. These showed correct page content; this was a screenshot capture issue, not duplicated DOM.
- Checked a main CTA reaches `#planner`, all four FAQs open/close, download emits the intended `.txt`, and its content reflects updated inputs.
- Verified 12 seats at £50 produces £600 gross revenue and 7.5 kg clay; 180 minutes starting 23:30 ends 02:30 the following day. Verified the maximum 40-seat/£1,000 example fits at 320px and produces £40,000 gross and 44 kg clay.
- Rejected zero seats and whitespace-only names. Confirmed markup-like names remain literal text.
- Used keyboard Tab and Enter for the skip link, checked its visible solid focus outline, and Enter/Space for FAQ activation. Reduced-motion emulation reports non-smooth scrolling. A 720px viewport passed an overflow check as an equivalent reflow check for a 1440px viewport at 200%; actual browser zoom was not tested.
- With JavaScript disabled, confirmed heading/example content, explanatory notice and disabled update button. No browser application errors or failed local resource loads were observed.
- Adjusted control borders, small-screen revenue typography, and mobile illustration spacing after inspection. Removed an unnecessary registered-mark glyph from the fictional identity.

Evidence and reproducible scripts are in `qa/`. `test.cjs` and `visual.cjs` reference the existing Playwright installation at `/tmp/velmora-browser/node_modules/playwright` and installed macOS Chrome. They are development checks, not runtime dependencies.

Limitations: tested only in desktop Chrome, with viewport emulation rather than physical devices. Safari, Firefox, screen readers and real printing were not tested. Keyboard checks and color sampling are not a full accessibility audit. Small typography in the illustrative studio sheet is secondary; the interactive planner repeats its useful content in readable text. The planner is a bounded starter worksheet, not kiln scheduling, inventory, costing, availability or a booking platform. Currency is GBP; the generated timeline is intentionally simple and must be adapted to the studio. No deployed URL, social preview image or canonical URL is invented.
