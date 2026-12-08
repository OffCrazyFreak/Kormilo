// One-off generator for the app icons, iOS launch screens and shortcut tiles. Run from the repo root:
//   SHARP_FROM=/path/to/folder/with/sharp/ node scripts/generate-pwa-assets.mjs
// sharp is not a dependency of the app: install it in a throwaway folder (npm i sharp) and point SHARP_FROM at it.
import { mkdir, readFile } from "node:fs/promises";
import { createRequire } from "node:module";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const requireFrom = createRequire(
	path.join(process.env.SHARP_FROM ?? ROOT, "noop.js"),
);
const sharp = requireFrom("sharp");
const requireApp = createRequire(path.join(ROOT, "noop.js"));
const { createElement } = requireApp("react");
const { renderToStaticMarkup } = requireApp("react-dom/server");
const lucide = requireApp("lucide-react");

const NAVY = "#002c78";
const APP_NAVY = "#04122a"; // the dark app background, also the manifest background_color
const SKY = "#00aef3";
const WHITE = "#ffffff";
const CORNER = 96 / 512; // brand corner radius, as a share of the tile

// The compass mark of the logo (BrandMark), white on the navy tile.
function markSvg(px) {
	return Buffer.from(
		`<svg xmlns="http://www.w3.org/2000/svg" width="${px}" height="${px}" viewBox="0 0 32 32">
<circle cx="16" cy="16" r="15" fill="none" stroke="${WHITE}" stroke-width="2"/>
<path d="M16 3 L19 16 L16 21 L13 16 Z" fill="${SKY}"/>
<path d="M16 29 L13 16 L16 11 L19 16 Z" fill="${WHITE}"/>
<path d="M3 16 L16 13 L21 16 L16 19 Z" fill="${WHITE}" opacity="0.6"/>
</svg>`,
	);
}

function tileSvg(size, rounded) {
	const radius = rounded ? Math.round(size * CORNER) : 0;

	return Buffer.from(
		`<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}"><rect width="${size}" height="${size}" rx="${radius}" fill="${NAVY}"/></svg>`,
	);
}

async function iconTile(size, { rounded, markRatio }) {
	const mark = Math.round(size * markRatio);

	return sharp(tileSvg(size, rounded))
		.composite([
			{
				input: await sharp(markSvg(mark)).png().toBuffer(),
				left: Math.round((size - mark) / 2),
				top: Math.round((size - mark) / 2),
			},
		])
		.png();
}

const icons = path.join(ROOT, "public/brand/icons");
await mkdir(icons, { recursive: true });

// any: rounded, roomy; maskable: full bleed, the mark stays inside the 80% safe circle; apple: full bleed, iOS adds the squircle.
for (const size of [192, 512]) {
	await (await iconTile(size, { rounded: true, markRatio: 0.62 })).toFile(
		path.join(icons, `icon-${size}.png`),
	);
	await (await iconTile(size, { rounded: false, markRatio: 0.56 })).toFile(
		path.join(icons, `icon-maskable-${size}.png`),
	);
}
await (await iconTile(180, { rounded: false, markRatio: 0.62 })).toFile(
	path.join(icons, "apple-touch-icon-180.png"),
);

// iOS launch screens: the app navy the manifest uses, so the launch screen and the first frame match, with the mark in the middle.
const splash = path.join(ROOT, "public/splash");
await mkdir(splash, { recursive: true });
const devices = JSON.parse(
	await readFile(
		path.join(ROOT, "src/lib/pwa/ios-splash-screens.json"),
		"utf8",
	),
);

for (const device of devices) {
	const pxWidth = device.width * device.ratio;
	const pxHeight = device.height * device.ratio;
	const mark = Math.round(Math.min(pxWidth, pxHeight) * 0.3);

	await sharp({
		create: {
			width: pxWidth,
			height: pxHeight,
			channels: 4,
			background: APP_NAVY,
		},
	})
		.composite([
			{
				input: await sharp(markSvg(mark)).png().toBuffer(),
				left: Math.round((pxWidth - mark) / 2),
				top: Math.round((pxHeight - mark) / 2),
			},
		])
		.png({ palette: true })
		.toFile(path.join(splash, `apple-splash-${pxWidth}-${pxHeight}.png`));
}

// Shortcut tiles: the same lucide icons as the navigation, white on navy; a masked tile is full bleed, an unmasked one keeps the corner radius.
const shortcuts = path.join(ROOT, "public/brand/shortcuts");
await mkdir(shortcuts, { recursive: true });
const SHORTCUTS = {
	ucenje: "BookOpen",
	vjezba: "ListChecks",
	ispit: "ClipboardCheck",
};

for (const [id, iconName] of Object.entries(SHORTCUTS)) {
	const glyphPx = Math.round(192 * 0.66);
	const glyph = renderToStaticMarkup(
		createElement(lucide[iconName], {
			size: glyphPx,
			color: WHITE,
			strokeWidth: 2,
		}),
	);

	for (const [suffix, rounded] of [
		["", false],
		["-any", true],
	]) {
		await sharp(tileSvg(192, rounded))
			.composite([
				{
					input: await sharp(Buffer.from(glyph)).png().toBuffer(),
					left: Math.round((192 - glyphPx) / 2),
					top: Math.round((192 - glyphPx) / 2),
				},
			])
			.png()
			.toFile(path.join(shortcuts, `${id}${suffix}.png`));
	}
}

console.log("Generated icons, launch screens and shortcut tiles.");
