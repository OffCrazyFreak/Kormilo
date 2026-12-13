import { Search } from "lucide-react";
import { useTranslations } from "use-intl";
import {
	HEADER_CIRCLE,
	HEADER_ICON,
} from "@/components/custom/app-shell/header/header-control";

interface ISearchButtonProps {
	onClick: () => void;
}

/** The magnifier in the phone top bar. */
export default function SearchButton({ onClick }: ISearchButtonProps) {
	const t = useTranslations("search");

	return (
		<button
			type="button"
			onClick={onClick}
			aria-label={t("title")}
			aria-haspopup="dialog"
			className={HEADER_CIRCLE}
		>
			<Search className={HEADER_ICON} aria-hidden="true" />
		</button>
	);
}
