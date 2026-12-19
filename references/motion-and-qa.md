# Motion, interactions and acceptance

## Motion specification
| Pattern | Trigger | Suggested implementation | Reduced-motion state |
|---|---|---|---|
| Entrance | first viewport entry | IntersectionObserver, opacity + translateY 16–24px, 500–700ms, cubic-bezier(.2,.7,.2,1) | immediately visible |
| Stagger | group enters | 50–80ms between children, cap total delay around 300ms | no delay |
| Button press | pointer/key activation | 120–180ms translate 1–3px, matching shadow reduction | color/border feedback |
| Demo transition | explicit action | transform/opacity, 300–600ms; readable before/after | immediate result |
| Ambient graphic | decorative | slow 6–12s transform; pause control if repeating | static completed frame |
| Scroll progress | scrolling | passive listener + one RAF, scaleX | optional static line |
| Accordion | activation | native details; no height animation required | same functionality |

Preserve essential content without JS. Initialize an observer before adding a class that hides reveal targets. Disconnect observers and cancel frames on teardown. Avoid continuous layout reads and writes, expensive animated filters, giant blur layers, scroll hijacking and mandatory pinned scenes on phones. Pause offscreen media and when the page is hidden. If using GSAP, use context/matchMedia cleanup; never require paid plugins silently.

## Practical verification
Test at 1440×1000, 1024×900, 768×1024, 390×844, and 320×740. Inspect heading wraps, clipped descenders, overlap, line length, nav collapse, sticky-header anchor offsets, art cropping and card order. Check `scrollWidth <= clientWidth` but also inspect visually: clipping can conceal errors. Test keyboard Tab/Shift+Tab, Enter/Space, Escape for menus; visible focus; accessible button names. Check 200% zoom or equivalent reflow. Verify text contrast (4.5:1 ordinary, 3:1 large), nontext controls (3:1), reduced motion and no-JS content. Do not assert a full accessibility audit from a handful of checks.

Exercise every CTA, theme switch, menu, FAQ and demo control. Ensure links point to actual paths or meaningful in-page targets. Downloads must download the indicated file. Do not show success for a network request that was never made. Check console errors and failed local resources. Distinguish font/network failures from application errors. Record viewport, engine, actions, result and limitations.

## Verification protocol
Test the skill with a realistic business brief in an isolated folder. Check the rendered result against the brief and selected theme, and record the prompt, actual checks, successes, failures and fixes. One run measures that run; it does not establish universal model fidelity.

To rerun the examples, make Playwright available to Node, serve the skill root locally, then run `scripts/check-examples.cjs`. Set `PREVIEW_URL` if not using `http://127.0.0.1:8768` and `CHROME_PATH` if using an installed browser. The script is development tooling, not a landing-page runtime dependency.
