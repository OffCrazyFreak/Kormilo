import type { IQuestion } from "@/content/types";

export interface IExamBlock {
	subjectId: string;
	label: string;
	questions: IQuestion[];
	/** Position of the block's first question in the whole exam, from 0. */
	startIndex: number;
}

interface ISubjectResult {
	correct: number;
	total: number;
	passed: boolean;
}

export interface ISubjectScore extends ISubjectResult {
	subjectId: string;
	label: string;
}

export interface IExamOutcome {
	score: number;
	passed: boolean;
	perSubject: Record<string, ISubjectResult>;
	/** Each answered question's grade, recorded as an exam attempt. */
	graded: { questionId: string; correct: boolean }[];
}
