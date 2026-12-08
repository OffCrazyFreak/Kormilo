import type { ReactNode } from "react";

/** The tap area around a header circle: 36 px, larger than the 26 px circle drawn inside it. */
export const HEADER_CIRCLE_TAP_AREA =
	"group grid size-9 place-items-center rounded-full outline-none focus-visible:ring-[3px] focus-visible:ring-ring/60";

interface IHeaderCircleProps {
	children: ReactNode;
}

/** A round header control as large as the compass in the logo (26 px). */
export default function HeaderCircle({ children }: IHeaderCircleProps) {
	return (
		<span className="relative grid size-[26px] place-items-center overflow-hidden rounded-full border border-ink/20 bg-card text-primary group-hover:bg-accent dark:border-white/20">
			{children}
		</span>
	);
}
