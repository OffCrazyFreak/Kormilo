import { useId } from "react";
import { useTranslations } from "use-intl";
import {
	EDGES,
	type IFlowNode,
	NODES,
} from "@/components/custom/visuals/first-aid-flow/first-aid-layout";
import type { FlowStep } from "@/components/custom/visuals/first-aid-flow/first-aid-steps";
import Stage from "@/components/custom/visuals/shared/offshore/stage";
import RouteArrowMarker from "@/components/custom/visuals/shared/sea/route-arrow-marker";
import { PALETTE } from "@/components/custom/visuals/shared/visual-palette";

interface IFirstAidDiagramProps {
	step: FlowStep;
	/** Question media: every box is drawn, the end boxes are empty. */
	hideAnswer: boolean;
}

function nodeIsQuestionInPlay(node: IFlowNode, step: FlowStep): boolean {
	return (
		(node.id === "responds" && step === "check-response") ||
		(node.id === "breathes" && step === "check-breathing")
	);
}

export default function FirstAidDiagram({
	step,
	hideAnswer,
}: IFirstAidDiagramProps) {
	const arrowId = useId();
	const t = useTranslations("visuals.first-aid-flow");

	return (
		<Stage model={{ id: "first-aid-flow", kind: step }} diagramFirst>
			<svg
				viewBox="0 0 360 390"
				className="mx-auto block w-full max-w-md"
				role="img"
				aria-label={hideAnswer ? t("diagramHiddenLabel") : t("diagramLabel")}
			>
				<defs>
					<RouteArrowMarker id={arrowId} color={PALETTE.navy} />
				</defs>
				<rect width="360" height="390" rx="16" fill={PALETTE.foam} />

				{EDGES.map((edge) => {
					const reached = hideAnswer || edge.reachedIn.includes(step);

					return (
						<g key={edge.id} opacity={reached ? 1 : 0.3}>
							<path
								d={edge.d}
								fill="none"
								stroke={PALETTE.navy}
								strokeWidth="2"
								markerEnd={`url(#${arrowId})`}
							/>
							{edge.label && (
								<text
									x={edge.label.x}
									y={edge.label.y}
									fontSize="11"
									fontWeight="700"
									textAnchor="middle"
									fill={PALETTE.navy}
								>
									{t(edge.label.answer)}
								</text>
							)}
						</g>
					);
				})}

				{NODES.map((node) => {
					const reached = hideAnswer || node.reachedIn.includes(step);
					const inPlay = !hideAnswer && nodeIsQuestionInPlay(node, step);
					const blank = hideAnswer && node.kind === "end";
					const isQuestion = node.kind === "question";
					const lineHeight = 14;
					const texts = t(`nodes.${node.id}`).split("\n");
					const firstLineY =
						node.y + node.h / 2 - ((texts.length - 1) * lineHeight) / 2 + 4;
					const lines = texts.map((text, index) => ({
						text,
						y: firstLineY + index * lineHeight,
					}));

					return (
						<g key={node.id} opacity={reached ? 1 : 0.4}>
							<rect
								x={node.x}
								y={node.y}
								width={node.w}
								height={node.h}
								rx={isQuestion ? node.h / 2 : 10}
								fill={
									node.kind === "end"
										? blank
											? "white"
											: "#e3f4e9"
										: isQuestion
											? PALETTE.navy
											: "white"
								}
								stroke={inPlay ? PALETTE.sun : PALETTE.navy}
								strokeWidth={inPlay ? 4 : 1.5}
								strokeDasharray={blank ? "5 4" : undefined}
							/>
							{blank ? (
								<text
									x={node.x + node.w / 2}
									y={node.y + node.h / 2 + 5}
									fontSize="16"
									fontWeight="700"
									textAnchor="middle"
									fill={PALETTE.mute}
								>
									?
								</text>
							) : (
								<text
									fontSize="11.5"
									fontWeight={isQuestion || node.kind === "end" ? 700 : 500}
									textAnchor="middle"
									fill={isQuestion ? "white" : PALETTE.navy}
								>
									{lines.map((line) => (
										<tspan key={line.y} x={node.x + node.w / 2} y={line.y}>
											{line.text}
										</tspan>
									))}
								</text>
							)}
						</g>
					);
				})}
			</svg>
		</Stage>
	);
}
