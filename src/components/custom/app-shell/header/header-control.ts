const CONTROL_LOOK =
	"rounded-full border border-ink/20 bg-card text-emphasis dark:border-white/20 dark:bg-card";

const CONTROL_INTERACTION =
	"cursor-pointer shadow-none hover:bg-accent hover:text-emphasis focus-visible:outline-hidden focus-visible:ring-[3px] focus-visible:ring-ring/60 dark:hover:bg-accent";

/** The look and the hover and focus style every header control shares: one border and radius on the circles and on the "Prijava" pill. */
export const HEADER_CONTROL_SURFACE = `${CONTROL_LOOK} ${CONTROL_INTERACTION}`;

const CIRCLE_SHAPE =
	"grid size-8 shrink-0 place-items-center rounded-full md:size-9 group-data-[collapsible=icon]:md:size-8";

// The border box is 32 px (36 from md); an invisible layer grows the tap area to 44 px without changing what is drawn. The 1 px border is not part of the inset, so 7 px (5 px from md) reach 44 px.
const HIT_AREA =
	"relative before:absolute before:-inset-[7px] before:content-[''] md:before:-inset-[5px]";

/** A round header control, 32 px on a phone and 36 px from md, with a 44 px tap area: the icon buttons and the avatar. */
export const HEADER_CIRCLE = `${CIRCLE_SHAPE} ${HIT_AREA} ${HEADER_CONTROL_SURFACE}`;

/** The tap area of the "Prijava" pill, 32 px high on a phone and 36 px from md, for its `h-8 md:h-9` size. */
export const HEADER_PILL_HIT_AREA =
	"relative before:absolute before:-inset-y-[7px] before:inset-x-0 before:content-[''] md:before:-inset-y-[5px]";

/** The circle without hover or focus style, for a placeholder that cannot be clicked. */
export const HEADER_CIRCLE_STATIC = `${CIRCLE_SHAPE} ${CONTROL_LOOK}`;

/** The icon size in every header control, the Google logo included: 16 px on a phone, 18 px from md. */
export const HEADER_ICON = "size-4 md:size-[18px]";
