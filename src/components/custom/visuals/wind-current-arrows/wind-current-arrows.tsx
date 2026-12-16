import { useState } from "react";
import { useTranslations } from "use-intl";
import StatusBox from "@/components/custom/visuals/shared/status-box";
import {
	readBoolean,
	readOption,
	type VisualProps,
} from "@/components/custom/visuals/shared/visual-props";
import StreamPanel from "@/components/custom/visuals/wind-current-arrows/stream-panel";
import { useStreamText } from "@/components/custom/visuals/wind-current-arrows/use-stream-text";
import {
	DIRECTIONS,
	type Direction,
	type StreamKind,
} from "@/components/custom/visuals/wind-current-arrows/wind-current-logic";

const KINDS = ["wind", "current"] as const;

interface IWindCurrentArrowsProps {
	/** Direction the wind is named by, so the starting picture can match a question. */
	wind?: Direction;
	current?: Direction;
	/** Show a single panel instead of both. */
	only?: StreamKind;
	/** Question media: the boat and the arrows only, with no names, pickers or drift text. */
	hideAnswer?: boolean;
}

export function fromVisualProps(
	props: VisualProps | undefined,
): IWindCurrentArrowsProps {
	return {
		wind: readOption(props, "wind", DIRECTIONS),
		current: readOption(props, "current", DIRECTIONS),
		only: readOption(props, "only", KINDS),
		hideAnswer: readBoolean(props, "hideAnswer"),
	};
}

export default function WindCurrentArrows({
	wind = "N",
	current = "N",
	only,
	hideAnswer = false,
}: IWindCurrentArrowsProps) {
	const t = useTranslations("visuals.wind-current-arrows");
	const describeStream = useStreamText();
	const [named, setNamed] = useState<Record<StreamKind, Direction>>({
		wind,
		current,
	});
	const kinds = only ? [only] : KINDS;

	return (
		<div className="space-y-4">
			<p className="text-[0.9rem] text-ink/80">{t("course")}</p>

			<div
				className={
					kinds.length > 1 ? "grid gap-4 sm:grid-cols-2" : "mx-auto max-w-72"
				}
			>
				{kinds.map((kind) => (
					<StreamPanel
						key={kind}
						kind={kind}
						named={named[kind]}
						onChange={(value) =>
							setNamed((previous) => ({ ...previous, [kind]: value }))
						}
						hideAnswer={hideAnswer}
					/>
				))}
			</div>

			{!hideAnswer && (
				<StatusBox className="space-y-3 text-[0.9rem] leading-relaxed">
					{kinds.map((kind) => {
						const stream = describeStream(kind, named[kind]);

						return (
							<p key={kind}>
								<span className="font-semibold">
									{t("nameLead", { name: stream.name })}
								</span>
								{stream.origin} {stream.effect}
							</p>
						);
					})}
					<p className="text-[0.8rem] text-ink/70">{t("rule")}</p>
				</StatusBox>
			)}
		</div>
	);
}
