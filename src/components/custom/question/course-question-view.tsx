import QuestionView, {
	type IQuestionViewProps,
} from "@/components/custom/question/question-view";
import RecurringBadge from "@/components/custom/question/recurring-badge";
import ReportQuestionButton from "@/components/custom/question/report-question-button";
import VisualFrame from "@/components/custom/visuals/visual-frame";

type ICourseQuestionViewProps = Omit<
	IQuestionViewProps,
	"marker" | "reportControl" | "visual"
>;

export default function CourseQuestionView(props: ICourseQuestionViewProps) {
	const { question, revealed } = props;
	const media = question.media;

	return (
		<QuestionView
			{...props}
			marker={<RecurringBadge itemId={question.id} />}
			reportControl={<ReportQuestionButton questionId={question.id} />}
			visual={
				media && (revealed || !media.revealOnly) ? (
					<VisualFrame
						key={question.id}
						visual={media.visual}
						props={media.props}
						hideAnswer={!revealed}
					/>
				) : null
			}
		/>
	);
}
