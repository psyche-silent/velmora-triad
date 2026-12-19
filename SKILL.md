---
name: velmora-triad
description: Design and build responsive, animated business landing pages in three directions—Silken Flow editorial, Volt Canvas graphic, or Loom Fusion hybrid—with original brand assets.
---

# Velmora Triad

Use this skill when a user wants a distinctive, responsive landing page rather than a generic template. Deliver working files and a short QA report.

## Choose a direction

If the user has not chosen a theme, ask: “Which direction would you like: Silken Flow (calm editorial), Volt Canvas (bold graphic), or Loom Fusion (editorial warmth with graphic energy)?” Recommend one from the business, audience and offer when the user delegates the choice.

Read [the design system](references/design-system.md), the selected theme guide, and [motion and QA](references/motion-and-qa.md) before implementation:

- [Silken Flow](references/silken-flow.md): expressive serif, generous space and calm product storytelling.
- [Volt Canvas](references/volt-canvas.md): condensed display type, hard borders, asymmetric composition and tactile motion.
- [Loom Fusion](references/loom-fusion.md): editorial warmth with a framed graphic layer.

## Build workflow

1. Write a design contract: audience, primary action, chosen direction, typography roles, semantic colors, visual metaphor, section order, motion purpose and asset provenance.
2. Establish tokens first: surface, ink, accent, action, muted text, display/body/label families, fluid type, spacing, gutters, content width, borders, radii, shadows and motion durations.
3. Build semantic content in a useful order: navigation → clear promise and CTA → domain-specific visual demonstration → benefits/process → supplied evidence → objections/FAQ → final action and footer. Never invent metrics, endorsements or certifications.
4. Draw an original vector mark and matching icon family from the business’s actual objects and actions. Use a 24×24 icon grid, consistent strokes or a deliberate solid/pixel family, and a favicon that remains readable at 16px. Give decorative SVGs `aria-hidden="true"` and accessible names to icon-only controls.
5. Create the desktop and mobile composition, meaningful links and useful demo states. A local-only form or demo must say so and must not imply a real submission.
6. Add motion after the static page works. If the user asks for scroll animation or a motion-rich page, explicitly implement a section entrance/progression, a domain-specific demo transition and interaction feedback. Follow [motion and QA](references/motion-and-qa.md): visible default content, reduced motion, pause controls for repeating decoration and keyboard equivalents to hover.
7. Test 1440px, 1024px, 768px, 390px and 320px widths, keyboard focus, reduced motion and no-JavaScript behavior. Inspect screenshots and record what was actually tested, failures, fixes and limitations.
8. Deliver source files, preview instructions, the design contract, asset provenance and a brief QA report.

## Adaptation rules

Preserve a direction’s hierarchy, spacing logic, composition and interaction character, then create a new business identity. Choose fonts appropriate to the business and language. Change the palette and visual metaphor to match the offer. Do not reuse unrelated product interfaces, characters, photography, claims or brand marks. Theme choice must change composition and motion, not only colors.

Keep essential content static and visible. Use semantic header/nav/main/section/footer, exactly one meaningful h1, logical heading order, 44px practical touch targets, visible `:focus-visible`, `prefers-reduced-motion`, accessible mobile menus, native details/summary for FAQs, reserved media space and responsive grids with `minmax(0, 1fr)`. Never hide overflow to conceal a layout problem.

## Examples

Open [the three working examples](references/example-builds.md). The examples are demonstrations of the skill and are not templates to rebrand blindly. The fresh Fieldnote example shows how the skill adapts to a fictional ceramics workshop planner with original identity and a local interactive demo.
