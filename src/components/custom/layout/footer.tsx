import { Link } from "@tanstack/react-router";
import { useRef } from "react";
import { useTranslations } from "use-intl";
import FloatingDuck from "@/components/custom/layout/floating-duck";
import FooterWaves from "@/components/custom/layout/footer-waves";
import { GithubIcon, type GithubIconHandle } from "@/components/ui/github-icon";
import {
	LinkedinIcon,
	type LinkedinIconHandle,
} from "@/components/ui/linkedin-icon";
import useIsLanding from "./use-is-landing";
import Wordmark from "./wordmark";

export default function Footer() {
	const landing = useIsLanding();
	const year = new Date().getFullYear();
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
					<p>Kormilo © Jakov Jakovac {year}</p>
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
						href="https://github.com/OffCrazyFreak/kormilo"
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
