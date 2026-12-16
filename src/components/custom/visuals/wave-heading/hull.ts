export function paintHull(
	c: CanvasRenderingContext2D,
	stern: boolean,
	small: boolean,
) {
	const { grad, disk, path } = brushes(c);
	const rail = "#44545b",
		ivory = "#ffefd0",
		glass = grad(-65, -25, "#265665", "#041f31"),
		stripe = "#d8823f";
	if (!stern) {
		path(
			"M-161 -34 Q-89 -15 146 -19 L139 22 L-111 22 Q-143 9 -161 -34",
			"#0c3446",
			rail,
		);
		path("M-126 14L141 13L139 22H-112Z", "#b94d2f");
		path(
			"M-161 -34Q-58 -19 146 -21L143 -3Q-60 -3 -152 -17Z",
			grad(-34, -4, ivory, "#ccb997"),
		);
		path("M-161 -34Q-66 -21 147 -21", null, stripe, 4);
		if (!small) {
			path(
				"M-83 -28L-56 -42L-39 -67L50 -67L73 -29L140 -28V-20L-83 -23Z",
				ivory,
				rail,
				1.3,
			);
			path(
				"M-50 -43L-36 -64H-13V-43ZM-9 -64H17V-43H-9ZM21 -64H47L58 -43H21Z",
				glass,
			);
			path(
				"M-35 -64L-19 -64L-32 -44L-46 -44ZM25 -63H31L21 -47V-57Z",
				"#ffffff30",
			);
			path("M-48 -69H72L67 -64H-45Z", ivory, rail);
			path("M7 -69L12 -78H23L26 -69Z", ivory, rail);
			path(
				"M25 -71L34 -103M61 -65L77 -24M-153 -33L-155 -49Q-93 -39 -57 -40M-117 -29V-44M-88 -27V-41M78 -23V-35H139V-21M113 -35V-22",
				null,
				rail,
				1.6,
			);
		} else {
			path("M-34 -25L-22 -46H8V-24Z", ivory, rail);
			path("M-22 -46V-62H8V-46Z", glass);
			path("M146 -13L147 -38H166V15H154V-9Z", glass);
		}
		path("M104 -23V-34L131 -34L130 -23Z", "#e9d8b7");
		path("M143 -6H158V-2H143Z", stripe, rail);
		for (let i = 0; i < 5; i++)
			disk(-66 + i * 29, -15 + i * 0.55, 3.8, "#143543");
	} else {
		path("M-51 -28L-43 13L0 30L43 13L51 -28Z", "#102e40", rail);
		path("M-45 8L0 23L45 8L43 14L0 31L-43 14Z", "#b84d2a");
		if (!small) {
			path("M-41 -27L-34 -68H34L41 -27Z", ivory, rail);
			path("M-31 -64H-2V-42H-34ZM2 -64H31L34 -42H2Z", glass);
			path("M-41 -68L-38 -72H38L41 -68Z", ivory, rail);
			path("M-12 -72L-8 -81H8L12 -72Z", ivory, rail);
			path(
				"M13 -72V-105M-48 -27V-41H-38M48 -27V-41H38M-40 -68L-45 -30M40 -68L45 -30",
				null,
				rail,
				1.7,
			);
		} else {
			path("M-18 -26V-51H18V-26Z", ivory, rail);
			path("M-16 -51V-62H16V-51Z", glass);
		}
		path("M-50 -29H50L48 -9H-48Z", ivory, rail);
		path("M-38 -35H38V-22H-38Z", "#fff2d6", rail);
		path("M-32 -21H32V-12H-32Z", "#1b5b61");
		path("M-52 -9H52V-4H-52Z", stripe, rail);
		if (small) path("M-12 -32H12V13H-12Z", glass, rail);
	}
}

export function brushes(c: CanvasRenderingContext2D) {
	function path(
		d: string,
		fill: string | CanvasGradient | null,
		stroke?: string,
		width = 1,
	) {
		const p = new Path2D(d);
		if (fill) {
			c.fillStyle = fill;
			c.fill(p);
		}
		if (stroke) {
			c.lineWidth = width;
			c.strokeStyle = stroke;
			c.stroke(p);
		}
	}
	function grad(y: number, z: number, ...stops: string[]) {
		const g = c.createLinearGradient(0, y, 0, z);
		stops.forEach((s, i) => {
			g.addColorStop(i / (stops.length - 1), s);
		});
		return g;
	}
	function disk(x: number, y: number, r: number, f: string) {
		c.fillStyle = f;
		c.beginPath();
		c.arc(x, y, r, 0, Math.PI * 2);
		c.fill();
	}

	return { grad, disk, path };
}
