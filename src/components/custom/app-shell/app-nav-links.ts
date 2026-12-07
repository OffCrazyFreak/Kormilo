import type { LinkProps } from "@tanstack/react-router";
import type { AppNavPath } from "@/components/custom/app-shell/app-nav-items";
import areasIndex from "@/content/voditelj-brodice/areas-index";
import lectureZero from "@/content/voditelj-brodice/lecture-0";

export interface IAppNavLink {
	label: string;
	link: LinkProps;
	/** Compared with the current path (and `?mode=` on practice sets) to mark the link active; the longest match wins. */
	matchKey: string;
}

type PracticeSetMode =
	| "mjesovito"
	| "ponavljanje"
	| "pogresni"
	| "slabo"
	| "oznaceno";

function practiceLink(label: string, mode: PracticeSetMode): IAppNavLink {
	return {
		label,
		link: { to: "/vjezba/serija", search: { mode } },
		matchKey: `/vjezba/serija?mode=${mode}`,
	};
}

const LEARN_LINKS: IAppNavLink[] = [
	{ label: "Pregled", link: { to: "/ucenje" }, matchKey: "/ucenje" },
	{
		label: lectureZero.title,
		link: {
			to: "/ucenje/$area/$lesson",
			params: { area: lectureZero.area, lesson: lectureZero.slug },
		},
		matchKey: `/ucenje/${lectureZero.area}/${lectureZero.slug}`,
	},
	...areasIndex.map((area) => ({
		label: area.title,
		link: { to: "/ucenje/$area", params: { area: area.slug } } as LinkProps,
		matchKey: `/ucenje/${area.slug}`,
	})),
];

const PRACTICE_LINKS: IAppNavLink[] = [
	{ label: "Po područjima", link: { to: "/vjezba" }, matchKey: "/vjezba" },
	practiceLink("Sve mješovito", "mjesovito"),
	practiceLink("Za ponoviti danas", "ponavljanje"),
	practiceLink("Pogrešni odgovori", "pogresni"),
	practiceLink("Slaba područja", "slabo"),
	practiceLink("Označena pitanja", "oznaceno"),
	{
		label: "Usmeni ispit",
		link: { to: "/vjezba/usmeno" },
		matchKey: "/vjezba/usmeno",
	},
];

const EXAM_LINKS: IAppNavLink[] = [
	{ label: "Novi probni ispit", link: { to: "/ispit" }, matchKey: "/ispit" },
	{
		label: "Povijest",
		link: { to: "/ispit/povijest" },
		matchKey: "/ispit/povijest",
	},
];

/** Sections that open as an accordion in the sidebar; Početna and Napredak are plain links. */
export const APP_NAV_LINKS: Partial<Record<AppNavPath, IAppNavLink[]>> = {
	"/ucenje": LEARN_LINKS,
	"/vjezba": PRACTICE_LINKS,
	"/ispit": EXAM_LINKS,
};

function matches(key: string, current: string) {
	return current === key || current.startsWith(`${key}/`);
}

/** The one link that matches the current location best, so a lesson marks its chapter and the overview stays exact. */
export function activeNavLink(
	links: IAppNavLink[],
	current: string,
): IAppNavLink | undefined {
	return links
		.filter((link) => matches(link.matchKey, current))
		.sort((first, second) => second.matchKey.length - first.matchKey.length)[0];
}
