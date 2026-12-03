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
	it("marks a card whose question and answer come from the document", () => {
		renderRevealed(docCard);

		expect(screen.getByText("Iz dokumenta")).toBeTruthy();
		expect(
			screen.getByText("Pitanje I.5 iz pripremnog materijala"),
		).toBeTruthy();
		expect(screen.queryByText(/Odgovor smo napisali mi/)).toBeNull();
	});

	it("says we wrote the answer when only the question is from the document", () => {
		renderRevealed(ourAnswer);

		expect(screen.getByText("Pitanje iz dokumenta, odgovor naš")).toBeTruthy();
		expect(
			screen.getByText(
				"Pripremni materijal, Teme 1. Odgovor smo napisali mi iz naših lekcija.",
			),
		).toBeTruthy();
	});

	it("shows the badge on the front too and reveals on tap", () => {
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

		expect(screen.getByText("Pitanje iz dokumenta, odgovor naš")).toBeTruthy();

		fireEvent.click(screen.getByRole("button"));

		expect(revealed).toBe(true);
	});
});
