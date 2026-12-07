import { Hand, WifiOff } from "lucide-react";
import { motion } from "motion/react";
import InstallCard from "@/components/custom/pwa/install-card";
import InstallPerk from "@/components/custom/pwa/install-perk";
import GlassPanel from "@/features/landing/components/glass-panel";
import { MUTE } from "@/features/landing/constants/palette";
import { reveal } from "@/features/landing/utils/reveal";

interface IPwaSectionProps {
	reduce: boolean;
}

const PERKS = [
	{
		id: "home",
		icon: Hand,
		title: "Otvaraš je jednim dodirom",
		description:
			"Ima vlastitu ikonu na početnom zaslonu i otvara se preko cijelog ekrana, bez adresne trake.",
	},
	{
		id: "offline",
		icon: WifiOff,
		title: "Radi i bez signala",
		description:
			"Lekcije, vježba i probni ispit rade i bez interneta. Prijava i sinkronizacija čekaju da se vratiš na mrežu.",
	},
] as const;

/** Install pitch with a permanent install card; the card tells a browser without install support to use another one. */
export default function PwaSection({ reduce }: IPwaSectionProps) {
	return (
		<section className="relative px-5 py-12 md:px-12">
			<div className="mx-auto max-w-5xl">
				<motion.div {...reveal(reduce)}>
					<GlassPanel>
						<div className="grid grid-cols-1 items-center gap-10 md:grid-cols-2">
							<div className="space-y-6">
								<h2 className="font-serif text-3xl md:text-4xl">
									Aplikacija uvijek pri ruci
								</h2>

								<div className="space-y-5">
									<InstallPerk />

									{PERKS.map(({ id, icon: Icon, title, description }) => (
										<div key={id} className="flex items-center gap-4">
											<div className="grid size-11 shrink-0 place-items-center rounded-xl bg-primary/10 text-primary md:size-16">
												<Icon aria-hidden="true" className="size-6 md:size-8" />
											</div>
											<div className="space-y-1">
												<h3 className="font-semibold text-pretty">{title}</h3>
												<p
													className="text-sm text-pretty"
													style={{ color: MUTE }}
												>
													{description}
												</p>
											</div>
										</div>
									))}
								</div>

								<InstallCard permanent />
							</div>

							<div className="relative order-first mx-auto w-full sm:w-auto md:order-last">
								<img
									src="/screenshots/screenshot-narrow.png"
									alt="eInstruktor na mobitelu"
									width={390}
									height={844}
									loading="lazy"
									className="relative z-10 ml-[6%] w-[46%] -rotate-2 rounded-lg border-4 border-foreground/80 shadow-xl sm:ml-0 sm:w-56 sm:rounded-3xl"
								/>
								<img
									src="/screenshots/screenshot-wide.png"
									alt="eInstruktor na računalu"
									width={1920}
									height={1080}
									loading="lazy"
									className="absolute top-1/2 left-[28%] z-10 w-[66%] -translate-y-1/2 rotate-6 rounded-xl border shadow-xl sm:left-[35%] sm:w-80 md:z-0"
								/>
							</div>
						</div>
					</GlassPanel>
				</motion.div>
			</div>
		</section>
	);
}
