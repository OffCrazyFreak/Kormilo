import { useTranslations } from "use-intl";
import type { Direction } from "@/components/custom/visuals/iala-buoy-explorer/pass-diagram";
import type { IMark } from "@/components/custom/visuals/shared/buoy/buoy-marks";

const LEAVE_ON_PORT_ENTERING = new Set(["port", "preferred-channel-starboard"]);

/** Returns a function that writes which side to pass a mark on. */
export function useDescribePass() {
	const t = useTranslations("visuals.iala-buoy-explorer");
	const tMarks = useTranslations("visuals.shared-buoy.marks");

	// Lateral marks flip sides when you leave harbour; every other mark is passed the same way both ways.
	return function describePass(mark: IMark, direction: Direction): string {
		if (mark.group !== "lateral") {
			return tMarks(`${mark.id}.pass`);
		}

		const portWhenEntering = LEAVE_ON_PORT_ENTERING.has(mark.id);
		const onPort =
			direction === "inbound" ? portWhenEntering : !portWhenEntering;

		return t("lateralPass", {
			direction,
			side: onPort ? "port" : "starboard",
		});
	};
}
