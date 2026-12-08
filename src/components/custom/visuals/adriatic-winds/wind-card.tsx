import { useState } from "react";
import {
	WINDS,
	type WindId,
} from "@/components/custom/visuals/adriatic-winds/winds";
import StatusBox from "@/components/custom/visuals/shared/status-box";

interface IWindCardProps {
	wind: WindId;
	showSigns: boolean;
}

export default function WindCard({ wind: id, showSigns }: IWindCardProps) {
	const wind = WINDS[id];
	const [signsOpen, setSignsOpen] = useState(showSigns);

	return (
		<StatusBox className="space-y-3 text-[0.9rem] leading-relaxed">
			<div>
				<p className="font-serif text-xl">
					{wind.name}{" "}
					<span className="font-mono text-[0.85rem] text-ocean">
						{wind.direction}
					</span>
				</p>
				<p className="text-ink/70">
					Puše {wind.directionName}
					{wind.alsoCalled ? `; zovu ga i ${wind.alsoCalled}` : ""}.
				</p>
			</div>
			<p>{wind.character}</p>
			{wind.signs && !signsOpen && (
				<button
					type="button"
					onClick={() => setSignsOpen(true)}
					className="text-[0.85rem] font-semibold text-ocean underline underline-offset-2 outline-none focus-visible:ring-[3px] focus-visible:ring-[#00aef3]/60"
				>
					Pokaži znakove da dolazi
				</button>
			)}
			{signsOpen && wind.signs && (
				<div>
					<p className="font-semibold">Znakovi da dolazi</p>
					<ul className="list-disc space-y-1 pl-5">
						{wind.signs.map((sign) => (
							<li key={sign}>{sign}</li>
						))}
					</ul>
				</div>
			)}
			{wind.advice && (
				<p className="rounded-xl bg-[#ffe89a]/60 p-2 font-medium dark:bg-amber-400/15 dark:text-amber-200">
					{wind.advice}
				</p>
			)}
		</StatusBox>
	);
}
