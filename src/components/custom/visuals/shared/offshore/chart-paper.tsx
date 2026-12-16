import { useId } from "react";
import { useTranslations } from "use-intl";

export type ChartRegion = "land" | "shallow" | "deep";

const normal = {
	land: "#f3df9e",
	shallow: "#bce6ed",
	deep: "#fffdf0",
	coast: "#19282d",
	contour: "#365d69",
	contourWidth: 1,
};
const muted = {
	...normal,
	land: "#e3d6af",
	shallow: "#b8d3d9",
	deep: "#e9e9df",
};
const highlights = {
	land: { ...muted, land: "#ffda77", coast: "#b93b13" },
	shallow: {
		...muted,
		shallow: "#74def3",
		coast: "#00748c",
		contour: "#00748c",
		contourWidth: 3,
	},
	deep: { ...muted, deep: "#fff", contour: "#bd471e", contourWidth: 3 },
};

function coastWidth(region: ChartRegion | undefined, coverage?: number) {
	if (region === "land" || region === "shallow") return 3;
	return coverage && coverage <= 500 ? 0.25 : 1.7;
}

interface IChartPaperProps {
	region?: ChartRegion;
	width: number;
	height: number;
	coverage?: number;
	reading?: boolean;
	showLabels?: boolean;
}
const coast =
	"M-4500 -4500H4500V-3300L3210 -2950 2700 -3070 2290 -2450 1840 -2190 1410 -2160 1040 -1650 1430 -1470 1160 -1010 820 -1160 770 -700 935 -780 825 -500 550 -355 510 -180 405 -125 352 -25L322 19 307 26 301 37 285 39 280 51 272 49 267 55 255 52 222 72 211 71 202 86 178 98 177 111 164 112 157 128 137 138 139 145 124 148 119 157 89 161 78 191 80 201 95 208 125 205 138 190 150 193 159 181 188 171 207 174 224 166 232 169 238 162 253 163 267 155 281 162 300 161 312 153 337 158 355 171 353 181 335 190 296 196 284 207 262 212 250 227 247 239 223 242 205 261 177 265 161 278 142 281 125 295 102 303 92 317 55 324 36 346 26 346 9 372 -25 384 -141 505 -320 488 -468 750 -682 810 -620 1025 -850 1210 -1100 1130 -1630 1580 -1890 1460 -2020 2030 -3110 2440 -4500 2490Z";
const island =
	"M437 451L463 404 480 399 486 382 510 371 516 358 546 352 555 339 581 334 593 317 607 318 624 297 649 302 667 285 691 276 723 256 912 170 1132 30 1340 40 1270 170 890 322 540 580 262 669 330 520Z";
const rocks = "M412 97l11 -14 11 2 17 -17 13 3 6 9 -9 14 -14 4 -11 11 -16 -2Z";

