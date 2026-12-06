export default function HomeSkeleton() {
	return (
		<div aria-busy="true" className="space-y-4">
			<span className="sr-only">Učitavam tvoj napredak</span>
			<div className="h-9 w-56 skeleton rounded-xl bg-muted" />
			<div className="h-48 skeleton rounded-[1rem] bg-muted" />
			<div className="h-32 skeleton rounded-[0.9rem] bg-muted" />
		</div>
	);
}
