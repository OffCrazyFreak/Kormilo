import { absoluteUrl, SHARE_IMAGE, SITE_NAME } from "@/lib/seo/site";

interface IPageHeadInput {
	path: string;
	title: string;
	description: string;
	noindex?: boolean;
}

export default function pageHead({
	path,
	title,
	description,
	noindex = false,
}: IPageHeadInput) {
	const url = absoluteUrl(path);
	const image = absoluteUrl(SHARE_IMAGE.path);

	return {
		meta: [
			{ title: `${title} | ${SITE_NAME}` },
			{ name: "description", content: description },

			{ property: "og:type", content: "website" },
			{ property: "og:site_name", content: SITE_NAME },
			{ property: "og:locale", content: "hr_HR" },
			{ property: "og:title", content: title },
			{ property: "og:description", content: description },
			{ property: "og:url", content: url },
			{ property: "og:image", content: image },
			{ property: "og:image:width", content: String(SHARE_IMAGE.width) },
			{ property: "og:image:height", content: String(SHARE_IMAGE.height) },
			{ property: "og:image:alt", content: SHARE_IMAGE.alt },

			{ name: "twitter:card", content: "summary_large_image" },
			{ name: "twitter:title", content: title },
			{ name: "twitter:description", content: description },
			{ name: "twitter:image", content: image },

			...(noindex ? [{ name: "robots", content: "noindex" }] : []),
		],
		links: [{ rel: "canonical", href: url }],
	};
}
