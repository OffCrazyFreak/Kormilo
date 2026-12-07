import {
	BookOpen,
	ClipboardCheck,
	Gauge,
	House,
	ListChecks,
	type LucideIcon,
} from "lucide-react";

export type AppNavPath =
	| "/pocetna"
	| "/ucenje"
	| "/vjezba"
	| "/ispit"
	| "/napredak";

export interface IAppNavItem {
	to: AppNavPath;
	label: string;
	icon: LucideIcon;
}

/** Sidebar order: the home page first, then the learning path. */
export const APP_NAV_ITEMS: IAppNavItem[] = [
	{ to: "/pocetna", label: "Početna", icon: House },
	{ to: "/ucenje", label: "Učenje", icon: BookOpen },
	{ to: "/vjezba", label: "Vježba", icon: ListChecks },
	{ to: "/ispit", label: "Ispit", icon: ClipboardCheck },
	{ to: "/napredak", label: "Napredak", icon: Gauge },
];

/** Phone order: Početna in the middle, learning and progress on the left, practice and exam on the right. */
const BOTTOM_NAV_ORDER: AppNavPath[] = [
	"/napredak",
	"/ucenje",
	"/pocetna",
	"/vjezba",
	"/ispit",
];

export const BOTTOM_NAV_ITEMS: IAppNavItem[] = BOTTOM_NAV_ORDER.flatMap(
	(to) => APP_NAV_ITEMS.find((item) => item.to === to) ?? [],
);
