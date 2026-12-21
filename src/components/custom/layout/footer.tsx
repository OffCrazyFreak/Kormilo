import { Link } from "@tanstack/react-router";
import { useRef, useSyncExternalStore } from "react";
import { useTranslations } from "use-intl";
import FloatingDuck from "@/components/custom/layout/floating-duck";
import FooterWaves from "@/components/custom/layout/footer-waves";
import { GithubIcon, type GithubIconHandle } from "@/components/ui/github-icon";
import {
	LinkedinIcon,
	type LinkedinIconHandle,
} from "@/components/ui/linkedin-icon";
import { REPOSITORY_URL, SITE_NAME } from "@/lib/product/identity";
import Wordmark from "./brand/wordmark";
import useIsLanding from "./use-is-landing";

const zagrebYear = new Intl.DateTimeFormat("en", {
	timeZone: "Europe/Zagreb",
	year: "numeric",
});

function copyrightYear() {
	return zagrebYear.format(new Date());
}

// An offline copy may still contain last year's server-rendered date.
function initialYear() {
	if (typeof document === "undefined") return copyrightYear();
	return (
		document.querySelector<HTMLTimeElement>("time[data-copyright-year]")
			?.dateTime || copyrightYear()
	);
}

function subscribeToYearChange(update: () => void) {
	let timer: number;
	function refresh() {
		window.clearTimeout(timer);
		// Zagreb is on CET on January 1. Browser timers accept at most 2^31 - 1 ms.
		const nextYear = Number(copyrightYear()) + 1;
		const midnight = Date.parse(`${nextYear}-01-01T00:00:00+01:00`);
		timer = window.setTimeout(
			refresh,
			Math.max(0, Math.min(midnight - Date.now(), 2_147_483_647)),
		);
		update();
	}
	refresh();
	document.addEventListener("visibilitychange", refresh);
	window.addEventListener("pageshow", refresh);
	return () => {
		window.clearTimeout(timer);
		document.removeEventListener("visibilitychange", refresh);
		window.removeEventListener("pageshow", refresh);
	};
}

export default function Footer() {
	const landing = useIsLanding();
	const year = useSyncExternalStore(
		subscribeToYearChange,
		copyrightYear,
		initialYear,
	);
	const linkedinRef = useRef<LinkedinIconHandle>(null);
	const githubRef = useRef<GithubIconHandle>(null);
	const t = useTranslations("layout.footer");

	return (
		<footer
			data-riva={landing || undefined}
			className="relative overflow-hidden border-t border-border bg-background px-4 pt-1.5 pb-5 sm:pb-1.5"
		>
			{!landing && (
				<>
					<FooterWaves />
					<FloatingDuck />
				</>
			)}
			<div className="page-wrap relative z-10 flex flex-wrap items-center justify-between gap-x-4 text-xs text-muted-foreground">
				{landing && <Wordmark />}
				<div className="flex flex-wrap items-center gap-x-4 gap-y-1">
					<p>
						{`${SITE_NAME} © Jakov Jakovac`}{" "}
						<time data-copyright-year dateTime={year}>
							{year}
						</time>
					</p>
					<nav aria-label={t("siteNav")} className="flex gap-3">
						<Link
							to="/pitanja"
							className="-my-3.5 rounded-sm py-3.5 whitespace-nowrap text-muted-foreground underline-offset-2 hover:text-foreground hover:underline"
						>
							{t("samples")}
						</Link>
					</nav>
					<nav aria-label={t("legalNav")} className="flex flex-wrap gap-x-3">
						<Link
							to="/pravila-privatnosti"
							className="-my-3.5 rounded-sm py-3.5 whitespace-nowrap text-muted-foreground underline-offset-2 hover:text-foreground hover:underline"
						>
							{t("privacy")}
						</Link>
						<Link
							to="/uvjeti-koristenja"
							className="-my-3.5 rounded-sm py-3.5 whitespace-nowrap text-muted-foreground underline-offset-2 hover:text-foreground hover:underline"
						>
							{t("terms")}
						</Link>
					</nav>
				</div>
				<div className="-mr-2.5 ml-auto flex items-center">
					<a
						href="https://www.linkedin.com/in/jakov-jakovac/"
						target="_blank"
						rel="noreferrer"
						aria-label="LinkedIn"
						className="group -my-2.5 grid size-11 cursor-pointer place-items-center"
						onMouseEnter={() => linkedinRef.current?.startAnimation()}
						onMouseLeave={() => linkedinRef.current?.stopAnimation()}
						onFocus={() => linkedinRef.current?.startAnimation()}
						onBlur={() => linkedinRef.current?.stopAnimation()}
					>
						<span className="rounded-md p-1 transition-colors group-hover:bg-accent group-hover:text-foreground">
							<LinkedinIcon
								ref={linkedinRef}
								size={16}
								className="pointer-events-none"
							/>
						</span>
					</a>
					<a
						href={REPOSITORY_URL}
						target="_blank"
						rel="noreferrer"
						aria-label="GitHub"
						className="group -my-2.5 grid size-11 cursor-pointer place-items-center"
						onMouseEnter={() => githubRef.current?.startAnimation()}
						onMouseLeave={() => githubRef.current?.stopAnimation()}
						onFocus={() => githubRef.current?.startAnimation()}
						onBlur={() => githubRef.current?.stopAnimation()}
					>
						<span className="rounded-md p-1 transition-colors group-hover:bg-accent group-hover:text-foreground">
							<GithubIcon
								ref={githubRef}
								size={16}
								className="pointer-events-none"
							/>
						</span>
					</a>
				</div>
			</div>
		</footer>
	);
}
