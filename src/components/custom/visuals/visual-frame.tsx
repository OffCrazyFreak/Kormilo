import { Suspense } from "react";
import { useTranslations } from "use-intl";
import { useIsFlatSurface } from "@/components/custom/surface/flat-surface";
import StatusBox from "@/components/custom/visuals/shared/status-box";
import {
	readBoolean,
	type VisualProps,
} from "@/components/custom/visuals/shared/visual-props";
import VisualErrorBoundary from "@/components/custom/visuals/visual-error-boundary";
import { VISUALS } from "@/components/custom/visuals/visual-registry";
import { Skeleton } from "@/components/ui/skeleton";
import type { VisualId } from "@/content/types";
import { cn } from "@/lib/utils";
import { isOffshoreLesson } from "./shared/offshore/lessons/offshore-lessons";
import { QuestionContext } from "./shared/offshore/question";

interface IVisualFrameProps {
	visual: VisualId;
	caption?: string;
	props?: VisualProps;
	/** Question media before the learner answers: the visual leaves out names and text that give the answer away. */
	hideAnswer?: boolean;
	className?: string;
}

/**
 * The one container around an interactive visual, without its card inside a `FlatSurface`: same padding everywhere, a caption, and a calm fallback if it fails.
 * Visuals seed their state from props once, so the frame remounts when the id or props change.
 * Two questions can share the same props, so a consumer that swaps questions in place should also pass `key={question.id}`.
 */
export default function VisualFrame({
	visual,
	caption,
	props,
	hideAnswer = false,
	className,
}: IVisualFrameProps) {
	const t = useTranslations("visuals.shared.frame");
	const flat = useIsFlatSurface();
	const Visual = VISUALS[visual];
	const shownProps = hideAnswer ? { ...props, hideAnswer: true } : props;
	const instance = `${visual}:${JSON.stringify(shownProps ?? {})}`;

	return (
		<figure
			className={cn(
				"min-w-0 text-ink",
				!flat &&
					!isOffshoreLesson(visual) &&
					"rounded-[0.9rem] border border-ink/12 bg-white/85 p-3 shadow-[0_10px_30px_-18px_rgba(0,44,120,0.45)] dark:bg-card dark:shadow-none sm:p-4",
				className,
			)}
		>
			<VisualErrorBoundary
				key={instance}
				fallback={
					<StatusBox as="p" className="text-[0.92rem]">
						{t("error")}
					</StatusBox>
				}
			>
				<Suspense
					fallback={
						<Skeleton className="h-72 rounded-2xl">
							<span className="sr-only">{t("loading")}</span>
						</Skeleton>
					}
				>
					<QuestionContext.Provider
						value={readBoolean(shownProps, "hideAnswer")}
					>
						{isOffshoreLesson(visual) &&
						!readBoolean(shownProps, "hideAnswer") ? (
							<div className="offshore-lesson min-w-0 overflow-hidden rounded-xl bg-[#082431] p-2 text-[#f4fbff] sm:p-4">
								<Visual props={shownProps} />
							</div>
						) : (
							<Visual props={shownProps} />
						)}
					</QuestionContext.Provider>
				</Suspense>
			</VisualErrorBoundary>

			{caption && (
				<figcaption className="mt-3 px-1 text-[0.86rem] leading-relaxed text-ink/70">
					{caption}
				</figcaption>
			)}
		</figure>
	);
}
