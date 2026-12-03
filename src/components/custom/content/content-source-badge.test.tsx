import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import ContentSourceBadge from "@/components/custom/content/content-source-badge";

describe("ContentSourceBadge", () => {
	it.each([
		["original", "Naše pitanje"],
		["qa-doc", "Iz dokumenta"],
		["qa-doc-question", "Pitanje iz dokumenta, odgovor naš"],
	] as const)("labels %s as %s", (source, label) => {
		render(<ContentSourceBadge source={source} />);

		expect(screen.getByText(label)).toBeTruthy();
	});

	it("explains who wrote the answer when the question is from the document", () => {
		render(<ContentSourceBadge source="qa-doc-question" />);

		expect(
			screen.getByTitle(
				"Pitanje je iz dokumenta s pitanjima i odgovorima, a odgovor smo napisali mi.",
			),
		).toBeTruthy();
	});
});
