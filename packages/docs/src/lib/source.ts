// Every page of the site: the guides, plus an overview and a page per
// operation for each API.
import type { StructuredData } from "fumadocs-core/mdx-plugins/remark-structure";
import type { Item } from "fumadocs-core/page-tree";
import {
	loader,
	type MetaData,
	type PageData,
	type StaticSource,
	type VirtualFile,
} from "fumadocs-core/source";

import { guidesSource } from "@/lib/guides";
import { getDocument, specs } from "@/lib/specs";

type OverviewSource = {
	metaData: MetaData;
	pageData: PageData & {
		title: string;
		description: string;
		host: string;
		topics: string[];
		operationCount: number;
		// What search indexes
		structuredData: StructuredData;
	};
};

async function buildReference(host: string) {
	const spec = specs.get(host);
	const document = await getDocument(host);
	const { title, description } = document?.info ?? {};
	if (!spec || !title || !description) {
		throw new Error(`${host}'s spec needs a title and a description`);
	}

	const { files } = await spec.staticSource({
		per: "operation",
		groupBy: "tag",
		meta: true,
		baseDir: host,
	});
	const overview: VirtualFile<OverviewSource> = {
		type: "page",
		path: `${host}/index.mdx`,
		data: {
			title,
			host,
			description,
			topics: document?.tags?.map((tag) => tag.name ?? "") ?? [],
			operationCount: files.filter((file) => file.type === "page").length,
			structuredData: {
				headings: [],
				contents: [{ content: description, heading: undefined }],
			},
		},
	};
	return {
		overview,
		// Names the API's sidebar folder and puts its overview first
		files: files.map((file) =>
			file.type === "meta" && file.path === `${host}/meta.json`
				? {
						...file,
						data: { title, pages: ["index", ...(file.data.pages ?? [])] },
					}
				: file,
		),
	};
}

// The sidebar and the previous/next links show these labels as plain text, so
// they leave out the specs' Markdown descriptions
function labelReferencePage(page: Item, path?: string): Item {
	const [host, ...rest] = path?.split("/") ?? [];
	if (!host || !specs.has(host)) return page;
	return {
		...page,
		name: rest.join("/") === "index.mdx" ? "Overview" : page.name,
		description: undefined,
	};
}

const [anySpec] = specs.values();
const references = await Promise.all([...specs.keys()].map(buildReference));

const overviewSource: StaticSource<OverviewSource> = {
	files: references.map(({ overview }) => overview),
};

export const source = loader(
	{
		guide: guidesSource,
		overview: overviewSource,
		operation: { files: references.flatMap(({ files }) => files) },
	},
	{
		baseUrl: "/",
		// Shows each operation's method in the sidebar
		plugins: [anySpec?.loaderPlugin()],
		pageTree: { transformers: [{ file: labelReferencePage }] },
	},
);
