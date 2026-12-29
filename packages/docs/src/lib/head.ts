import {
	PREVIEW_HEIGHT,
	PREVIEW_WIDTH,
	previewImagePath,
} from "@/lib/preview-image";

export const SITE_NAME = "Scouting America APIs";
const SITE_URL = "https://scouting-api.scoutingcommons.org";

/** A page's title, description, and link preview */
export function pageMeta(page: {
	url: string;
	title: string;
	description: string | undefined;
}) {
	const { url, title, description } = page;
	return [
		{ title: title === SITE_NAME ? SITE_NAME : `${title} | ${SITE_NAME}` },
		{ name: "description", content: description },
		{ property: "og:type", content: "website" },
		{ property: "og:site_name", content: SITE_NAME },
		{ property: "og:url", content: new URL(url, SITE_URL).href },
		{ property: "og:title", content: title },
		{ property: "og:description", content: description },
		{
			property: "og:image",
			content: new URL(previewImagePath(url), SITE_URL).href,
		},
		{ property: "og:image:width", content: String(PREVIEW_WIDTH) },
		{ property: "og:image:height", content: String(PREVIEW_HEIGHT) },
		{ name: "twitter:card", content: "summary_large_image" },
	];
}
