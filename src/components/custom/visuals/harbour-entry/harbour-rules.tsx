/** The two-step check at a harbour mouth; the size rule comes first, so the outgoing boat does not always win. */
export default function HarbourRules() {
	return (
		<div className="rounded-2xl border border-ink/12 p-3 text-[0.88rem] leading-relaxed">
			<p className="font-serif text-base">Provjeri redom</p>
			<ol className="mt-1 list-decimal space-y-1 pl-5">
				<li>
					Ti si do 20 m, a u igri je veće plovilo? Sklanjaš se, čak i kad
					izlaziš (čl. 46. st. 1).
				</li>
				<li>
					Inače plovilo koje ulazi ne smije ometati ono koje izlazi (čl. 46. st.
					2).
				</li>
			</ol>
			<p className="mt-3 text-[0.8rem] text-ink/70">
				Oba pravila su iz Pravilnika o sigurnosti pomorske plovidbe, ne iz
				COLREG-a.
			</p>
		</div>
	);
}
