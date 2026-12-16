import { Link } from "@tanstack/react-router";
import { ChevronRight } from "lucide-react";
import { useTranslations } from "use-intl";
import AreaIcon from "@/components/custom/content/area-icon";
import SamplePracticeCta from "@/features/samples/components/sample-practice-cta";
import SampleTabs from "@/features/samples/components/sample-tabs";
import useAreas from "@/lib/content/use-areas";

export default function SamplesIndexPage() {
	const t = useTranslations("samples.index");
	const areas = useAreas();

	return (
		<main className="min-h-svh bg-background px-5 pt-28 pb-20 text-ink md:px-8 md:pt-32">
			<div className="mx-auto max-w-4xl">
				<p className="font-mono text-[0.74rem] tracking-[0.22em] text-ocean">
					{t("eyebrow")}
				</p>
				<h1 className="mt-3 font-serif text-4xl leading-tight md:text-5xl">
					{t("title")}
				</h1>
				<p className="mt-4 max-w-2xl text-[1.02rem] leading-relaxed text-ink/80">
					{t("intro")}
				</p>

				<SampleTabs />

				<ul className="mt-8 grid gap-3 sm:grid-cols-2">
					{areas.map((area) => (
						<li key={area.slug}>
							<Link
								to="/pitanja/$area"
								params={{ area: area.slug }}
								className="flex h-full items-center gap-4 rounded-2xl border border-ink/10 bg-card p-4 text-ink hover:border-[#00aef3]/60"
							>
								<span className="grid size-12 shrink-0 place-items-center rounded-xl bg-tint text-ocean">
									<AreaIcon name={area.icon} className="size-6" />
								</span>
								<span className="min-w-0 flex-1">
									<span className="block font-semibold">{area.title}</span>
									<span className="mt-1 block text-[0.9rem] text-ink/65">
										{area.summary}
									</span>
								</span>
								<ChevronRight
									className="size-5 shrink-0 text-ocean"
									aria-hidden="true"
								/>
							</Link>
						</li>
					))}
				</ul>

				<SamplePracticeCta />
			</div>
		</main>
	);
}
