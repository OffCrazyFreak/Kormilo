import { createContext, type ReactNode, use } from "react";
import type { ICourse } from "@/content/course-types";

const CourseContext = createContext<ICourse | null>(null);

interface ICourseProviderProps {
	course: ICourse;
	children: ReactNode;
}

export function CourseProvider({ course, children }: ICourseProviderProps) {
	return <CourseContext value={course}>{children}</CourseContext>;
}

/** The course in the language of the page. Only components under the app screens can call it, because only they wait for the course to load. */
export default function useCourse(): ICourse {
	const course = use(CourseContext);

	if (!course) {
		throw new Error("useCourse needs a CourseProvider above it");
	}

	return course;
}
