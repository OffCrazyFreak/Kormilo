import { Skeleton } from "@/components/ui/skeleton";

export default function ProgressSkeleton() {
	return (
		<div aria-busy="true" className="mt-5 space-y-4">
			<span className="sr-only">Učitavam tvoj napredak</span>
			<Skeleton className="h-72 rounded-[1rem]" />
			<Skeleton className="h-40 rounded-[0.9rem]" />
		</div>
	);
}
