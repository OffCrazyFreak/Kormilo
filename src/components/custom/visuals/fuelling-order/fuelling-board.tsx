import { Power, Users } from "lucide-react";
import { boardAfter } from "@/components/custom/visuals/fuelling-order/fuelling-steps";

interface IFuellingBoardProps {
	placed: number;
}

/** Two chips that show where the motor and the passengers are after the steps placed so far. */
export default function FuellingBoard({ placed }: IFuellingBoardProps) {
	const { motor, passengers } = boardAfter(placed);

	return (
		<ul
			className="flex list-none flex-wrap gap-2 p-0 text-[0.85rem]"
			aria-label="Stanje na brodici"
		>
			<li className="inline-flex min-h-9 items-center gap-1.5 rounded-full bg-tint px-3">
				<Power className="size-4 text-ocean" aria-hidden />
				<span>
					Motor: <strong>{motor}</strong>
				</span>
			</li>
			<li className="inline-flex min-h-9 items-center gap-1.5 rounded-full bg-tint px-3">
				<Users className="size-4 text-ocean" aria-hidden />
				<span>
					Putnici: <strong>{passengers}</strong>
				</span>
			</li>
		</ul>
	);
}
