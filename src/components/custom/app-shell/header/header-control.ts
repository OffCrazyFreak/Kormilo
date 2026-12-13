const CONTROL_LOOK =
	"rounded-full border border-ink/20 bg-card text-emphasis dark:border-white/20 dark:bg-card";

const CONTROL_INTERACTION =
	"cursor-pointer shadow-none hover:bg-accent hover:text-emphasis focus-visible:outline-hidden focus-visible:ring-[3px] focus-visible:ring-ring/60 dark:hover:bg-accent";

/** The look and the hover and focus style every header control shares: one border and radius on the circles and on the "Prijava" pill. */
export const HEADER_CONTROL_SURFACE = `${CONTROL_LOOK} ${CONTROL_INTERACTION}`;

const CIRCLE_SHAPE = "grid size-11 shrink-0 place-items-center overflow-hidden";

/** A round 44 px header control: the icon buttons and the avatar. */
export const HEADER_CIRCLE = `${CIRCLE_SHAPE} ${HEADER_CONTROL_SURFACE}`;

/** The circle without hover or focus style, for a placeholder that cannot be clicked. */
export const HEADER_CIRCLE_STATIC = `${CIRCLE_SHAPE} ${CONTROL_LOOK}`;

/** The icon size in every header control, the Google logo included. */
export const HEADER_ICON = "size-5";
