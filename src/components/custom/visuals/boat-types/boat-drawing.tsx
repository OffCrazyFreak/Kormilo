import { useTranslations } from "use-intl";
import type { IBoatType } from "@/components/custom/visuals/boat-types/boat-shapes";
import { PALETTE } from "@/components/custom/visuals/shared/visual-palette";

interface IBoatDrawingProps {
	boat: IBoatType;
	label: string;
}

/** One boat type from the side and from above, on the same water, so the hull shapes can be compared. */
export default function BoatDrawing({ boat, label }: IBoatDrawingProps) {
	const t = useTranslations("visuals.boat-types.drawing");

	return (
		<svg
			viewBox="0 0 320 236"
			className="block w-full rounded-2xl"
			role="img"
			aria-label={label}
		>
			<rect width="320" height="236" fill={PALETTE.foam} />

			<text x="10" y="16" fontSize="10" fill={PALETTE.mute}>
				{t("side")}
			</text>
			<rect y="72" width="320" height="50" fill={PALETTE.sea} />
			<path
				d={boat.profile}
				fill="white"
				stroke={PALETTE.navy}
				strokeWidth="2.5"
				strokeLinejoin="round"
			/>
			{boat.extra && (
				<path
					d={boat.extra}
					fill="none"
					stroke={PALETTE.navy}
					strokeWidth="2.5"
					strokeLinejoin="round"
				/>
			)}
			<rect y="72" width="320" height="50" fill={PALETTE.sky} opacity="0.28" />
			<line
				x1="0"
				x2="320"
				y1="72"
				y2="72"
				stroke={PALETTE.ocean}
				strokeWidth="1.5"
			/>

			<text x="10" y="142" fontSize="10" fill={PALETTE.mute}>
				{t("top")}
			</text>
			<g transform="translate(0 130)">
				<rect y="10" width="320" height="100" fill={PALETTE.sea} />
				<path
					d={boat.plan}
					transform="translate(0 4)"
					fill="white"
					stroke={PALETTE.navy}
					strokeWidth="2.5"
					strokeLinejoin="round"
				/>
				<line
					x1="14"
					x2="312"
					y1="54"
					y2="54"
					stroke={PALETTE.ocean}
					strokeWidth="1"
					strokeDasharray="4 4"
				/>
				<text x="10" y="104" fontSize="9" fill={PALETTE.mute}>
					{t("stern")}
				</text>
				<text x="262" y="104" fontSize="9" fill={PALETTE.mute}>
					{t("bow")}
				</text>
			</g>
		</svg>
	);
}
