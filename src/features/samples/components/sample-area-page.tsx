import { Link, linkOptions } from "@tanstack/react-router";
import { useTranslations } from "use-intl";
import Breadcrumbs from "@/components/custom/layout/breadcrumbs";
import SamplePracticeCta from "@/features/samples/components/sample-practice-cta";
import SampleQuestion, {
	type ISampleQuestion,
} from "@/features/samples/components/sample-question";
import useAreas from "@/lib/content/use-areas";

interface ISampleAreaPageProps {
	area: { slug: string; title: string };
	total: number;
	questions: ISampleQuestion[];
}

export default function SampleAreaPage({
	area,
	total,
	questions,
}: ISampleAreaPageProps) {
	const t = useTranslations("samples.area");
	const tIndex = useTranslations("samples.index");
	const others = useAreas().filter((candidate) => candidate.slug !== area.slug);

	return (
		<main className="min-h-svh bg-background px-5 pt-24 pb-20 text-ink md:px-8 md:pt-28">
			<div className="mx-auto max-w-3xl">
				<Breadcrumbs
					items={[
						{
							label: tIndex("breadcrumb"),
							link: linkOptions({ to: "/pitanja" }),
						},
						{ label: area.title },
					]}
				/>
				<h1 className="mt-3 font-serif text-4xl leading-tight md:text-5xl">
					{t("title", { area: area.title })}
				</h1>
				<p className="mt-4 text-[1.02rem] leading-relaxed text-ink/80">
					{t("intro", { shown: questions.length, total, area: area.title })}
				</p>

				<div className="mt-8 space-y-4">
					{questions.map((question, index) => (
						<SampleQuestion
							key={question.id}
							number={index + 1}
							question={question}
						/>
					))}
				</div>

				<SamplePracticeCta total={total} />

				<nav aria-label={t("otherAreas")} className="mt-8">
					<h2 className="font-serif text-[1.3rem]">{t("otherAreas")}</h2>
					<ul className="mt-3 flex flex-wrap gap-2">
						{others.map((other) => (
							<li key={other.slug}>
								<Link
									to="/pitanja/$area"
									params={{ area: other.slug }}
									className="inline-flex min-h-11 items-center rounded-full border border-ink/15 px-4 text-[0.92rem] font-medium text-ocean hover:border-[#00aef3]/60"
								>
									{other.title}
								</Link>
							</li>
						))}
					</ul>
				</nav>
			</div>
		</main>
	);
}
