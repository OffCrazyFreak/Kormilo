import {
	CalendarClock,
	CircleX,
	Flag,
	type LucideIcon,
	Map as MapIcon,
	Shuffle,
	TrendingDown,
} from "lucide-react";
import type { PracticeMode } from "@/lib/practice/practice-search";

export interface IPracticeModeInfo {
	mode: PracticeMode;
	/** Names the mode's title, description and empty text under `practice.modes`. */
	messageKey: "byArea" | "mixed" | "wrong" | "weak" | "flagged" | "due";
	icon: LucideIcon;
}

export const PRACTICE_MODE_INFO: Record<PracticeMode, IPracticeModeInfo> = {
	podrucje: {
		mode: "podrucje",
		messageKey: "byArea",
		icon: MapIcon,
	},
	mjesovito: {
		mode: "mjesovito",
		messageKey: "mixed",
		icon: Shuffle,
	},
	pogresni: {
		mode: "pogresni",
		messageKey: "wrong",
		icon: CircleX,
	},
	slabo: {
		mode: "slabo",
		messageKey: "weak",
		icon: TrendingDown,
	},
	oznaceno: {
		mode: "oznaceno",
		messageKey: "flagged",
		icon: Flag,
	},
	ponavljanje: {
		mode: "ponavljanje",
		messageKey: "due",
		icon: CalendarClock,
	},
};

/** Hub order: the two open sets first, then the ones built from the learner's own answers. */
export const HUB_MODES: PracticeMode[] = [
	"podrucje",
	"mjesovito",
	"ponavljanje",
	"pogresni",
	"slabo",
	"oznaceno",
];
