import { cn } from "@/lib/utils";

interface ISettingsAnchorsProps {
	label: string;
	items: readonly { id: string; label: string }[];
	activeId: string;
}

/** Desktop only: plain text links to the sections, with a rule on the left that marks the current one. */
export default function SettingsAnchors({
	label,
	items,
	activeId,
}: ISettingsAnchorsProps) {
	return (
		<nav
			aria-label={label}
			className="sticky top-10 hidden self-start border-l border-border lg:block"
		>
			{items.map((item) => {
				const active = item.id === activeId;

				return (
					<a
						key={item.id}
						href={`#${item.id}`}
						aria-current={active ? "location" : undefined}
						className={cn(
							"-ml-px block min-h-11 border-l-2 py-2.5 pl-4 text-[0.95rem] text-muted-foreground hover:text-foreground focus-visible:ring-[3px] focus-visible:ring-ring/60 focus-visible:outline-hidden",
							active
								? "border-primary font-semibold text-foreground"
								: "border-transparent",
						)}
					>
						{item.label}
					</a>
				);
			})}
		</nav>
	);
}
