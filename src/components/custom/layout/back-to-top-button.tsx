import { ChevronsUp } from "lucide-react";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import scrollToTop from "@/lib/scroll-to-top";
import { cn } from "@/lib/utils";

/** Far enough down that the button answers a real problem instead of nagging. */
const THRESHOLD_PX = 600;

const LABEL = "Natrag na vrh";

/** Mounted once in the root, so every page has it; it only shows after a long scroll. */
export default function BackToTopButton() {
	const [visible, setVisible] = useState(false);

	useEffect(() => {
		let frame = 0;

		function update() {
			setVisible(window.scrollY > THRESHOLD_PX);
		}

		function onScroll() {
			cancelAnimationFrame(frame);
			frame = requestAnimationFrame(update);
		}

		update();
		window.addEventListener("scroll", onScroll, { passive: true });

		return () => {
			cancelAnimationFrame(frame);
			window.removeEventListener("scroll", onScroll);
		};
	}, []);

	return (
		// Click-through, so the hidden button leaves no dead zone in the corner; on phones it sits above the bottom navigation.
		<div className="pointer-events-none fixed right-4 bottom-[calc(5rem+env(safe-area-inset-bottom))] z-[45] md:right-6 md:bottom-6">
			<Button
				type="button"
				size="icon"
				aria-label={LABEL}
				title={LABEL}
				onClick={scrollToTop}
				// inert also clears the tab order and the accessibility tree, which opacity alone leaves behind.
				inert={!visible}
				className={cn(
					"pointer-events-auto size-12 rounded-full shadow-lg md:size-14 [&_svg]:size-6! md:[&_svg]:size-7!",
					"transition duration-300 motion-reduce:transition-none",
					visible ? "scale-100 opacity-100" : "scale-75 opacity-0",
				)}
			>
				<ChevronsUp aria-hidden="true" />
			</Button>
		</div>
	);
}
