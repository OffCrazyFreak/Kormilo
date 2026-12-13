/** The look every header control shares: one border, one radius, one hover and focus style, on the circles and on the "Prijava" pill. */
export const HEADER_CONTROL_SURFACE =
	"cursor-pointer rounded-full border border-ink/20 bg-card text-emphasis shadow-none hover:bg-accent hover:text-emphasis focus-visible:outline-hidden focus-visible:ring-[3px] focus-visible:ring-ring/60 dark:border-white/20 dark:bg-card dark:hover:bg-accent";

/** A round 44 px header control: the icon buttons and the avatar. */
export const HEADER_CIRCLE = `grid size-11 shrink-0 place-items-center overflow-hidden ${HEADER_CONTROL_SURFACE}`;

/** The icon size in every header control, the Google logo included. */
export const HEADER_ICON = "size-5";
