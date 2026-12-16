import { type PointerEvent, useRef } from "react";
import { useTranslations } from "use-intl";
import ChartPaper from "../shared/offshore/chart-paper";
import BrassDividers from "./brass-dividers";
import { latitudeY, measure, type Pin, type START } from "./dividers-steps";

interface IDividersFigureProps {
	route: typeof START;
	onScale: boolean;
	move: (pin: Pin, x: number, y: number) => void;
	upper: string;
	lower: string;
}
const keys = {
	ArrowUp: [0, -5],
	ArrowDown: [0, 5],
	ArrowRight: [5, 0],
	ArrowLeft: [-5, 0],
} as const;
const WIDTH = 810;
const HEIGHT = 466;

export default function DividersFigure({
	route,
	onScale,
	move,
	upper,
	lower,
}: IDividersFigureProps) {
	const t = useTranslations("visuals.chart-dividers");
	const svg = useRef<SVGSVGElement>(null);
	const grab = useRef(new Map<number, { x: number; y: number }>());
	function chartPosition(event: PointerEvent<HTMLButtonElement>) {
		const matrix = svg.current?.getScreenCTM();
		return matrix
			? new DOMPoint(event.clientX, event.clientY).matrixTransform(
					matrix.inverse(),
				)
			: undefined;
	}
	const { A, B } = route;
	const { upperY, span } = measure(route);
	return (
		<div className="relative overflow-hidden rounded-xl bg-[#fffdf0]">
			<svg
				ref={svg}
				aria-label={t("figure.label")}
				role="img"
				viewBox={`0 -46 ${WIDTH} ${HEIGHT}`}
				className="w-full"
				fontFamily="Georgia,serif"
				fontSize="24"
				fill="#16354b"
			>
				<ChartPaper width={700} height={420} />
				{Array.from({ length: 7 }, (_, i) => i).map((i) => (
					<g key={43 + i} transform={`translate(${50 + 100 * i} 0)`}>
						<path d="M0 -10V420" stroke="#264257" opacity=".32" />
						<text y="-15" textAnchor="middle">
							{i === 0 ? "015° " : ""}
							{43 + i}′{i === 6 ? " E" : ""}
						</text>
					</g>
				))}
				{Array.from({ length: 70 }, (_, i) => i).map((i) => (
					<path
						key={i * 10}
						d={`M${i * 10} 0v${i % 5 === 0 ? -12 : -6}`}
						stroke="#233d4b"
						strokeWidth="2"
					/>
				))}
				<path d="M0 0H700V420" fill="none" stroke="#193949" strokeWidth="2" />
				<text x="756" y="-13" textAnchor="middle">
					43° N
				</text>
				{Array.from({ length: 31 }, (_, i) => i).map((i) => (
					<g
						key={39 - i / 10}
						transform={`translate(700 ${latitudeY(39 - i / 10)})`}
					>
						<path
							d={`M0 0h${i % 5 === 0 ? 22 : 10}`}
							stroke="#183444"
							strokeWidth="2"
						/>
						{i % 10 === 0 && (
							<>
								<path d="M0 0H-700" stroke="#264257" opacity=".32" />
								{(!onScale ||
									Math.min(
										Math.abs(latitudeY(39 - i / 10) - upperY),
										Math.abs(latitudeY(39 - i / 10) - upperY - span),
									) > 36) && (
									<text x="31" y={i === 0 ? 18 : i === 30 ? 0 : 8}>
										{39 - i / 10}′
									</text>
								)}
							</>
						)}
					</g>
				))}
				<path
					d={`M${A.x} ${A.y} L${B.x} ${B.y}`}
					fill="none"
					stroke="#aa321c"
					strokeWidth="4"
					strokeDasharray="9 6"
				/>
				{(["A", "B"] as const).map((pin) => (
					<g key={pin} transform={`translate(${route[pin].x} ${route[pin].y})`}>
						<circle r="11" fill="#fffdf0" stroke="#aa321c" strokeWidth="5" />
						<text
							x={pin === "A" ? -34 : 34}
							y="10"
							textAnchor="middle"
							fill="#822b1a"
							paintOrder="stroke"
							stroke="#fffdf0"
							strokeWidth="6"
							fontSize="32"
							fontWeight="bold"
						>
							{pin}
						</text>
					</g>
				))}
				{onScale && (
					<g
						className="motion-safe:animate-in motion-safe:fade-in"
						style={{ animationDelay: "1100ms", animationFillMode: "backwards" }}
					>
						<path
							d={`M700 ${upperY}v${span}`}
							stroke="#b53a19"
							strokeWidth="5"
						/>
						{[upper, lower].map((value, i) => (
							<g key={value} transform={`translate(700 ${upperY + i * span})`}>
								<rect
									x="3"
									y="-18"
									width="103"
									height="36"
									rx="6"
									fill="#8f301b"
								/>
								<circle r="6" stroke="#b53a19" strokeWidth="3" fill="white" />
								<text
									x="55"
									y="9"
									fontWeight="bold"
									textAnchor="middle"
									fontSize="26"
									fill="white"
								>
									{value}′
								</text>
							</g>
						))}
					</g>
				)}
				<BrassDividers route={route} onScale={onScale} />
			</svg>
			{(["A", "B"] as const).map((pin) => (
				<button
					type="button"
					key={pin}
					className="absolute size-11 -translate-x-1/2 -translate-y-1/2 cursor-grab touch-none rounded-full focus-visible:ring-2 focus-visible:ring-[#aa321c] active:cursor-grabbing"
					style={{
						left: `${(route[pin].x / WIDTH) * 100}%`,
						top: `${((route[pin].y + 46) / HEIGHT) * 100}%`,
					}}
					aria-label={t("pin", { pin })}
					onPointerDown={(event) => {
						const point = chartPosition(event);
						if (!point) return;
						grab.current.set(event.pointerId, {
							x: point.x - route[pin].x,
							y: point.y - route[pin].y,
						});
						event.currentTarget.setPointerCapture(event.pointerId);
					}}
					onLostPointerCapture={(event) => grab.current.delete(event.pointerId)}
					onPointerMove={(event) => {
						const offset = grab.current.get(event.pointerId);
						if (!offset) return;
						const point = chartPosition(event);
						if (point) move(pin, point.x - offset.x, point.y - offset.y);
					}}
					onKeyDown={(event) => {
						if (!(event.key in keys)) return;
						event.preventDefault();
						const [dx, dy] = keys[event.key as keyof typeof keys];
						move(pin, route[pin].x + dx, route[pin].y + dy);
					}}
				/>
			))}
		</div>
	);
}
