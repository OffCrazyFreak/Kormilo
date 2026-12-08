import { useTranslations } from "use-intl";
import {
	Accordion,
	AccordionContent,
	AccordionItem,
	AccordionTrigger,
} from "@/components/ui/accordion";
import { faqs } from "@/features/landing/constants/landing-content";
import { cn } from "@/lib/utils";

interface ILandingFaqProps {
	dark?: boolean;
}

/** FAQ built on the shadcn Accordion, themed light or dark per section. */
export default function LandingFaq({ dark }: ILandingFaqProps) {
	const t = useTranslations("landing.faq.items");

	return (
		<Accordion type="single" collapsible className="mt-8 w-full space-y-3">
			{faqs.map((f, i) => (
				<AccordionItem
					key={f}
					value={`faq-${i}`}
					className={cn(
						"rounded-2xl border px-5 backdrop-blur-md",
						dark
							? "border-[#b4d6ff]/16 bg-[#04122c]/50 text-[#eaf3ff]"
							: "border-[#002c78]/14 bg-white/80",
					)}
				>
					<AccordionTrigger className="py-4 text-left text-[1.02rem] font-semibold hover:no-underline">
						{t(`${f}.question`)}
					</AccordionTrigger>
					<AccordionContent
						className={cn(
							"text-[0.94rem] leading-relaxed",
							dark ? "text-[#eaf3ff]/82" : "text-[#002c78]/72",
						)}
					>
						{t(`${f}.answer`)}
					</AccordionContent>
				</AccordionItem>
			))}
		</Accordion>
	);
}
