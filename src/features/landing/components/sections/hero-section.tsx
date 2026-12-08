import { useTranslations } from "use-intl";
import FreeChip from "@/features/landing/components/free-chip";
import LandingCtas from "@/features/landing/components/landing-ctas";
import Sailboat from "@/features/landing/components/sailboat";
import { MUTE, OCEAN } from "@/features/landing/constants/palette";

interface IHeroSectionProps {
	reduce: boolean;
}

export default function HeroSection({ reduce }: IHeroSectionProps) {
	const t = useTranslations("landing");

	return (
		<section className="relative flex min-h-svh flex-col justify-center px-5 pt-24 pb-10 md:px-12">
			<div className="mx-auto w-full max-w-6xl">
				<p
					className="font-mono text-[0.76rem] tracking-[0.24em]"
					style={{ color: OCEAN }}
				>
					{t("hero.eyebrow")}
				</p>
				<h1 className="mt-4 max-w-4xl font-serif text-[2.7rem] leading-[1.02] sm:text-6xl md:text-7xl">
					{t.rich("hero.title", {
						br: () => <br />,
						accent: (chunks) => (
							<span className="italic" style={{ color: OCEAN }}>
								{chunks}
							</span>
						),
					})}
				</h1>
				<p
					className="mt-4 max-w-lg text-[1.1rem] leading-relaxed"
					style={{ color: MUTE }}
				>
					{t("hero.description")}
				</p>
				<div className="mt-8">
					<LandingCtas />
				</div>
				<div className="mt-4 flex flex-wrap items-center gap-3">
					<FreeChip />
					<span className="text-[0.86rem]" style={{ color: MUTE }}>
						{t("cta.freeNote")}
					</span>
				</div>
			</div>
			<Sailboat
				reduce={reduce}
				className="absolute bottom-10 right-6 w-24 opacity-80 md:right-24 md:w-32"
			/>
		</section>
	);
}
