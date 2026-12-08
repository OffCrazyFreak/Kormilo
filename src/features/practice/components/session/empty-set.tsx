import { Link } from "@tanstack/react-router";
import { Inbox } from "lucide-react";
import { useTranslations } from "use-intl";
import PageShell from "@/components/custom/layout/page-shell";
import { Button } from "@/components/ui/button";
import SessionTopBar from "@/features/practice/components/session/session-top-bar";

interface IEmptySetProps {
	title: string;
	message: string;
	/** Where the close button and the second button lead. */
	back?: { to: "/vjezba" | "/vjezba/usmeno"; label: string };
}

export default function EmptySet({
	title,
	message,
	back: customBack,
}: IEmptySetProps) {
	const t = useTranslations("practice");
	const back = customBack ?? {
		to: "/vjezba" as const,
		label: t("backToPractice"),
	};

	return (
		<>
			<SessionTopBar
				title={title}
				closeTo={back.to}
				closeLabel={back.label}
				position={null}
			/>

			<PageShell width="narrow">
				<span className="grid size-14 place-items-center rounded-2xl bg-tint text-ocean dark:bg-accent dark:text-[#4cc2ff]">
					<Inbox className="size-7" aria-hidden="true" />
				</span>

				<h1 className="mt-4 font-serif text-2xl leading-tight">
					{t("set.emptyTitle")}
				</h1>
				<p className="mt-3 text-[1rem] leading-relaxed text-muted-foreground">
					{message}
				</p>

				<div className="mt-8 flex flex-col gap-2 self-stretch sm:flex-row sm:self-auto">
					<Button asChild className="h-12 rounded-full px-6 font-semibold">
						<Link
							to="/vjezba/serija"
							search={{ mode: "mjesovito", length: 10 }}
						>
							{t("quickSet")}
						</Link>
					</Button>
					<Button
						asChild
						variant="outline"
						className="h-12 rounded-full px-6 font-semibold"
					>
						<Link
							to={back.to}
							search={
								back.to === "/vjezba/usmeno"
									? (previous) => previous
									: undefined
							}
						>
							{back.label}
						</Link>
					</Button>
				</div>
			</PageShell>
		</>
	);
}
