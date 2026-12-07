import { useId } from "react";
import { Switch } from "@/components/ui/switch";

interface ISwitchRowProps {
	title: string;
	description: string;
	checked: boolean;
	onCheckedChange: (checked: boolean) => void;
}

export default function SwitchRow({
	title,
	description,
	checked,
	onCheckedChange,
}: ISwitchRowProps) {
	const id = useId();

	return (
		<div className="flex items-start justify-between gap-4 rounded-2xl border border-border p-4">
			<label htmlFor={id} className="min-w-0 cursor-pointer">
				<span className="block text-[0.95rem] font-semibold">{title}</span>
				<span className="mt-0.5 block text-[0.85rem] leading-snug text-muted-foreground">
					{description}
				</span>
			</label>
			<Switch
				id={id}
				checked={checked}
				onCheckedChange={onCheckedChange}
				className="mt-1"
			/>
		</div>
	);
}
