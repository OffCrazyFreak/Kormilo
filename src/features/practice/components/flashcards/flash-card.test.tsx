import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import type { IStudyCard } from "@/content/types";
import FlashCard from "@/features/practice/components/flashcards/flash-card";

const docCard: IStudyCard = {
	id: "qa-001",
	area: "karte-navigacija",
	level: "common",
	prompt: "Kompas",
	answer: "Kompas je naprava za mjerenje horizontalnih kuteva.",
	ref: "I.5",
	source: "qa-doc",
};

const ourAnswer: IStudyCard = {
	...docCard,
	id: "qa-042",
	ref: "Teme 1",
	source: "qa-doc-question",
};

function renderRevealed(card: IStudyCard) {
	render(
		<FlashCard
			card={card}
			subject="Pomorska plovidba"
			revealed
			onReveal={() => {}}
		/>,
	);
}

describe("FlashCard", () => {
	it("shows the question, the tags and no source line on the front, and reveals on tap", () => {
		let revealed = false;

		render(
			<FlashCard
				card={ourAnswer}
				subject="Pomorska plovidba"
				revealed={false}
				onReveal={() => {
					revealed = true;
				}}
			/>,
		);

		expect(screen.getByText("Pomorska plovidba")).toBeTruthy();
		expect(screen.queryByText(/dokument|materijal/i)).toBeNull();

		fireEvent.click(screen.getByRole("button"));

		expect(revealed).toBe(true);
	});

	it("shows the answer without any source line", () => {
		renderRevealed(docCard);

		expect(screen.getByText(docCard.answer)).toBeTruthy();
		expect(
			screen.queryByText(/dokument|materijal|Odgovor smo napisali/i),
		).toBeNull();
	});

	it("shows the correction under the answer when the card has one", () => {
		renderRevealed({ ...docCard, correction: "Danas vrijedi drugo." });

		expect(screen.getByRole("note", { name: "Ispravak" })).toBeTruthy();
		expect(screen.getByText("Danas vrijedi drugo.")).toBeTruthy();
	});
});
