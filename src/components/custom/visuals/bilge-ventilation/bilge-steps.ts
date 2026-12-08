interface IBilgeStep {
	id: "vapour" | "blower" | "start";
	blowerOn: boolean;
	vapour: boolean;
	engineMayStart: boolean;
}

export const BILGE_STEPS: readonly IBilgeStep[] = [
	{ id: "vapour", blowerOn: false, vapour: true, engineMayStart: false },
	{ id: "blower", blowerOn: true, vapour: false, engineMayStart: false },
	{ id: "start", blowerOn: true, vapour: false, engineMayStart: true },
];
