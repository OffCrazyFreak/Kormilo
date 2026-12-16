# Public landing page

The public route renders the translated sections in `src/features/landing/components/landing-page.tsx` before the 3D module loads. It uses the same study destinations as the header. Below 768 px the hero also exposes them outside the menu. The header starts transparent and switches to the full wordmark over a fading glass layer after 38 px of scrolling. The footer overlaps the water by its measured height. On this route the duck wears a cap and rides the same waves as the boat, so the footer omits the second duck and its decorative waves. Other footers keep them. The sample question link now reads “Primjeri” in Croatian and uses the equivalent short label in each locale. The compact navy installation offer waits until the hero leaves the viewport and hides again on return. Other routes keep their normal header and installation prompt.

The Riva wordmark uses Georgia with a wheel in place of the first o. The owner selected the navy version for light surfaces and the ivory version for dark ones. The compass arrow keeps its gold faces. Check both versions in the sidebar and header. The #pocni link leaves 70 px above the closing heading to clear the fixed header. The Google sign-in button depends on the existing sign-in settings. For screenshots, verify that it appears in the header and both calls to action when enabled.

## How scrolling drives the scene

- `scene/voyage.ts` measures the real sections and maps scroll position to a continuous journey. Check its stops when adding or moving a section. Opening a question, changing viewport size or loading a font can change their positions. The shade canvas follows the text boxes across section boundaries.
- `scene/journey.ts` moves the coast past the boat and frames the marina, the overhead chart, the lighthouse and the anchorage. The same progress controls daylight, wake and anchor depth. Scrolling back reverses the journey.
- `scene/renderer.ts` loads on the client and reuses the [Offshore lesson models](./VISUALS.md). The water and hull share the wave amplitude and clock. The title uses the official wheel paths between the background and vessel render passes. The real heading remains available to screen readers.
- With reduced motion the scene holds still between scroll positions. The browser preloads only the marina image for the current width. If WebGL fails, the context is lost or the [shared frame check](./VISUALS.md) detects sustained stalls, `scene/illustration.ts` paints the chart, the lesson hull, dusk and the anchorage at the current scroll position. This separate download needs no Three.js. It redraws only when the size or progress changes. The six stills in `public/riva` remain available if Canvas 2D or the download fails. Keep the hero stills free of lettering so the HTML heading appears once.

## Check a change

Open the public route signed out at 375 and 1440 px. Compare the boat, wheel and shoreline against the approved Riva at the same scroll position. Follow each study link, open search and the mobile menu, expand a question, scroll to the anchor and back, then repeat with reduced motion and WebGL disabled. Check all six locales for wrapping. Course facts and dates follow [SEO.md](./SEO.md).

The design uses [The Pudding's sticky graphic approach](https://pudding.cool/process/scrollytelling-sticky/) so normal document scrolling controls a single backdrop. [Wally](https://www.wally.com/en-us/) and [Riva Yacht](https://www.riva-yacht.com/en-us/) informed the open navigation above the boat.
