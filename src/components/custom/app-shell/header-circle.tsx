import type { ReactNode } from "react";

/** The tap area around a header circle: 44 px, larger than the 32 px circle drawn inside it. */
export const HEADER_CIRCLE_TAP_AREA =
	"group grid size-11 place-items-center rounded-full focus-visible:outline-hidden focus-visible:ring-[3px] focus-visible:ring-ring/60";

interface IHeaderCircleProps {
	children: ReactNode;
}

/** A round header control as large as the compass in the logo (32 px). */
export default function HeaderCircle({ children }: IHeaderCircleProps) {
	return (
		<span className="relative grid size-8 place-items-center overflow-hidden rounded-full border border-ink/20 bg-card text-emphasis group-hover:bg-accent dark:border-white/20">
			{children}
		</span>
	);
}
