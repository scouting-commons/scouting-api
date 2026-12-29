// The page tree and what each page shows, by URL. Server only: it reads every
// spec.
import { source } from "@/lib/source";

type SourcePage = ReturnType<typeof source.getPages>[number];

function describePage(page: SourcePage) {
	const { title, description } = page.data;
	switch (page.type) {
		case "guide":
			return { type: page.type, title, description, path: page.path };
		case "overview":
			return {
				type: page.type,
				title,
				description: page.data.description,
				host: page.data.host,
				topics: page.data.topics,
				operationCount: page.data.operationCount,
			};
		case "operation":
			return {
				type: page.type,
				title,
				description,
				props: page.data.getOpenAPIPageProps(),
			};
	}
}

export async function buildSite() {
	return {
		pageTree: await source.serializePageTree(source.getPageTree()),
		pages: Object.fromEntries(
			source.getPages().map((page) => [page.url, describePage(page)]),
		),
	};
}

export type Site = Awaited<ReturnType<typeof buildSite>>;
