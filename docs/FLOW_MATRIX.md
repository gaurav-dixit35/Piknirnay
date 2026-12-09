# Flow matrix (Phase 4 baseline, updated through Phase 7)

The currently available UI supports only the demonstration flow. Numeric profile boundaries are checked by the pure schema; visual end-to-end coverage remains limited.

| Flow / input class | Current expected outcome | Automated coverage |
|---|---|---|
| Landing → choose English → guest demo → season selection → results | Three sample cards, visibly labelled demo | `e2e/core-flow.spec.ts` |
| Soybean + Pune price snapshot | Dated DEMO DATA series with source | `e2e/core-flow.spec.ts`, facade tests |
| Price chart table alternative | Same 12 snapshot points | `e2e/core-flow.spec.ts` |
| Unsupported price crop/market | Honest empty state, filter in URL | `e2e/core-flow.spec.ts` |
| Fertilizer topic list/detail/source/ask expert | Draft-only sourced education with no quantities; expert link stays local | `e2e/fertilizer.spec.ts`, facade tests |
| PWA shell, install affordance and offline state | Manifest, service worker, PNG/SVG icons, production navigation fallback, localized offline banner and synthetic install event | `e2e/pwa-assets.spec.ts`, `e2e/smoke.spec.ts` |
| Direct page routes and browser rendering | 28 routes return visible content without uncaught page errors | `e2e/smoke.spec.ts` |
| Shared navigation locale switch | Marathi/Hindi/English shared labels and document `lang` update | `e2e/smoke.spec.ts` |
| Responsive horizontal overflow | Landing, dashboard, Mandi, fertilizer and admin at 360, 390, 412, 768 and 1280px | `e2e/smoke.spec.ts` |
| Fertilizer locale switching | Page title updates when changing mr/hi/en in place | `e2e/smoke.spec.ts` |
| Demo and notification controls | Explain sample figures and honestly show that live notifications are not connected | `e2e/smoke.spec.ts` |
| Admin chart period | Sample chart changes to one, four or six weeks for the selected interval | `e2e/smoke.spec.ts` |
| Accessibility preferences | Larger text and voice preference persist across reload; voice-off hides read-aloud controls | `e2e/smoke.spec.ts` |
| Keyboard season planning | Select Rabi and continue to the explicit advice abstention state with Space/Enter | `e2e/keyboard.spec.ts` |
| Keyboard Mandi controls | Change market and reset filters with keyboard; URL and chart state update | `e2e/keyboard.spec.ts` |
| Advice availability | Facade returns zero recommendations and a reason until reviewed rules/data exist | `src/lib/schemas.test.ts`, `e2e/keyboard.spec.ts` |
| Worker message contract | Caller-supplied simulation input returns its result and terminates the worker through the typed client | `src/engine/__tests__/engine.test.ts` (injected fake worker) |
| WCAG automated scan | Representative public/farmer/expert/admin pages, themes and locales have no axe WCAG 2.1 A/AA violations | `e2e/accessibility.spec.ts` |
| Farm size | 1–400 guntha equivalent; invalid/excessive inputs rejected | `src/lib/schemas.test.ts` |
| pH | 3.5–10 accepted; outside range rejected | `src/lib/schemas.test.ts` |
| Actual device install/offline, saved advice reopening, GPS denied, missing profile values, all risk variants, complete translated screens and manual keyboard/screen-reader review | Not yet exercised; synthetic install event and local Chromium fallback do not prove deployed device behavior | Pending |

The app has no district/village catalog and no GPS adapter. Do not interpret the absent cases as supported recommendations; later tests must assert no crash and honest abstention/empty state.
