import { Skeleton } from "@/components/ui/skeleton";

/** Shown until local progress is read, so the server render and the first client render match. */
export default function ExamSkeleton() {
	return (
		<div aria-busy="true" className="space-y-4">
			<span className="sr-only">Učitavam probni ispit</span>
			<Skeleton className="h-40 rounded-[1rem]" />
			<Skeleton className="h-28 rounded-[0.9rem]" />
			<Skeleton className="h-28 rounded-[0.9rem]" />
		</div>
	);
}
