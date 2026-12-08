import { useTranslations } from "use-intl";
import VisualFrame from "@/components/custom/visuals/visual-frame";
import type { VisualId } from "@/content/types";
import GalleryLink from "@/features/visual-gallery/components/gallery-link";
import { GALLERY } from "@/features/visual-gallery/constants/gallery-variants";

interface IVisualGalleryProps {
	/** Shows only this visual, for quick checks and screenshots. */
	only?: VisualId;
	/** With `only`, shows just this variant, for screenshots. */
	variant?: number;
}

/** Internal QA page: every visual with every prop combination the lessons and questions use. */
export default function VisualGallery({ only, variant }: IVisualGalleryProps) {
	const t = useTranslations("visualGallery");
	const shown = only ? GALLERY.filter((visual) => visual.id === only) : GALLERY;

	return (
		<div className="mx-auto max-w-5xl px-4 pt-24 pb-16 sm:px-6">
			<p className="font-mono text-[0.72rem] tracking-[0.16em] text-ocean uppercase">
				{t("eyebrow")}
			</p>
			<h1 className="mt-1 font-serif text-3xl text-ink sm:text-4xl">
				{t("title")}
			</h1>
			<p className="mt-2 max-w-2xl text-[0.95rem] leading-relaxed text-ink/75">
				{t("description")}
			</p>

			<nav aria-label={t("title")} className="mt-8 flex flex-wrap gap-2">
				<GalleryLink to={undefined} active={!only} label={t("all")} />
				{GALLERY.map((visual) => (
					<GalleryLink
						key={visual.id}
						to={visual.id}
						active={only === visual.id}
						label={t(`titles.${visual.id}`)}
					/>
				))}
			</nav>

			<div className="mt-8 space-y-8">
				{shown.map((visual) => (
					<section
						key={visual.id}
						id={visual.id}
						aria-labelledby={`${visual.id}-title`}
					>
						<h2
							id={`${visual.id}-title`}
							className="font-serif text-2xl text-ink"
						>
							{t(`titles.${visual.id}`)}
						</h2>
						<p className="font-mono text-[0.75rem] text-ocean">{visual.id}</p>

						<div className="mt-4 space-y-4">
							{visual.variants
								.filter(
									(_, position) =>
										variant === undefined || position === variant,
								)
								.map((props) => {
									const label = JSON.stringify(props);

									return (
										<div key={label}>
											<p className="mb-2 overflow-x-auto font-mono text-[0.72rem] text-ink/60">
												{label}
											</p>
											<VisualFrame visual={visual.id} props={props} />
										</div>
									);
								})}
						</div>
					</section>
				))}
			</div>
		</div>
	);
}
