import type { VisualProps } from "@/components/custom/visuals/shared/visual-props";
import type { VisualId } from "@/content/types";
import course from "@/content/voditelj-brodice";

interface IGalleryVisual {
	id: VisualId;
	title: string;
	/** Every prop combination the course content passes, plus the extra modes each visual offers; question media are added below. */
	variants: VisualProps[];
}

const BASE_GALLERY: IGalleryVisual[] = [
	{
		id: "iala-buoy-explorer",
		title: "IALA oznake",
		variants: [
			{ focus: "all" },
			{ focus: "lateral" },
			{ focus: "other" },
			{ mark: "port", direction: "inbound" },
			{ mark: "starboard", direction: "outbound" },
			{ mark: "preferred-channel-starboard", direction: "inbound" },
			{ mark: "isolated-danger" },
			{ mark: "new-danger" },
		],
	},
	{
		id: "cardinal-quadrant",
		title: "Kardinalne oznake",
		variants: [
			{ mode: "explore" },
			{ mark: "N" },
			{ mode: "identify", mark: "N" },
			{ mode: "identify", mark: "E" },
			{ mark: "S", mode: "pass" },
			{ mode: "quiz" },
		],
	},
	{
		id: "ship-lights-viewer",
		title: "Svjetla plovila",
		variants: [
			{ focus: "sectors", vessel: "power-12-50m" },
			{ focus: "power-driven", vessel: "power-over-50m" },
			{ focus: "sailing", vessel: "sailing-under-20m" },
			{ focus: "special", vessel: "trawler" },
			{ vessel: "power-12-50m", view: "bow" },
			{ vessel: "power-12-50m", view: "starboard" },
			{ vessel: "power-12-50m", view: "port" },
			{ vessel: "power-12-50m", view: "stern" },
			{ vessel: "power-over-50m", view: "bow" },
			{ vessel: "not-under-command", view: "beam" },
			{ vessel: "trawler", view: "beam" },
			{ vessel: "towing", tow: "short", view: "bow" },
			{ vessel: "towing", tow: "long", view: "bow" },
			{ vessel: "towing", tow: "long", view: "stern" },
			{ tow: "long" },
			{ vessel: "towing", tow: "long", view: "bow", hideAnswer: true },
			{ vessel: "towing", tow: "long", view: "stern", hideAnswer: true },
			{ mode: "quiz" },
		],
	},
	{
		id: "day-shapes",
		title: "Dnevni znakovi",
		variants: [
			{ mode: "builder" },
			{ state: "anchored" },
			{ state: "aground" },
			{ state: "motor-sailing" },
			{ state: "restricted-manoeuvrability" },
			{ mode: "quiz" },
		],
	},
	{
		id: "sound-signal-player",
		title: "Zvučni signali",
		variants: [
			{ set: "manoeuvre" },
			{ set: "fog" },
			{ set: "fog", mode: "quiz" },
			{ pattern: "short" },
			{ pattern: "short-short-short" },
			{ pattern: "five-short" },
			{ pattern: "long" },
			{ pattern: "long-long-short-short" },
			{ pattern: "long-short-long-short" },
			{ pattern: "fog-power-making-way" },
			{ pattern: "fog-power-stopped" },
			{ pattern: "fog-long-short-short" },
			{ pattern: "sos" },
		],
	},
	{
		id: "collision-situations",
		title: "Izbjegavanje sudara",
		variants: [
			{ focus: "constant-bearing" },
			{ situation: "head-on" },
			{ situation: "crossing" },
			{ situation: "crossing", own: "stand-on" },
			{ situation: "crossing", own: "give-way" },
			{ situation: "overtaking" },
			{ situation: "sail-opposite-tacks", showWind: true },
			{ situation: "sail-same-tack" },
			{ situation: "power-vs-sail" },
			{ situation: "narrow-channel" },
		],
	},
	{
		id: "compass-course-calculator",
		title: "Kurs i kompas",
		variants: [
			{ mode: "course" },
			{ mode: "course", trueCourse: 135 },
			{
				mode: "variation-deviation",
				trueCourse: 90,
				variation: 3,
				deviation: -2,
			},
		],
	},
	{
		id: "light-characteristic-reader",
		title: "Karakteristika svjetla",
		variants: [
			{ code: "B C Bl(4) 10s 21m 15-10M" },
			{ code: "B C Bl(4) 10s 21m 15-10M", showSectors: true },
			{ code: "VQ(3) 5s", color: "W" },
		],
	},
	{
		id: "vhf-radio-call",
		title: "VHF poziv",
		variants: [
			{ mode: "controls" },
			{ call: "mayday" },
			{ call: "mayday", mode: "order" },
			{ call: "pan-pan" },
			{ call: "securite" },
			{ call: "routine" },
		],
	},
	{
		id: "phonetic-alphabet",
		title: "Sricanje",
		variants: [
			{ mode: "letters" },
			{ mode: "drill", words: ["Vis", "Hvar", "Krk", "Mljet", "Lastovo"] },
			{ mode: "drill", words: ["Hvar"] },
		],
	},
	{
		id: "adriatic-winds",
		title: "Vjetrovi Jadrana",
		variants: [
			{ mode: "explore" },
			{ compare: ["bura", "jugo"], show: "signs" },
			{ highlight: "maestral", show: "day-cycle" },
			{ highlight: "bura" },
			{ highlight: "jugo", show: "signs" },
			{ mode: "quiz", direction: "SW" },
		],
	},
	{
		id: "beaufort-scale",
		title: "Beaufortova ljestvica",
		variants: [{ mode: "explore" }, { value: 6 }],
	},
	{
		id: "four-stroke-engine",
		title: "Motor",
		variants: [
			{ mode: "four-stroke" },
			{ mode: "two-stroke" },
			{ mode: "diesel" },
			{ mode: "four-stroke", stroke: "compression", paused: true },
			{ mode: "instruments" },
		],
	},
	{
		id: "navigation-areas-map",
		title: "Područja plovidbe",
		variants: [
			{ rings: ["1", "3", "6", "12", "20"], showCertificate: true },
			{ highlight: "III" },
			{ highlight: "II" },
			{ highlight: "IIIb" },
			{ certificate: "A" },
		],
	},
	{
		id: "chart-triangles",
		title: "Dva trokuta na karti",
		variants: [
			{},
			{ course: 135 },
			{ course: 220 },
			{ course: 300 },
			{ course: 70, reverse: true },
			{ hideAnswer: true },
		],
	},
	{
		id: "bearing-fix",
		title: "Pozicija iz dva azimuta",
		variants: [
			{},
			{ mode: "rule", example: "question" },
			{ mode: "rule", example: "question", hideAnswer: true },
			{ mode: "fix" },
			{ mode: "fix", hideAnswer: true },
		],
	},
	{
		id: "wind-current-arrows",
		title: "Vjetar i struja",
		variants: [
			{},
			{ wind: "N", current: "E", only: "wind" },
			{ wind: "E", current: "W" },
			{ wind: "N", only: "wind", hideAnswer: true },
			{ wind: "S", current: "N", hideAnswer: true },
		],
	},
	{
		id: "propeller-walk",
		title: "Propeler i krma",
		variants: [
			{},
			{ propeller: "lijevokretni", gear: "krmom" },
			{ propeller: "desnokretni", gear: "naprijed" },
			{ mode: "kormilo", gear: "naprijed", rudder: "desno" },
			{ mode: "kormilo", gear: "krmom" },
			{ propeller: "desnokretni", gear: "krmom", hideAnswer: true },
		],
	},
	{
		id: "man-overboard",
		title: "Čovjek u moru",
		variants: [
			{ side: "desno" },
			{ side: "lijevo" },
			{ side: "desno", hideAnswer: true },
		],
	},
	{
		id: "bilge-ventilation",
		title: "Ventilacija prije pokretanja",
		variants: [{}, { hideAnswer: true }],
	},
	{
		id: "cooling-circuit",
		title: "Hlađenje motora",
		variants: [
			{},
			{ mode: "indirect" },
			{ mode: "direct", hideAnswer: true },
			{ mode: "indirect", hideAnswer: true },
		],
	},
	{
		id: "adriatic-current",
		title: "Struja na Jadranu",
		variants: [{}, { hideAnswer: true }],
	},
	{
		id: "harbour-entry",
		title: "Ulaz u luku",
		variants: [
			{},
			{ scenario: "both-small" },
			{ hideAnswer: true },
			{ scenario: "both-small", hideAnswer: true },
		],
	},
	{
		id: "first-aid-flow",
		title: "Prva pomoć korak po korak",
		variants: [{}, { hideAnswer: true }],
	},
	{
		id: "pan-pan-scenarios",
		title: "MAYDAY, PAN PAN ili SECURITE",
		variants: [
			{},
			{ scenario: "rudder" },
			{ scenario: "medico" },
			{ scenario: "log", hideAnswer: true },
		],
	},
	{
		id: "overtaking-zone",
		title: "Zona pretjecanja",
		variants: [
			{},
			{ position: "head-on" },
			{ position: "crossing" },
			{ mode: "pass", own: "sail" },
			{ position: "overtaking", hideAnswer: true },
		],
	},
	{
		id: "coast-distance",
		title: "Udaljenost od obale",
		variants: [
			{},
			{ length: 20 },
			{ length: 40 },
			{ length: 8, hideAnswer: true },
		],
	},
	{
		id: "anchoring-scope",
		title: "Sidrenje",
		variants: [
			{},
			{ depth: 3 },
			{ depth: 12 },
			{ depth: 6, weather: "wind" },
			{ depth: 6, hideAnswer: true },
		],
	},
	{
		id: "mooring-lines",
		title: "Konopi pri pristajanju",
		variants: [
			{},
			{ mode: "four-buoy" },
			{ mode: "four-anchor" },
			{ hideAnswer: true },
		],
	},
	{
		id: "wave-heading",
		title: "Plovidba po valovima",
		variants: [
			{},
			{ heading: "beam" },
			{ heading: "stern" },
			{ heading: "bow", hideAnswer: true },
			{ heading: "beam", hideAnswer: true },
		],
	},
	{
		id: "chart-scale",
		title: "Mjerilo karte",
		variants: [
			{},
			{ scale: "1000000" },
			{ scale: "300000" },
			{ scale: "5000" },
			{ scale: "100000", hideAnswer: true },
		],
	},
	{
		id: "speed-over-ground",
		title: "Brzina kroz vodu i preko dna",
		variants: [
			{},
			{ current: "krma", speed: 7, currentSpeed: 2 },
			{ current: "bok" },
			{ hideAnswer: true },
		],
	},
	{
		id: "battery-wiring",
		title: "Akumulatori",
		variants: [
			{},
			{ wiring: "paralelni" },
			{ wiring: "paralelni", hideAnswer: true },
		],
	},
	{
		id: "fuelling-order",
		title: "Točenje goriva",
		variants: [{}, { hideAnswer: true }],
	},
	{
		id: "fire-wind",
		title: "Požar na brodici",
		variants: [
			{},
			{ view: "jet" },
			{ heading: 0, hideAnswer: true },
			{ heading: 180, hideAnswer: true },
			{ view: "jet", hideAnswer: true },
		],
	},
	{
		id: "manoeuvre-signals",
		title: "Prolaz uz zvučne signale",
		variants: [
			{},
			{ side: "port" },
			{ answer: "refuse" },
			{ hideAnswer: true },
		],
	},
	{
		id: "vhf-channels",
		title: "VHF kanali",
		variants: [{}, { hideAnswer: true }],
	},
	{
		id: "pressure-systems",
		title: "Tlak, ciklona i anticiklona",
		variants: [
			{},
			{ system: "anticiklona", trend: "raste" },
			{ system: "ciklona", view: "map", hideAnswer: true },
			{ trend: "nagli", view: "trend", hideAnswer: true },
		],
	},
	{
		id: "boat-types",
		title: "Tipovi brodica",
		variants: [
			{ type: "pasara" },
			{ type: "gajeta" },
			{ type: "guc" },
			{ type: "leut" },
			{ type: "batana" },
		],
	},
	{
		id: "boat-dimensions",
		title: "Mjere brodice",
		variants: [{}, { dimension: "duljina" }, { dimension: "gaz" }],
	},
	{
		id: "knot-steps",
		title: "Uzlovi",
		variants: [
			{ knot: "pasnjak" },
			{ knot: "muski", compare: ["muski", "zastavni", "vrzni"] },
			{ knot: "zastavni" },
			{ knot: "vrzni" },
			{ knot: "sidreni" },
			{ knot: "osmica" },
		],
	},
	{
		id: "chart-dividers",
		title: "Šestar na karti",
		variants: [{}],
	},
	{
		id: "chart-reading",
		title: "Čitanje karte",
		variants: [{ view: "colours" }, { view: "bottom" }, { view: "symbols" }],
	},
];

/** Every question's media as the learner sees it before answering, so the gallery can check nothing gives the answer away. */
function questionMediaVariants(id: VisualId): VisualProps[] {
	const seen = new Set<string>();

	return course.questions.flatMap((question) => {
		if (question.media?.visual !== id) {
			return [];
		}

		const props = { ...question.media.props, hideAnswer: true };
		const key = JSON.stringify(props);

		if (seen.has(key)) {
			return [];
		}

		seen.add(key);

		return [props];
	});
}

export const GALLERY: IGalleryVisual[] = BASE_GALLERY.map((visual) => ({
	...visual,
	variants: [...visual.variants, ...questionMediaVariants(visual.id)],
}));
