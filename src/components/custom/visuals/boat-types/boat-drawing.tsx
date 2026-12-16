import { useId } from "react";
import { useTranslations } from "use-intl";
import type { IBoatType } from "@/components/custom/visuals/boat-types/boat-shapes";
import { PALETTE } from "@/components/custom/visuals/shared/visual-palette";

interface IBoatDrawingProps {
	boat: IBoatType;
	label: string;
}

/** One boat type from the side and from above, on the same water, so the hull shapes can be compared. */
export default function BoatDrawing({ boat, label }: IBoatDrawingProps) {
	const id = useId();
	const t = useTranslations("visuals.boat-types.drawing");

	return (
		<svg
			viewBox="0 0 320 236"
			className="block w-full rounded-2xl"
			role="img"
			aria-label={label}
		>
			<defs>
				<clipPath id={id}>
					<path d={boat.plan} transform="translate(0 4)" />
				</clipPath>
				<clipPath id={`${id}side`}>
					<path d={boat.profile} />
				</clipPath>
			</defs>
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
			<g clipPath={`url(#${id}side)`}>
				<path d="M30 63H298" stroke="#087e89" strokeWidth="6" />
				<path d="M30 83H298" stroke="#bf5838" strokeWidth="20" />
			</g>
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

			<text x="10" y="135" fontSize="10" fill={PALETTE.mute}>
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
				<g clipPath={`url(#${id})`}>
					<rect x="18" y="12" width="286" height="86" fill="#e1ae74" />
					{[30, 38, 46, 54, 62, 70, 78].map((y) => (
						<path key={y} d={`M20 ${y}h280`} stroke="#94623c" strokeWidth="1" />
					))}
					{[86, 152, 214].map((x) => (
						<rect
							key={x}
							x={x}
							y="14"
							width="12"
							height="82"
							fill="#fff3d4"
							stroke="#85603c"
						/>
					))}
				</g>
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
