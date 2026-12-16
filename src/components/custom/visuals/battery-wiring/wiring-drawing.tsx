import { useTranslations } from "use-intl";
import {
	BATTERY_AH,
	BATTERY_VOLTS,
	type Wiring,
} from "@/components/custom/visuals/battery-wiring/battery-wiring-data";
import Stage from "@/components/custom/visuals/shared/offshore/stage";
import { SIGNAL } from "@/components/custom/visuals/shared/visual-palette";

interface IWiringDrawingProps {
	wiring: Wiring;
}

const POST_TOP = 90;
const BODY_TOP = 100;
const BODY_HEIGHT = 80;

interface IBatteryProps {
	left: number;
	/** Plus post on the left instead of the right, so two plus posts face each other. */
	mirrored?: boolean;
}

function Battery({ left, mirrored = false }: IBatteryProps) {
	const t = useTranslations("visuals.battery-wiring");
	const minusX = left + (mirrored ? 80 : 20);
	const plusX = left + (mirrored ? 20 : 80);

	return (
		<g>
			<rect
				x={left}
				y={BODY_TOP}
				width="100"
				height={BODY_HEIGHT}
				rx="8"
				fill="#28495b"
				stroke="#7693a2"
				strokeWidth="2.5"
			/>
			<path d={`M${left} 105h100`} stroke="#52778b" strokeWidth="7" />
			{[6, 12, 88, 94].map((x) => (
				<path
					key={x}
					d={`M${left + x} 132v41`}
					stroke="#142f41"
					strokeWidth="3"
				/>
			))}
			{[
				{ x: minusX, sign: "−", fill: SIGNAL.black },
				{ x: plusX, sign: "+", fill: SIGNAL.red },
			].map((post) => (
				<g key={post.sign}>
					<rect
						stroke="#d6e6f4"
						x={post.x - 7}
						y={POST_TOP}
						width="14"
						height="10"
						fill={post.fill}
					/>
					<text
						x={post.x}
						y={BODY_TOP + 24}
						textAnchor="middle"
						fontSize="22"
						fontWeight="700"
						fill={post.x === minusX ? "#d5eaff" : "#ff8e72"}
					>
						{post.sign}
					</text>
				</g>
			))}
			<text
				x={left + 50}
				y={BODY_TOP + 52}
				textAnchor="middle"
				fontSize="16"
				fontWeight="700"
				fill="#f3faff"
			>
				{t("volts", { value: BATTERY_VOLTS })}
			</text>
			<text
				x={left + 50}
				y={BODY_TOP + 70}
				textAnchor="middle"
				fontSize="12"
				fill="#bbd9e8"
			>
				{t("ampereHours", { value: BATTERY_AH })}
			</text>
		</g>
	);
}

interface ITagProps {
	x: number;
	y: number;
	text: string;
}

function Tag({ x, y, text }: ITagProps) {
	return (
		<text
			x={x}
			y={y}
			textAnchor="middle"
			fontSize="12"
			fill="#f3faff"
			stroke="#0b2838"
			strokeWidth="3"
			paintOrder="stroke"
		>
			{text}
		</text>
	);
}

function Wire({ d, color }: { d: string; color: string }) {
	return (
		<path
			d={d}
			fill="none"
			stroke={color}
			strokeWidth="4"
			strokeLinejoin="round"
			strokeLinecap="round"
		/>
	);
}

/** Two 12 V, 100 Ah batteries from the front; wires are drawn first so the posts and tags stay on top. */
export default function WiringDrawing({ wiring }: IWiringDrawingProps) {
	const serial = wiring === "serijski";
	const t = useTranslations("visuals.battery-wiring");

	return (
		<Stage model={{ id: "battery-wiring", kind: wiring }}>
			<svg
				viewBox="0 0 320 196"
				className="block w-full rounded-2xl"
				role="img"
				aria-label={t(`wirings.${wiring}.drawingLabel`)}
			>
				<rect width="320" height="196" fill="#0b2838" rx="16" />

				{serial ? (
					<>
						<Wire d="M110 90 V62 H210 V90" color="#ffc473" />
						<Wire d="M50 90 V52" color="#a9d8f6" />
						<Wire d="M270 90 V52" color={SIGNAL.red} />
						<Tag x={50} y={40} text={t("outputMinus")} />
						<Tag x={270} y={40} text={t("outputPlus")} />
					</>
				) : (
					<>
						<Wire d="M110 90 V62 H210 V90" color={SIGNAL.red} />
						<Wire d="M50 90 V30 H270 V90" color="#a9d8f6" />
						<circle cx="160" cy="62" r="5" fill={SIGNAL.red} />
						<circle cx="160" cy="30" r="5" fill={SIGNAL.black} />
						<Tag x={160} y={82} text={t("outputPlus")} />
						<Tag x={160} y={20} text={t("outputMinus")} />
					</>
				)}

				<Battery left={30} />
				<Battery left={190} mirrored={!serial} />
			</svg>
		</Stage>
	);
}
