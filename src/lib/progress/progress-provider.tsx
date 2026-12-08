import type { ReactNode } from "react";
import { ProgressContext } from "@/lib/progress/progress-context";
import {
	browserProgressStore,
	type IProgressStore,
} from "@/lib/progress/progress-store";

interface IProgressProviderProps {
	children: ReactNode;
	/** A store over other storage, instead of the browser one. */
	store?: IProgressStore;
}

export default function ProgressProvider({
	children,
	store = browserProgressStore,
}: IProgressProviderProps) {
	return <ProgressContext value={store}>{children}</ProgressContext>;
}
