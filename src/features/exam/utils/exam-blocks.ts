import type { IQuestion } from "@/content/types";
import type { IExamBlock } from "@/lib/exam/exam-types";

/** The exam's questions in the order they are asked. */
export function blockQuestions(blocks: IExamBlock[]): IQuestion[] {
	return blocks.flatMap((block) => block.questions);
}

export function blockOfIndex(
	blocks: IExamBlock[],
	index: number,
): IExamBlock | undefined {
	return blocks.find(
		(block) =>
			index >= block.startIndex &&
			index < block.startIndex + block.questions.length,
	);
}
