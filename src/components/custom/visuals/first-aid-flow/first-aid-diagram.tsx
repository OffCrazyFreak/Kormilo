import { useId } from "react";
import {
	EDGES,
	type IFlowNode,
	NODES,
} from "@/components/custom/visuals/first-aid-flow/first-aid-layout";
import type { FlowStep } from "@/components/custom/visuals/first-aid-flow/first-aid-steps";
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

	return (
		<svg
			viewBox="0 0 360 390"
			className="mx-auto block w-full max-w-md"
			role="img"
			aria-label={
				hideAnswer
					? "Dijagram: osoba ne reagira. Prvo pitanje je reagira li, drugo diše li normalno, a svaki odgovor vodi do jednog završnog postupka."
					: "Dijagram prve pomoći: reagira li osoba, zovi 112 i provjeri disanje, pa bočni položaj ili oživljavanje."
			}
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
								{edge.label.text}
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
				const firstLineY =
					node.y + node.h / 2 - ((node.lines.length - 1) * lineHeight) / 2 + 4;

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
								{node.lines.map((line, index) => (
									<tspan
										key={line}
										x={node.x + node.w / 2}
										y={firstLineY + index * lineHeight}
									>
										{line}
									</tspan>
								))}
							</text>
						)}
					</g>
				);
			})}
		</svg>
	);
}
