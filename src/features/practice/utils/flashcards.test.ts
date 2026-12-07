import { describe, expect, it } from "vitest";
import course from "@/content/voditelj-brodice";
import {
	ALL_DECKS,
	deckCards,
	deckStats,
	RECURRING_DECK,
	reviewOrder,
} from "@/features/practice/utils/flashcard-deck";
import {
	currentCardId,
	flashcardReducer as reduce,
	startFlashcards,
} from "@/features/practice/utils/flashcard-session";
import { subjectOfArea } from "@/lib/content/course-selectors";

const today = "2026-11-20";

describe("deckCards", () => {
	it("gives an A learner only common and A cards", () => {
		const cards = deckCards(course, "A", ALL_DECKS);

		expect(cards.length).toBeGreaterThan(0);
		expect(cards.every((card) => card.level !== "B")).toBe(true);
		expect(deckCards(course, "B", ALL_DECKS)).toHaveLength(
			course.studyCards.length,
		);
	});

	it("keeps only the cards that were already questions on request", () => {
		const asked = deckCards(course, "B", ALL_DECKS, { asAskedOnly: true });

		expect(asked.length).toBeGreaterThan(0);
		expect(asked.length).toBeLessThan(course.studyCards.length);
		expect(asked.every((card) => !card.reworded)).toBe(true);
	});

	it("gives the recurring deck only the recurring cards, across subjects", () => {
		const cards = deckCards(course, "B", RECURRING_DECK);
		const ids = new Set(
			course.recurringTopics.flatMap((topic) => topic.cardIds),
		);

		expect(cards.map((card) => card.id).sort()).toEqual([...ids].sort());
		expect(
			new Set(cards.map((card) => subjectOfArea(course, card.area))).size,
		).toBeGreaterThan(1);
	});

	it("groups cards by exam subject", () => {
		const cards = deckCards(course, "B", "motoristika");

		expect(cards.length).toBeGreaterThan(0);
		expect(
			cards.every((card) => subjectOfArea(course, card.area) === "motoristika"),
		).toBe(true);
	});
});

describe("study card prompts", () => {
	it("are questions wherever we wrote them", () => {
		const reworded = course.studyCards.filter((card) => card.reworded);

		expect(reworded.length).toBeGreaterThan(0);
		expect(reworded.filter((card) => !card.prompt.endsWith("?"))).toEqual([]);
	});

	it("never promise an answer the app does not give", () => {
		expect(
			course.studyCards.filter((card) =>
				/predavač na tečaju/i.test(card.answer),
			),
		).toEqual([]);
	});
});

describe("deckStats and reviewOrder", () => {
	it("puts recurring cards first inside each part", () => {
		const [first, second, third] = course.studyCards;

		if (!first || !second || !third) {
			throw new Error("The test needs three cards.");
		}

		const order = reviewOrder(
			[first, second, third],
			{},
			today,
			new Set([third.id]),
		);

		expect(order.map((card) => card.id)).toEqual([
			third.id,
			first.id,
			second.id,
		]);
	});

	const [first, second, third] = deckCards(course, "B", ALL_DECKS);

	if (!first || !second || !third) {
		throw new Error("The course needs three cards");
	}

	const boxes = {
		[first.id]: { box: 3, reviewedOn: "2026-11-19" },
		[second.id]: { box: 1, reviewedOn: "2026-11-19" },
	} as const;

	it("counts unknown, due and new cards apart", () => {
		expect(deckStats([first, second, third], boxes, today)).toEqual({
			total: 3,
			unknown: 1,
			due: 1,
			fresh: 1,
		});
	});

	it("puts due and new cards before the waiting ones", () => {
		expect(
			reviewOrder([first, second, third], boxes, today).map((card) => card.id),
		).toEqual([second.id, third.id, first.id]);
	});
});

describe("flashcardReducer", () => {
	it("shows the answer, grades and loops over the missed cards", () => {
		let state = startFlashcards(["c1", "c2", "c3"]);

		expect(reduce(state, { type: "grade", known: true })).toBe(state);

		state = reduce(state, { type: "reveal" });
		expect(state.phase).toBe("back");

		state = reduce(state, { type: "grade", known: true });
		state = reduce(reduce(state, { type: "reveal" }), {
			type: "grade",
			known: false,
		});
		state = reduce(reduce(state, { type: "reveal" }), {
			type: "grade",
			known: false,
		});

		expect(state.phase).toBe("summary");
		expect(state.known).toEqual(["c1"]);
		expect(state.missed).toEqual(["c2", "c3"]);

		state = reduce(state, { type: "repeatMissed" });

		expect(state.round).toBe(2);
		expect(state.queue).toEqual(["c2", "c3"]);
		expect(currentCardId(state)).toBe("c2");

		state = reduce(reduce(state, { type: "reveal" }), {
			type: "grade",
			known: true,
		});
		state = reduce(reduce(state, { type: "reveal" }), {
			type: "grade",
			known: true,
		});

		expect(state.phase).toBe("summary");
		expect(state.missed).toEqual([]);
		expect(reduce(state, { type: "repeatMissed" })).toBe(state);
	});
});
