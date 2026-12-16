import { type ReactNode, useState } from "react";
import { useTranslations } from "use-intl";
import QuizChoices from "../quiz-choices";

interface ISignalExerciseProps<T extends string> {
	options: readonly T[];
	prompt: string;
	label: (id: T) => string;
	renderSignal: (id: T) => ReactNode;
	children: ReactNode;
}
export default function SignalExercise<T extends string>({
	options,
	prompt,
	label,
	renderSignal,
	children,
}: ISignalExerciseProps<T>) {
	const [signal, setSignal] = useState<T>();
	const t = useTranslations("visuals.light-characteristic-reader");
	function next() {
		const pool = options.filter((value) => value !== signal);
		setSignal(pool[Math.floor(Math.random() * pool.length)]);
	}
	return (
		<div className="space-y-3">
			<button
				className="min-h-11 rounded-xl bg-[#0c5468] px-4 font-medium text-white hover:bg-[#137287]"
				type="button"
				aria-pressed={!!signal}
				onClick={() => (signal ? setSignal(undefined) : next())}
			>
				{signal ? t("explore") : t("quiz")}
			</button>
			{signal ? (
				<div
					key={signal}
					className="space-y-3 rounded-xl bg-[#082634] p-3 text-white"
				>
					{renderSignal(signal)}
					<QuizChoices
						tone="night"
						prompt={prompt}
						answer={signal}
						choices={options.map((value) => ({ value, label: label(value) }))}
						onNext={next}
					/>
				</div>
			) : (
				children
			)}
		</div>
	);
}
