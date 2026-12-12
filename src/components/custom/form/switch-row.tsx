import { useId } from "react";
import { Switch } from "@/components/ui/switch";
import { cn } from "@/lib/utils";

interface ISwitchRowProps {
	title: string;
	description: string;
	checked: boolean;
	onCheckedChange: (checked: boolean) => void;
	disabled?: boolean;
	className?: string;
}

export default function SwitchRow({
	title,
	description,
	checked,
	onCheckedChange,
	disabled,
	className,
}: ISwitchRowProps) {
	const id = useId();

	return (
		<div className={cn("flex items-start justify-between gap-4", className)}>
			<label htmlFor={id} className="min-w-0 cursor-pointer">
				<span className="block text-[0.95rem] font-semibold">{title}</span>
				<span className="mt-1 block text-[0.85rem] leading-snug text-muted-foreground">
					{description}
				</span>
			</label>
			<Switch
				id={id}
				checked={checked}
				onCheckedChange={onCheckedChange}
				disabled={disabled}
				className="mt-1"
			/>
		</div>
	);
}
