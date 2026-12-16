import { useEffect, useRef } from "react";
import AreasSection from "@/features/landing/components/sections/areas-section";
import CategoriesSection from "@/features/landing/components/sections/categories-section";
import FaqSection from "@/features/landing/components/sections/faq-section";
import FinalCtaSection from "@/features/landing/components/sections/final-cta-section";
import FreeSection from "@/features/landing/components/sections/free-section";
import HeroSection from "@/features/landing/components/sections/hero-section";
import IntroSection from "@/features/landing/components/sections/intro-section";
import PillarsSection from "@/features/landing/components/sections/pillars-section";
import ProcedureSection from "@/features/landing/components/sections/procedure-section";
import PwaSection from "@/features/landing/components/sections/pwa-section";
import QuoteSection from "@/features/landing/components/sections/quote-section";
import ReadinessSection from "@/features/landing/components/sections/readiness-section";
import { useVisualMode } from "@/lib/animation/visual-mode";
import { startVoyage } from "../scene/voyage";
import "../riva.css";
import "../landing-header.css";
import "../landing-footer.css";
import "../landing-menu.css";
import "../landing-install.css";

export default function LandingPage() {
	const mode = useVisualMode();
	const page = useRef<HTMLDivElement>(null);
	useEffect(() => {
		if (page.current && mode) return startVoyage(page.current, mode);
	}, [mode]);
	return (
		<div ref={page} className="riva">
			<link
				rel="preload"
				as="image"
				href="/riva/marina-mobile.webp"
				media="(max-width: 767px)"
				fetchPriority="high"
			/>
			<link
				rel="preload"
				as="image"
				href="/riva/0.webp"
				media="(width > 767px)"
				fetchPriority="high"
			/>
			<div key={mode} className="seascape" aria-hidden>
				<canvas />
				<div className="chart-grid" />
			</div>
			<canvas aria-hidden className="shade" />
			<HeroSection />
			<IntroSection />
			<CategoriesSection />
			<ProcedureSection />
			<AreasSection />
			<PillarsSection />
			<ReadinessSection />
			<FreeSection />
			<PwaSection />
			<QuoteSection />
			<FaqSection />
			<FinalCtaSection />
		</div>
	);
}
