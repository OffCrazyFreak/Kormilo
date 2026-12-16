import { ChevronsUp } from "lucide-react";
import { type CSSProperties, useEffect, useRef, useState } from "react";
import { useTranslations } from "use-intl";
import { Button } from "@/components/ui/button";
import {
	Tooltip,
	TooltipContent,
	TooltipTrigger,
} from "@/components/ui/tooltip";
import bottomBarHeight from "@/lib/bottom-bar-height";
import scrollToTop from "@/lib/scroll-to-top";
import { cn } from "@/lib/utils";

/** Far enough down that the button answers a real problem instead of nagging. */
const THRESHOLD_PX = 600;

const INTERACTIVE =
	"a[href], button, input, select, textarea, summary, [role='button']";

/** The bottom bars sit under the button on purpose and toasts float above it, so neither counts. */
const IGNORED =
	"[data-bottom-bar], [data-sonner-toaster], [inert], [aria-hidden='true']";

/** A corner over a larger link, such as a whole card, leaves the rest of it tappable, so only targets up to this height count. */
const SMALL_TARGET_PX = 96;

/** How long the page has to stand still before the button checks what is under it. */
const SETTLE_MS = 150;

/** A page that never stands still, such as the exam clock rewriting text, still gets a check this often. */
const MAX_WAIT_MS = 1000;

/** True when a small link, button or field is under the middle or a corner of the area, so the button would block it. Only the top element at five points is read, which is cheap enough to run when a scroll ends. */
function coversInteractive(area: DOMRect, own: Element): boolean {
	const inset = 4;
	const points = [
		{ x: area.left + area.width / 2, y: area.top + area.height / 2 },
		{ x: area.left + inset, y: area.top + inset },
		{ x: area.right - inset, y: area.top + inset },
		{ x: area.left + inset, y: area.bottom - inset },
		{ x: area.right - inset, y: area.bottom - inset },
	];

	return points.some(({ x, y }) => {
		const top = document
			.elementsFromPoint(x, y)
			.find((element) => !own.contains(element));

		if (top === undefined || top.closest(IGNORED)) {
			return false;
		}

		const target = top.closest(INTERACTIVE);

		return (
			target !== null &&
			getComputedStyle(target).opacity !== "0" &&
			target.getBoundingClientRect().height <= SMALL_TARGET_PX
		);
	});
}

/** Mounted once in the root, so every page has it; it only shows after a long scroll. */
export default function BackToTopButton() {
	const [scrolled, setScrolled] = useState(false);
	const [covering, setCovering] = useState(false);
	const [barHeight, setBarHeight] = useState(0);
	const spot = useRef<HTMLDivElement>(null);
	const visible = scrolled && !covering;
	const t = useTranslations("layout");

	useEffect(() => {
		let frame = 0;
		let settle = 0;
		let waitingSince = 0;

		function checkCovering() {
			waitingSince = 0;

			const area = spot.current;

			// Hidden anyway above the threshold, so skip the hit tests that the exam clock's text changes would trigger.
			if (window.scrollY <= THRESHOLD_PX) {
				setCovering(false);

				return;
			}

			setCovering(
				area !== null && coversInteractive(area.getBoundingClientRect(), area),
			);
		}

		function update() {
			setScrolled(window.scrollY > THRESHOLD_PX);
			setBarHeight(bottomBarHeight());

			const now = Date.now();

			if (waitingSince === 0) {
				waitingSince = now;
			}

			if (now - waitingSince < MAX_WAIT_MS) {
				window.clearTimeout(settle);
				settle = window.setTimeout(checkCovering, SETTLE_MS);
			}
		}

		function onScroll() {
			cancelAnimationFrame(frame);
			frame = requestAnimationFrame(update);
		}

		update();
		window.addEventListener("scroll", onScroll, { passive: true });
		window.addEventListener("resize", onScroll);

		// A bottom bar such as the install banner can appear or go while the page is idle.
		const observer = new MutationObserver(onScroll);
		observer.observe(document.body, {
			childList: true,
			subtree: true,
			attributeFilter: ["data-departed"],
		});

		return () => {
			observer.disconnect();
			cancelAnimationFrame(frame);
			window.clearTimeout(settle);
			window.removeEventListener("scroll", onScroll);
			window.removeEventListener("resize", onScroll);
		};
	}, []);

	return (
		// Click-through, so the hidden button leaves no dead zone in the corner. Without a bottom bar it sits near the screen edge.
		<div
			ref={spot}
			style={
				{
					"--bar":
						barHeight > 0 ? `${barHeight}px` : "env(safe-area-inset-bottom)",
				} as CSSProperties
			}
			className="pointer-events-none fixed right-4 bottom-[calc(var(--bar)+1rem)] z-[45] md:right-6 md:bottom-[calc(var(--bar)+1.5rem)]"
		>
			<Tooltip>
				<TooltipTrigger asChild>
					<Button
						data-back-to-top=""
						type="button"
						size="icon"
						aria-label={t("backToTop")}
						onClick={scrollToTop}
						// inert also clears the tab order and the accessibility tree, which opacity alone leaves behind.
						inert={!visible}
						className={cn(
							"pointer-events-auto size-11 rounded-full shadow-lg md:size-12 [&_svg]:size-5! md:[&_svg]:size-6!",
							"transition duration-300 motion-reduce:transition-none",
							visible ? "scale-100 opacity-100" : "scale-75 opacity-0",
						)}
					>
						<ChevronsUp aria-hidden="true" />
					</Button>
				</TooltipTrigger>
				<TooltipContent>{t("backToTop")}</TooltipContent>
			</Tooltip>
		</div>
	);
}
