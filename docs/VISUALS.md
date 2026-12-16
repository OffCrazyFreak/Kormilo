# Interactive visuals

The Vizualizacije tab on `/pitanja` lists the interactive lesson blocks by course area. Each row opens the visual with the captions and configurations used in the lessons. New lesson visuals appear there automatically.

## Scenes, diagrams and charts

The browser preference on `/preference` applies to lessons, the gallery and the landing page. In 2D, Stage uses the interactive diagram without mounting the renderer. The default 3D option keeps automatic recovery. Fixed charts and question diagrams keep their original presentation. The plotting tools use their SVG version in 2D.

The same 43 lesson components run in the course, the question bank and the gallery. The four chart exercises use flat SVG artwork so that a camera cannot change a measured angle or distance. Their coastlines, depth bands and landmarks are original teaching examples. Never use these charts for navigation.

Dividers have two pointed legs. Set the tips on two chart positions, then move them to the latitude scale without changing the opening to read the distance.

Chart reading, scale, dividers and plotting triangles share the harbour in `shared/offshore/chart-paper.tsx`. The user asked to bring back the original Offshore dividers, “tamo isto imaš i kartu pa možeš to sve spojiti da je konzistentno”. The artwork follows the conventions in [Croatian Hydrographic Institute chart symbols](https://www.hhi.hr/Portals/0/adam/HHI/6e1t08WED06ac5q2gmn8Qg/PdfView/ZIK.pdf). Keep Croatian chart abbreviations and place names on the paper while translating the explanations. Tap a mark and zoom to check its position. The blue band ends at the 10 m contour. Changing scale keeps the same 500 m square near the piers centred. The triangle view crops to open water.

In the colour exercise, selecting land, shallow water or deep water highlights every matching shape on the same chart, including separate islands and bays. Point symbols and individual numbers keep the ring.

Choose a sounding by tapping its number or use the keyboard to pick a depth from the number controls. Drag A or B, or focus a pin and use the arrow keys. Transfer the unchanged divider span to the right edge. The chart uses 136 drawing units per minute of latitude. Check that the two displayed readings subtract to the displayed distance, including at the drag limits.

The pressure lesson uses the same relief as the wind map. Its [isobars](https://weather.metoffice.gov.uk/maps-and-charts/surface-pressure) join equal pressures. Wind and contours share a coordinate system. Check the [Northern Hemisphere flow](https://www.weather.gov/lmk/basic-fronts) in both directions and pause the trails to inspect the arrows. The independent barometer uses sample hourly readings and shows a three-hour change once three hours have elapsed, following the [DHMZ observation format](https://meteo.hr/podaci.php?param=europa_n&section=podaci_vrijeme). Exam mode hides wind, controls and interpretations. Assistive technology reads the same seven samples as the plot.

Thirty-seven components, including the plotting triangles on their flat chart, can render a scene with Three.js, a JavaScript library for building and drawing 3D models. It uses WebGL 2, the browser interface for drawing with the graphics processor. If the browser cannot provide it, the lesson still works with a diagram or text.

| Part | What the app does automatically | What you set up |
| --- | --- | --- |
| Visibility | `shared/offshore/stage.tsx` loads the renderer when a scene comes into view. If a shader fails to link or a later frame fails, drawing stops and the diagram takes over. The wave exercise shares the last rendered time with its diagram so that a paused hull stays in place. It pauses offscreen and releases the canvas, geometry, textures and materials after 1.5 seconds away or immediately on unmount. | Wrap the lesson diagram in `Stage`. Keep measured chart surfaces flat. |
| Scene | Studio models get a plain background. Outdoor scenes share the water, lighting and coastline. Controls within a lesson reuse the canvas. A changed model rebuilds the scene while a changed frame updates the existing objects. | Register the builder in `shared/offshore/assemble.ts`. Put geometry changes in `model` and live slider values or playback in `frame`. |
| Questions | `VisualFrame` keeps the 3D scene out of unanswered questions. | Supply a diagram or text that hides the answer. Check both states in the gallery. |

The landing page and each mounted 3D lesson use separate instances of `src/lib/animation/frame-cadence.ts`. After two warm-up intervals, three consecutive gaps of at least 250 ms or six of eight gaps of at least 100 ms switch that scene to its existing diagram. This measures the time between draw callbacks, including browser scheduling. It does not time the GPU. Hidden tabs, scene changes, resizing, pauses and idle draws restart the sample. Lesson animation and idle landing waves skip callbacks under the 30 fps cap. While following scroll, the voyage can draw on every browser frame. A question still follows its answer visibility rules.

We compared [GitHub's globe](https://github.blog/engineering/engineering-principles/how-we-built-the-github-globe/) and [Drei’s interval sampling](https://github.com/pmndrs/drei/blob/master/src/core/PerformanceMonitor.tsx) with our lower frame cap. In local Chromium at 375 and 1440 CSS pixels, median intervals on a GTX 1060 were 33 to 34 ms. With software rendering they were 378 and 666 ms on Riva, and 226 and 320.5 ms in the wave lesson. Replaying these traces switched only the software runs. The cutoffs aim to catch sustained stalls and leave isolated pauses alone. Retest on physical phones before tuning for smaller delays.

- Use the learner's A or B setting for the default boat. An explicit vessel in an exercise takes precedence. Open the fleet under collision situations to inspect the sailboat, trawler and tow separately.
- Drag to rotate a free camera. Shift plus the wheel zooms and a double click resets the view. With the canvas focused, use the arrows, plus, minus and Home. Fixed cameras keep viewing sectors and measurements aligned with the controls.
- Knot paths are in `knot-steps/paths.ts`. Each movement ends at a path point with a matching instruction in each locale. Playback holds the finished knot for two seconds. Check pause, scrubbing, reduced motion and changing knots while paused.

The [Sunwake development notes](https://developers.openai.com/showcase/sunwake) informed how the model samples water height at the bow, stern and sides. The [PhET interviews](https://phet.colorado.edu/publications/archive/Phet%20Interview%20Paper.htm) informed the use of sliders with immediate visual feedback. Keep the lesson's own state authoritative for lights, vessel positions and instruments.

## Offshore lessons

The first sea scene builds the water and coastal meshes. Each of the five hull types is prepared on first use, after merging its parts. These templates stay in memory for the page lifetime and never enter a scene. Each scene gets its own geometry and materials so closing one view cannot dispose another view’s resources. Keep navigation lights, transforms, weather and animation state on the individual scene. See the [Three.js resource lifetime guide](https://github.com/mrdoob/three.js/blob/r180/manual/en/how-to-dispose-of-objects.html).

The water shader uses world positions and computes its own normals. Build the 220 by 220 grid directly into position and index buffers. Keep the 16-bit indices within 65,536 vertices. Restart frame timing on every resize notification. Resize the drawing buffer only when its dimensions or pixel ratio change.

For a repeatable comparison, open the wave exercise at 26° with a wave height of 1.15 m. Compare the first open and repeated opens separately, with playback paused at the same time. Check both boat categories and compare the resulting pixels at the same viewport size.

All 43 visual components use one set of lesson controls. The first ten in `shared/offshore/lessons/offshore-lessons.ts` cover wave heading, vessel lights, engine cycles, speed over ground, bearing fixes, lighthouse characteristics, IALA marks, anchoring, knots and boat dimensions. The question bank, gallery and course all render them through `VisualFrame`. The app needs no extra service, environmental setting or stored preference for this.

The next twenty follow the order of the gallery after skipping those ten. They cover cardinal marks, day shapes, sound signals, collisions, compass courses, radio calls, spelling, Adriatic winds, Beaufort force, navigation areas, plotting triangles, wind and current directions, propeller walk, person overboard, bilge ventilation, cooling, Adriatic circulation, harbour entry, first aid and distress scenarios.

The final thirteen cover battery connections, Adriatic boats, chart dividers, chart reading, scale, coastal clearance, fire and wind, fuelling, manoeuvring signals, mooring, overtaking, pressure systems and VHF channels. Keep the three paper exercises flat. On the coastal display, the ruler, boat and distance arrows must use the same zero. On the overtaking display check both the light sectors and the lane. Compare the number of lines and attachment points in both mooring views. Moving the fire heading or selecting a radio channel should update the existing scene.

When resuming work, including after a conversation summary, first reread the linked research and inspect both approved examples, Offshore v3 and Offshore-10-r180. Follow [Sunwake](https://developers.openai.com/showcase/sunwake) for water, motion and spray, [GPU Gems](https://developer.nvidia.com/gpugems/gpugems/part-i-natural-effects/chapter-1-effective-water-simulation-physical-models) for surface detail and [Velocity Loop](https://developers.openai.com/showcase/velocity-loop) for repeated playtests. Compare the actual app against the first ten at the same camera angle, lighting and control settings. Check model details, readable instruments and the effect of each control. Test each new scene with and without WebGL at 375 and 1440 pixels. Keep these instructions in this document.

- Navigation lamps and their posts share local coordinates on each hull. Check the bow, beam and stern at different elevations, including both tow lengths. In 2D the hull and lamps share the same mounting points. Lights-only questions keep their separate signal layout.
- The plotting exercise keeps the paper in SVG and overlays two [extruded](https://threejs.org/docs/pages/ExtrudeGeometry.html) set squares with an [orthographic camera](https://threejs.org/docs/pages/OrthographicCamera.html). The same coordinates drive the SVG fallback and pointer targets. One clock draws the route, places the squares, slides the first along the fixed guide and reveals the bearing. Playback holds at the end for two seconds and repeats. Dragging or seeking pauses the clock. Check both the forward and reciprocal courses with and without WebGL. Unanswered questions show only the original route. See the [University of Hawaiʻi chart exercise](https://manoa.hawaii.edu/exploringourfluidearth/physical/navigation-and-transportation/wayfinding-and-navigation/activity-navigating-nautical-charts) for the parallel transfer.
- The harbour and narrow channel share a double-ended ferry inspired by [Biokovo](https://www.jadrolinija.hr/en/fleet-ship/biokovo). Check both ramps against the direction arrows from overhead. The engine bay uses the [Jabsco blower drawing](https://www.xylem.com/siteassets/brand/jabsco/resources/manual/35440-technical-data-sheet.pdf) as a visual reference for the motor, housing and mounts. The moving rotor stays separate from the fixed geometry.
- Wind and circulation always use the same interactive north-up relief map. The arrows show simplified patterns, not a forecast. The navigation area bands use a square root scale to keep the nearshore distances visible. Beaufort force controls the appearance of the sea and sky. The simulated amplitude is illustrative.
- The VHF display follows the selected channel, letter or scenario. Check radio actions, including transmission and feedback, without changing the learner's answer when graphics support is lost.
- Pause the bilge blower during ventilation and check that the flow stops in both views. Leave the propeller direction arrow and labels out of unanswered questions.

The 960 by 1020 pixel background in `shared/sea/adriatic.webp` combines [Natural Earth land outlines](https://raw.githubusercontent.com/nvkelso/natural-earth-vector/master/geojson/ne_10m_land.geojson) and [shaded relief](https://naturalearth.s3.amazonaws.com/50m_raster/SR_50M.zip), both [public domain](https://www.naturalearthdata.com/about/terms-of-use/). The 320 by 340 diagram maps degrees east to `160 + 35 * (longitude - 15.95)` and degrees north to `170 - 48 * (latitude - 42.9)`. Compare the arrows with [Ocean Science, figure 1](https://os.copernicus.org/articles/14/1461/2018/index.html). Check all wind directions, the Strait of Otranto and the northern turn at phone width.

The first aid and rescue scenes share the person model. Compare the poses with [St John Ambulance](https://www.sja.org.uk/first-aid-advice/recovery-position/), [Resuscitation Council UK](https://www.resus.org.uk/professional-library/2025-resuscitation-guidelines/adult-basic-life-support-guidelines) and [RNLI](https://rnli.org/water-safety/float). The lesson determines which cues appear. Check both fall directions and the moment the ring enters the water.

Inspect curved hulls from the bow and the beam. The surface shares normals along each side while retaining a distinct transom. Look for floating rails, lamps and visible facets on nearby islands. In the speed lesson, switch between the harbour run and both inline currents. Confirm that the canvas stays mounted and the run resets.

The owner chose “Interaktivni 2D za svih deset, uz više posla za izradu i provjeru”. The scene follows the browser preference at startup, with 3D as the default. There is no separate switch inside the lesson. If a lesson has already fallen back after a rendering failure, reopen it to try 3D again. Changing the preference in a different tab does not clear that failure for the open lesson. If WebGL 2 cannot start or its context is lost, `Stage` replaces only the scene with its interactive SVG or canvas view. Keep the lesson state above `Stage` so the same sliders, buttons and playback positions drive either view. Tests that count canvases alone will misidentify the 2D knot and wave drawings. Look for `canvas[data-engine]` to identify a Three.js scene.

- On waves, the hull and the two 2D cross sections sample the same surface in `wave-heading/motion.ts`. If the formula changes, update the water shader and slope in `shared/offshore/ocean.ts` too. The instrument readings follow the hull, and [instanced droplets](https://github.com/mrdoob/three.js/blob/r180/src/objects/InstancedMesh.js) follow the water at the bow.
- The [Three.js material guide](https://threejs.org/docs/pages/MeshStandardMaterial.html) recommends environment lighting. `assemble.ts` creates a small reflection map for the active scene. The renderer releases it on unmount. Its drawing buffer has a pixel budget following the [responsive rendering guide](https://threejs.org/manual/en/responsive.html).
- For the two-bearing exercise, open `/vizuali?v=bearing-fix&i=3`. The first variant teaches the 45° and 90° rule. In the speed exercise, select the cross current for the harbour run. In anchoring, switch to the overhead view to turn the wind.
- For visual checks, open the gallery at 375 and 1440 pixels. Compare against the Offshore reference at the same angle and height. In a local test tab, change a control, trigger `webglcontextlost` on the active Three.js canvas and use the same control again. Also test with WebGL 2 disabled before opening the scene. Check the stern width arrow, every knot, the heading stops and the light quiz in particular.

## Checking the knots

The owner asked for the final pull to show the finished shape. Both views use `knot-steps/strand.ts`. After the last pass, the control points move to their dressed positions in 1.85 seconds at normal speed. The two-second hold is independent of playback speed. Seek to 100 percent to inspect a finished knot, then scrub backwards to check the same crossing while loose. Question illustrations use the final shape without captions. The animation illustrates the path and tightening. It does not simulate loads or friction.

Check the later strand against the earlier one at each crossing from overhead. Keep the [bowline](https://www.animatedknots.com/bowline-knot) eye open, the [figure eight](https://www.animatedknots.com/figure-8-knot) lobes distinct and the [clove hitch](https://www.animatedknots.com/clove-hitch-knot-rope-end) turns outside the rail. In the [reef knot](https://www.animatedknots.com/square-knot), the orange strand goes under, over and under from left to right in each row. The [sheet bend](https://www.animatedknots.com/sheet-bend-knot) returns under its own diagonal. The [anchor hitch](https://www.animatedknots.com/anchor-hitch-knot) passes under both turns before the final half hitch. When changing coordinates, sample both curves at intermediate times and compare the separation of nonadjacent segments with the sum of their radii, including the ring and rail.

## Adding a prop or a visual

When you add a prop or a visual, add the prop combination to `src/features/visual-gallery/constants/gallery-variants.ts` too; nothing enforces it.

## QA gallery

`/vizuali?v=<visual-id>` shows one visual, and `&i=<n>` one of its variants, which is handy for screenshots.

## Containers

Depth is the page background, then one surface, then at most one tint-only inset.

- A bordered, ringed or shadowed surface inside another surface is not allowed. Exceptions: an inset figure or media frame with its inner border removed, controls, quiz options, inputs, chips, and dark device or scene screens (the radio, the buoy and light panels).
- A tint-only inset or callout inside a surface is allowed: a muted background with no border, ring or shadow, a smaller radius than its parent (`rounded-xl` inside the `VisualFrame`), one level only, and nothing boxed inside it except controls. Where a tinted box would hold another box, the innermost becomes plain text, optionally with a coloured rule on its left (the advice line in the Adriatic wind card, the drowning note in first aid).
- Rows divided by hairlines (`border-t border-ink/12`, `divide-y`) are always fine.
- A sheet or dialog restarts the count, one overlay at a time.
- `pnpm check` warns about the first rule with `scripts/checks/check-nested-surfaces.mjs`; what it can and cannot see is in [DEVELOPMENT.md](./DEVELOPMENT.md#nested-surface-check).
- `VisualFrame` is the one surface around a figure. Inside a `FlatSurface` (`src/components/custom/surface/flat-surface.ts`), as in a lesson check block or a review item, it drops its border, shadow and padding, and the question feedback keeps only its green or red left rule.

## Conventions

- Check at 375 px first and then at 1440 px. Animations start on their own unless the reader asked for reduced motion; then they wait for the play button.
- On iPhone the silent switch mutes the signal player's sound.
- A player calls `takeOverSound` (`shared/current-sound.ts`) before it starts, so two sounds never play over each other.
- Questions reuse visuals as media. Render question media with `<VisualFrame hideAnswer>` until the learner answers: every visual then leaves out the names, labels, worked results and built-in quizzes that would give the answer away, and shows only the drawing. Drop `hideAnswer` after answering to show the full visual.
- Question media never sets a quiz mode (`identify`, `pass`, `quiz`, `drill`, `order`, `builder`): after answering, `hideAnswer` drops and the visual would ask its own second question. Use the explore props instead. When the drawing or sound itself is the correct answer (a stern light, a fog signal, a worked result) or shows nothing useful until answered, set `media.revealOnly` so it appears only after answering.
- The pure logic in the visuals' `.ts` files has no automatic tests, so check a changed visual in the running app.
- Some visuals give the answer away even with `hideAnswer`, so check the question before using one as media: the buoy marks show a steady lamp without the rhythm timer, because the flash count names a cardinal mark; the cooling, propeller, overtaking, wave heading, bearing and speed visuals show the geometry the question asks about; `fuelling-order` and the tug in `ship-lights-viewer` hide their content on purpose, so they are incomplete drawings, not full ones.
- A step or choice that no longer applies is hidden or locked instead of left active: the harbour rules list only the steps that apply to the scenario, the man overboard side buttons lock once the run starts (`OptionButtons` has a `disabled` prop), and a one-colour light in the sector demo ignores the sectors.
- Where a visual simplifies the lesson it says so on the drawing or in the card (the mooring springs, the Adriatic outline, the 150 m and 300 m coast distances). Each visual keeps to the lesson text and its questions; facts beyond them are marked in the card.
- Controls use the shadcn components in `src/components/ui/`, not bare browser controls: text fields use `ui/input.tsx`, the vessel picker uses `ui/select.tsx`, and sliders use the stock `ui/slider.tsx` through `shared/visual-slider.tsx` (and `shared/labelled-slider.tsx` when a label and value sit above it). The one native control is the quiz answer radios and checkboxes ([APP-SHELL.md](./APP-SHELL.md)). `visual-slider` takes a single number, names the thumb from `aria-label` or `aria-labelledby`, passes `aria-valuetext` through, and takes its colour from `--slider-accent` (default: the primary colour; set `[--slider-accent:#ffb43c]` on a dark panel); its track follows the text colour. A touch that starts off the thumb is ignored, so a swipe over the track scrolls the page instead of changing the value; the thumb has a 44 px tap area. Arrows, Home and End work as on a native slider; PageUp, PageDown and Shift with an arrow always jump 10 steps, because Radix does not let that be changed (on the wind-direction slider that is 150°). Clicking a slider's label focuses its thumb.
- A visual with steps ends its step controls with `shared/reset-button.tsx` (icon only, "Vrati na početak" as its name and tooltip), disabled on the first step, so the learner can return to the start in one tap; quizzes, sliders and play or replay animations do not use it.
- Inside a visual the selector, the drawing and the status box are 16 px apart (`space-y-4` on the root); a drawing and its own control row are 8 px apart, blocks inside a status box 12 px. See the spacing steps in [DEVELOPMENT.md](./DEVELOPMENT.md#spacing).
- Containers inside a visual follow the rule under "Containers" below.
- The tinted status note under a drawing is `shared/status-box.tsx` (`StatusBox`, a tinted note without a border, with `as` for a paragraph, definition list or fold) and a play button with its note is `shared/play-row.tsx` (`PlayRow`); use them instead of copying the classes.

The heading slider snaps after a pointer drag. Keyboard arrows keep one-degree precision, including near a cardinal direction, and the named buttons select exact directions. Snapping on every arrow key would trap the thumb near the same mark. Fullscreen follows the browser state even when the browser refuses a request. The light timeline clamps seeks to the selected period.

## Limits

The 2D views illustrate the same task from fixed directions. Camera orbit and 3D reflections are specific to the 3D scene. The instrument panel, answer-hidden drawings and some quizzes use dedicated views. The remaining visuals keep their existing controls and chart behavior. These exercises simplify motion and distances for study.
