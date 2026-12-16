import type { IFrame } from "../shared/offshore/spec";

export type Readout = NonNullable<IFrame["radio"]>;

export function paintScreen(ctx: CanvasRenderingContext2D, state: Readout) {
	const { text, indicator, tx, on = true, dim } = state;
	const back = ctx.createLinearGradient(0, 0, 45, 300);
	back.addColorStop(0, dim ? "#af9f67" : "#ffefab");
	back.addColorStop(1, dim ? "#90713e" : "#ffad4c");
	ctx.fillStyle = on ? back : "#253941";
	ctx.fillRect(0, 0, 800, 300);
	if (!on) return;
	const ink = "#1e2732";
	ctx.fillStyle = tx ? "#a22a1d" : ink;
	ctx.fillRect(24, 18, 98, 61);
	ctx.fillStyle = "#fff6c1";
	ctx.textAlign = "center";
	ctx.font = "bold 54px monospace";
	ctx.fillText(tx ? "TX" : "RX", 73, 68);
	ctx.fillStyle = ink;
	ctx.textAlign = "left";
	ctx.fillText(indicator, 147, 68, 470);
	for (let i = 0; i < 6; i++)
		ctx.fillRect(638 + i * 24, 67 - 8 * i, 14, 12 + 8 * i);
	ctx.fillRect(24, 92, 752, 4);
	ctx.textAlign = "center";
	ctx.font = "bold 162px monospace";
	ctx.fillText(text, 400, 251, 750);
	for (let i = 0; i < 300; i += 4) {
		ctx.fillStyle = "rgba(64,48,15,.07)";
		ctx.fillRect(0, i, 800, 1);
	}
}
