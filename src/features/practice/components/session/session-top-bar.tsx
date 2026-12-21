import { Link } from "@tanstack/react-router";
import { Flag, X } from "lucide-react";
import { useTranslations } from "use-intl";
import TopBarIconButton from "@/components/custom/layout/header/top-bar-icon-button";
import {
	Tooltip,
	TooltipContent,
	TooltipTrigger,
} from "@/components/ui/tooltip";
import SessionTitle from "@/features/practice/components/session/session-title";
import isPlainClick from "@/lib/is-plain-click";
import { cn } from "@/lib/utils";

interface ISessionTopBarProps {
	title: string;
	closeTo: "/vjezba" | "/vjezba/usmeno";
	closeLabel: string;
	/** Replaces the close link with a button, so the caller can ask before leaving. */
	onClose?: () => void;
	/** Runs when the close link is followed; closing on purpose ends the session. */
	onLeave?: () => void;
	/** Null on the end screen, which has no position or bar. */
	position: { current: number; total: number } | null;
	/** Read out before the position, such as "Kartica 3 / 7". */
	itemLabel?: string;
	flag?: { flagged: boolean; onToggle: () => void };
}

const ICON_COLOR = "text-emphasis dark:text-foreground";

export default function SessionTopBar({
	title,
	closeTo,
	closeLabel,
	onClose,
	onLeave,
	position,
	itemLabel,
	flag,
}: ISessionTopBarProps) {
	const t = useTranslations("practice");

	return (
		<header className="sticky top-0 z-40 border-b border-border bg-background/92 pt-[env(safe-area-inset-top)] backdrop-blur-md">
			<div className="mx-auto flex h-14 max-w-4xl items-center gap-2 px-2 sm:px-4">
				{onClose ? (
					<TopBarIconButton
						type="button"
						onClick={onClose}
						aria-label={closeLabel}
						aria-haspopup="dialog"
					>
						<X className={cn("size-5", ICON_COLOR)} aria-hidden="true" />
					</TopBarIconButton>
				) : (
					<TopBarIconButton asChild>
						<Link
							to={closeTo}
							search={
								closeTo === "/vjezba/usmeno"
									? (previous) => previous
									: undefined
							}
							aria-label={closeLabel}
							onClick={(event) => {
								if (isPlainClick(event)) {
									onLeave?.();
								}
							}}
						>
							<X className={cn("size-5", ICON_COLOR)} aria-hidden="true" />
						</Link>
					</TopBarIconButton>
				)}

				<SessionTitle title={title} asHeading={position !== null} />

				{position && (
					<p className="shrink-0 font-mono text-[0.9rem] tabular-nums">
						<span className="sr-only">
							{itemLabel ?? t("set.questionItem")}{" "}
						</span>
						{position.current} / {position.total}
					</p>
				)}

				{flag && (
					<Tooltip>
						<TooltipTrigger asChild>
							<TopBarIconButton
								type="button"
								onClick={flag.onToggle}
								aria-pressed={flag.flagged}
								aria-label={t("set.flag")}
							>
								<Flag
									className={cn(
										"size-5",
										flag.flagged
											? "text-[#c27400] dark:text-[#ffb43c]"
											: ICON_COLOR,
									)}
									fill={flag.flagged ? "currentColor" : "none"}
									aria-hidden="true"
								/>
							</TopBarIconButton>
						</TooltipTrigger>
						<TooltipContent>
							{flag.flagged ? t("set.flagged") : t("set.flag")}
						</TooltipContent>
					</Tooltip>
				)}
			</div>

			{position && (
				<div
					role="progressbar"
					aria-label={t("set.progress")}
					aria-valuemin={0}
					aria-valuemax={position.total}
					aria-valuenow={position.current - 1}
					className="h-1 bg-tint dark:bg-accent"
				>
					<div
						className="h-full origin-left bg-[#00aef3] transition-transform motion-reduce:transition-none"
						style={{
							transform: `scaleX(${(position.current - 1) / position.total})`,
						}}
					/>
				</div>
			)}
		</header>
	);
}
