import { useTranslations } from "use-intl";
import type messages from "@/messages/hr";

export type ErrorCode = keyof typeof messages.errors;

interface IErrorMessageProps {
	code: ErrorCode;
}

export default function ErrorMessage({ code }: IErrorMessageProps) {
	const t = useTranslations("errors");

	return t(code);
}