export default function ChartPaper({
	width,
	height,
	coverage,
	reading = false,
	region,
	showLabels = true,
}: IChartPaperProps) {
	const t = useTranslations("visuals.chart-reading");
	const dry = useId();
	const ink = region ? highlights[region] : normal;
	const span = coverage ? (coverage * 136) / 1852 : 420;
	const view = coverage
		? [111 - span / 2, 181 - span / 2, span, span]
		: width === height
			? [357, 111, 226, 226]
			: [0, 0, 700, 420];
	return (
		<svg
			aria-hidden="true"
			width={width}
			height={height}
			viewBox={view.join(" ")}
			overflow="hidden"
			fill="#19282d"
			fontFamily="Georgia,serif"
		>
			<rect
				data-region="deep"
				x="-4500"
				y="-4500"
				width="9000"
				height="9000"
				fill={ink.deep}
			/>
			<defs>
				<clipPath id={dry}>
					<path d={coast + island} />
				</clipPath>
			</defs>
			{coverage && (
				<path
					d="M-490 1350l340 -285 400 -149 143 -149 170 40 -430 377 -340 134Z M820 860l180 -290 820 -295 430 -345 -155 375 -720 488 -380 42Z M-2150 3010l360 -230 170 -340 990 -700 -210 570 -880 610Z M870 2745l470 -420 430 -870 710 -510 530 -180 -460 720 -630 420 -480 610Z M1530 -400l440 -720 441 -213 680 -753 610 -50 -860 920 -790 490Z"
					fill="#f3df9e"
					stroke="#75b9c9"
					strokeWidth="28"
				/>
			)}
			<path
				data-region="shallow"
				d="M-620 1025L-467 773 -294 545 -140 557 -25 416Q39 393 57 369T116 344Q178 330 195 310T261 283Q279 272 289 256T336 231Q405 224 394 166Q392 138 435 134T489 100Q520 43 463 39Q425 44 398 83T356 115Q326 130 300 125L234 135Q218 137 222 126T276 91L363 47 387 -25L559 -316 935 -780 550 -355 -210 -70 -468 750Z M372 420Q400 363 459 343T546 295T633 252T730 212L912 170 890 322 540 580 330 520Z"
				fill={ink.shallow}
				stroke={ink.contour}
				strokeWidth={ink.contourWidth}
				strokeDasharray="3 2"
			/>
			{[coast, island, rocks].map((d, i) => (
				<g data-region="land" key={d}>
					<path
						d={d}
						pointerEvents="none"
						stroke="#629fae"
						fill="none"
						strokeWidth={i === 2 ? 24 : 40}
						strokeLinejoin="round"
						opacity=".21"
					/>
					<path
						d={d}
						fill={ink.land}
						stroke={ink.coast}
						strokeWidth={coastWidth(region, coverage)}
						strokeLinejoin="round"
					/>
				</g>
			))}
			<g pointerEvents="none" clipPath={`url(#${dry})`} fill="none">
				{Array.from({ length: 14 }, (_, index) => index).map((i) => (
					<g key={25 + i * 12} stroke="#b28846" strokeWidth=".7">
						<ellipse
							cx="92"
							cy="69"
							rx={25 + i * 12}
							ry={12 + i * 9}
							transform="rotate(-32 92 69)"
						/>
						<ellipse
							cx="651"
							cy="411"
							rx={46 + i * 10}
							ry={17 + i * 6}
							transform="rotate(-29 651 411)"
						/>
					</g>
				))}
				<path
					d="M-2 271Q52 223 99 235T193 202T340 174M13 0Q38 74 52 117T54 205L63 227M485 426Q572 365 613 357T710 322"
					stroke="#946029"
					strokeWidth="4"
				/>
				<path
					d="M-2 271Q52 223 99 235T193 202T340 174M13 0Q38 74 52 117T54 205L63 227M485 426Q572 365 613 357T710 322"
					stroke="#fff9dc"
					strokeWidth="2.4"
				/>
				{Array.from({ length: 63 }, (_, index) => index).map((i) => (
					<rect
						key={34 + i * 8}
						x={34 + (i % 16) * 8}
						y={213 + Math.floor(i / 16) * 10 + 4 * Math.sin(i * 3)}
						width={4 + (i % 3)}
						height={3 + (i % 5)}
						transform="rotate(-16 99 230)"
						fill="#524230"
					/>
				))}
			</g>
			<path
				pointerEvents="none"
				d="M81 202l-4 -14 19 -11 M117 207l-4 -19 M132 198l-7 -12"
				stroke="#302e28"
				strokeWidth={coverage && coverage <= 500 ? 1 : 3}
				fill="none"
			/>

			{coverage === 500 && showLabels && (
				<g strokeWidth=".15" fill="#143a44" fontSize="2.2" fontStyle="italic">
					<path
						d="M92 168Q109 162 122 166T131 170M92 189Q108 182 114 177T131 175"
						fill="none"
						stroke="#315361"
						strokeDasharray=".6 .5"
					/>
					<text x="96" y="165">
						2
					</text>
					<text x="106" y="183">
						5
					</text>
					<text x="117" y="192">
						6 P
					</text>
					<text x="101" y="175">
						4
					</text>
					<text x="99" y="194">
						7 M
					</text>
					<text x="121" y="172">
						3
					</text>
					<path d="M113 188l4 19M125 186l7 12" fill="none" stroke="#fff1cd" />
				</g>
			)}
			{reading && (
				<g pointerEvents="none" fill="#534631" fontStyle="italic">
					<text x="164" y="239" fontSize="16" transform="rotate(-18 164 239)">
						{t("chart.village")}
					</text>
					<text
						x="550"
						y="396"
						fontSize="20"
						letterSpacing="4"
						transform="rotate(-21 550 396)"
					>
						{t("chart.island")}
					</text>
					<text x="270" y="183" fontSize="14">
						{t("chart.cape")}
					</text>
					<text x="143" y="157" transform="rotate(-22 143 157)" fill="#154e68">
						{t("chart.bay")}
					</text>
				</g>
			)}
		</svg>
	);
}
