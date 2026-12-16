import { useTranslations } from "use-intl";
import VisualFrame from "@/components/custom/visuals/visual-frame";
import {
	Accordion,
	AccordionContent,
	AccordionItem,
	AccordionTrigger,
} from "@/components/ui/accordion";
import SampleTabs from "@/features/samples/components/sample-tabs";
import type { getSampleVisuals } from "@/features/samples/server/sample-visuals.functions";

interface ISampleVisualsPageProps {
	areas: Awaited<ReturnType<typeof getSampleVisuals>>;
}

export default function SampleVisualsPage({ areas }: ISampleVisualsPageProps) {
	const t = useTranslations("samples");
	const visualTitle = useTranslations("visualGallery.titles");

	return (
		<main className="min-h-svh bg-background px-5 pt-28 pb-20 text-ink md:px-8 md:pt-32">
			<div className="mx-auto max-w-4xl">
				<h1 className="font-serif text-4xl leading-tight md:text-5xl">
					{t("tabs.visuals")}
				</h1>
				<p className="mt-4 max-w-2xl text-base leading-relaxed text-ink/80">
					{t("visuals.intro")}
				</p>

				<SampleTabs />

				<Accordion
					type="single"
					collapsible
					className="mt-8 space-y-8 motion-reduce:[&_[data-slot=accordion-content]]:animate-none"
				>
					{areas.map((area) => (
						<section key={area.slug} aria-labelledby={area.slug}>
							<h2 id={area.slug} className="mb-2 font-serif text-2xl">
								{area.title}
							</h2>
							{area.visuals.map((visual) => (
								<AccordionItem
									key={visual.id}
									value={`${area.slug}/${visual.id}`}
									className="border-ink/12 first-of-type:border-t"
								>
									<AccordionTrigger className="min-h-11 items-center py-2 text-base font-semibold motion-reduce:transition-none motion-reduce:[&>svg]:transition-none">
										{visualTitle(visual.id)}
									</AccordionTrigger>
									<AccordionContent>
										<div className="space-y-4">
											{visual.variants.map(({ caption, props }) => (
												<VisualFrame
													key={JSON.stringify([props ?? {}, caption])}
													visual={visual.id}
													caption={caption}
													props={props}
												/>
											))}
										</div>
									</AccordionContent>
								</AccordionItem>
							))}
						</section>
					))}
				</Accordion>
			</div>
		</main>
	);
}
