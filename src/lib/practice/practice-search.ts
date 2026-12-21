import { z } from "zod";
import { AREA_SLUGS, EXAM_SUBJECT_IDS } from "@/content/active-course";

const PRACTICE_MODES = [
	"podrucje",
	"mjesovito",
	"pogresni",
	"slabo",
	"oznaceno",
	"ponavljanje",
] as const;

export const practiceModeSchema = z.enum(PRACTICE_MODES);

export type PracticeMode = z.output<typeof practiceModeSchema>;

const SESSION_LENGTHS = [10, 20, "sve"] as const;

export type SessionLength = (typeof SESSION_LENGTHS)[number];

export const practiceSearchSchema = z.object({
	mode: practiceModeSchema.default("mjesovito").catch("mjesovito"),
	area: z.enum(AREA_SLUGS).optional().catch(undefined),
	lesson: z.string().max(120).optional().catch(undefined),
	subject: z.enum(EXAM_SUBJECT_IDS).optional().catch(undefined),
	length: z
		.union([z.literal(10), z.literal(20), z.literal("sve")])
		.default(10)
		.catch(10),
	/** A B learner may narrow practice to A; an A learner is always kept to A. */
	level: z.enum(["A", "B"]).optional().catch(undefined),
	/** "end" holds back right and wrong until the set is over, like the exam. */
	feedback: z.enum(["instant", "end"]).default("instant").catch("instant"),
});

export type IPracticeSearch = z.output<typeof practiceSearchSchema>;
