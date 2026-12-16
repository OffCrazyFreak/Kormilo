# Interactive visuals

The Vizualizacije tab on `/pitanja` lists the interactive lesson blocks by course area. Each row opens the visual with the captions and configurations used in the lessons. New lesson visuals appear there automatically.

## Ten-scene 3D preview

Open a lesson through the Vizualizacije tab or use the gallery links below. The preview covers waves, vessel lights, the four-stroke cylinder, speed over ground, a fix from two bearings, lighthouse flashes, buoy marks, anchoring, knots and boat dimensions.

The existing controls still select the lesson state. The scene projects points in three dimensions onto a canvas. Drag horizontally on waves, the cylinder, the lighthouse, the buoy or a knot to change the view. Vessel lights follow the bearing control. Plotting and measurement views keep a fixed camera so the scale and angles stay meaningful.

| File under `src/components/custom/visuals/shared/stage/` | Role |
| --- | --- |
| `viewport.tsx` | Draws the selected view and pauses the wave animation off screen. |
| `scene.ts` | Projects points, orders faces by depth and draws lines and labels. |
| `harbour.ts` | Shares the boat, sea, sky and lighthouse between lessons. |

| Automatic | Check by hand |
| --- | --- |
| Lessons, the public tab and the gallery share the same visual components. | Confirm each lesson variant in the gallery, including question views that hide answers. |
| Existing message keys supply labels in Croatian, English, German and Italian. | Check the longest labels on a phone. Text inside a canvas cannot wrap like HTML. |

The preview needs no new package or environment setting. It keeps the original drawings for browsers without a canvas context, for selected question views and for other lesson modes such as the two-stroke cycle and the single-landmark bearing rule. The boat and seabed are schematic. The lesson calculations supply the numbers.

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
- `pnpm check` warns about the first rule with `scripts/check-nested-surfaces.mjs`; what it can and cannot see is in [DEVELOPMENT.md](./DEVELOPMENT.md#nested-surface-check).
- `VisualFrame` is the one surface around a figure. Inside a `FlatSurface` (`src/components/custom/surface/flat-surface.ts`), as in a lesson check block or a review item, it drops its border, shadow and padding, and the question feedback keeps only its green or red left rule.

## Conventions

- Mobile first at 375 px, SVG drawings or projected canvas scenes, Motion for playback controls. Animations start on their own unless the reader asked for reduced motion; then they wait for the play button.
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
