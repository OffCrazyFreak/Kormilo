import { motion } from "motion/react";
import { useTranslations } from "use-intl";
import GlassPanel from "@/features/landing/components/glass-panel";
import { pillars } from "@/features/landing/constants/landing-content";
import { MUTE, OCEAN } from "@/features/landing/constants/palette";
import { reveal } from "@/features/landing/utils/reveal";

interface IPillarsSectionProps {
	reduce: boolean;
}

export default function PillarsSection({ reduce }: IPillarsSectionProps) {
	const t = useTranslations("landing.pillars");

	return (
		<section className="relative px-5 py-12 md:px-12">
			<div className="mx-auto max-w-6xl">
				<h2 className="max-w-2xl font-serif text-3xl md:text-4xl">
					{t("title")}
				</h2>
				<div className="mt-8 grid gap-4 md:grid-cols-3">
					{pillars.map((p) => (
						<motion.div
							key={p.id}
							id={p.id}
							className="scroll-mt-20"
							{...reveal(reduce)}
						>
							<GlassPanel className="h-full">
								<h3 className="font-serif text-2xl">
									{t(`${p.messageKey}.name`)}
								</h3>
								<p
									className="mt-1 text-[0.92rem] font-medium"
									style={{ color: OCEAN }}
								>
									{t(`${p.messageKey}.tagline`)}
								</p>
								<p
									className="mt-3 text-[0.94rem] leading-relaxed"
									style={{ color: MUTE }}
								>
									{t(`${p.messageKey}.detail`)}
								</p>
							</GlassPanel>
						</motion.div>
					))}
				</div>
			</div>
		</section>
	);
}
