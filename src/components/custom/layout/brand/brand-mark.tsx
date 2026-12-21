import {
	ARROW_FACES,
	BRAND_MARK_VIEW_BOX,
	WHEEL_PATH,
} from "@/components/custom/layout/brand/brand-mark-shape";

interface IBrandMarkProps {
	className?: string;
}

export default function BrandMark({ className = "size-8" }: IBrandMarkProps) {
	return (
		<svg
			viewBox={BRAND_MARK_VIEW_BOX}
			aria-hidden="true"
			className={`shrink-0 text-[#05293b] dark:text-[#fffae8] ${className}`}
		>
			<path d={WHEEL_PATH} fill="currentColor" fillRule="evenodd" />

			{ARROW_FACES.map((face) => (
				<polygon key={face.points} points={face.points} fill={face.fill} />
			))}
		</svg>
	);
}
