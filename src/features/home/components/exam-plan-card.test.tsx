import { screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import ExamPlanCard from "@/features/home/components/exam-plan-card";
import { renderWithRouter } from "@/lib/testing/render-with-router";

function renderCard(props: Partial<Parameters<typeof ExamPlanCard>[0]> = {}) {
	return renderWithRouter(() => (
		<ExamPlanCard daysLeft={5} dueQuestions={0} dueCards={0} {...props} />
	));
}

describe("ExamPlanCard", () => {
	it("counts the days when the exam is further away", async () => {
		await renderCard({ daysLeft: 5 });

		expect(screen.getByText("Još 5 dana do ispita")).toBeTruthy();
		expect(
			screen.getByText("Ovo je najkorisnije za posljednje dane."),
		).toBeTruthy();
	});

	it("says tomorrow and advises against new lessons the day before", async () => {
		await renderCard({ daysLeft: 1 });

		expect(screen.getByText("Ispit je sutra")).toBeTruthy();
		expect(
			screen.getByText("Bez novih lekcija: ponovi i odmori se."),
		).toBeTruthy();
	});

	it("says today on the day of the exam", async () => {
		await renderCard({ daysLeft: 0 });

		expect(screen.getByText("Ispit je danas")).toBeTruthy();
	});

	it("offers the due review only when something is due", async () => {
		await renderCard({ dueQuestions: 0 });
		expect(screen.queryByText(/Ponovi što je na redu/)).toBeNull();
	});

	it("shows the due counts and the weakest subject", async () => {
		await renderCard({
			dueQuestions: 12,
			dueCards: 3,
			weakestSubject: "motoristika",
		});

		expect(
			screen.getByText(/Ponovi što je na redu \(12 pitanja\)/),
		).toBeTruthy();
		expect(screen.getByText(/3 kartice na redu/)).toBeTruthy();
		expect(screen.getByText("Vježbaj najslabiji predmet")).toBeTruthy();
	});
});
