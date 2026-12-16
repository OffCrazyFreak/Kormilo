import { coastline, islands } from "./adriatic-coast";
import SurveyWater from "./survey-water";

const sea = `M${coastline.join(" L")}Z`;
export default function AdriaticBasin() {
	return (
		<g aria-hidden>
			<rect width="340" height="360" fill="#e1dfaf" />
			{[0, 12, 24, 36].map((offset) => (
				<path
					key={offset}
					d="M75 0L142 29L190 42L203 74L267 104L304 153L323 173 M0 50L59 136L86 148L121 191L159 223L176 261L219 272L251 324"
					stroke="#ad9957"
					strokeOpacity=".44"
					fill="none"
					transform={`translate(0 ${offset})`}
				/>
			))}
			<path d={sea} fill="#65c7d4" stroke="#617c65" strokeWidth="2" />
			<g opacity=".17">
				<SurveyWater width={340} height={360} />
			</g>
			<path
				d={sea}
				fill="none"
				stroke="#edfffa"
				strokeWidth="5"
				opacity=".59"
			/>
			{islands.map(([cx, cy, rx, ry, angle]) => (
				<ellipse
					key={cx}
					cx={cx}
					cy={cy}
					rx={rx}
					ry={ry}
					transform={`rotate(${angle} ${cx} ${cy})`}
					fill="#ece3ac"
					stroke="#427b76"
					strokeWidth=".8"
				/>
			))}
		</g>
	);
}
