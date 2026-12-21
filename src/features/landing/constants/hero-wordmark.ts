import {
	ARROW_FACES,
	RIVA_WHITE,
	WHEEL_PATH,
} from "@/components/custom/layout/brand/brand-mark-shape";

// Keep the letter widths fixed even when the device substitutes a wider serif.
const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="2560" height="1152" viewBox="0 0 1000 450" fill="${RIVA_WHITE}">
	<defs><filter id="shade" x="-20%" y="-30%" width="140%" height="160%"><feDropShadow dy="2" stdDeviation="5" flood-color="#00243e" flood-opacity=".65"/></filter></defs>
	<g filter="url(#shade)">
	<g font-family="Georgia,serif" font-weight="bold" font-size="229" text-anchor="start">
		<text x="68" y="302" textLength="178" lengthAdjust="spacingAndGlyphs">K</text>
		<text x="398" y="302" textLength="534" lengthAdjust="spacingAndGlyphs">rmilo</text>
	</g>
	<g transform="translate(246 154) scale(.397)">
		<path d="${WHEEL_PATH}" fill-rule="evenodd"/>
		${ARROW_FACES.map((face) => `<polygon points="${face.points}" fill="${face.fill}"/>`).join("")}
	</g>
	</g>
</svg>`;

export const HERO_WORDMARK = `data:image/svg+xml,${encodeURIComponent(svg)}`;
