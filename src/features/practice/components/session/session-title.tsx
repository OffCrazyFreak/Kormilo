interface ISessionTitleProps {
	title: string;
	/** The page heading while questions or cards run; the end, empty and summary screens have their own h1. */
	asHeading: boolean;
}

const CLASS_NAME = "min-w-0 flex-1 truncate text-[0.95rem] font-semibold";

export default function SessionTitle({ title, asHeading }: ISessionTitleProps) {
	return asHeading ? (
		<h1 className={CLASS_NAME}>{title}</h1>
	) : (
		<p className={CLASS_NAME}>{title}</p>
	);
}
