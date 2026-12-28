import { createFileRoute, notFound } from "@tanstack/react-router";
import { createMarkdownRenderer } from "fumadocs-core/content/md";
import type { Document } from "fumadocs-openapi";
import {
	DocsBody,
	DocsDescription,
	DocsPage,
	DocsTitle,
} from "fumadocs-ui/layouts/docs/page";
import defaultMdxComponents from "fumadocs-ui/mdx";
import { Suspense, use } from "react";

import { OpenAPIPage } from "@/components/openapi-page";
import { guidesClient } from "@/lib/guides";
import { SITE_NAME } from "@/lib/layout";
import { loadDocument, loadSite } from "@/lib/site";

const { Markdown } = createMarkdownRenderer();

// The specs this browser session has loaded, by host
const loadedDocuments = new Map<string, Document>();

export const Route = createFileRoute("/_docs/$")({
	loader: async ({ params }) => {
		const { pages } = await loadSite();
		const slugs = params._splat?.split("/").filter(Boolean) ?? [];
		const page = pages[`/${slugs.join("/")}`];
		if (!page) throw notFound();

		if (page.type === "guide") {
			await guidesClient.getPage(page.path)?.preload();
		}
		if (page.type === "operation") {
			const { document: host, payload } = page.props;
			payload.bundled = loadedDocuments.get(host) ?? (await loadDocument(host));
		}
		return page;
	},
	head: ({ loaderData }) => ({
		meta: loaderData
			? [
					{
						title:
							loaderData.title === SITE_NAME
								? SITE_NAME
								: `${loaderData.title} | ${SITE_NAME}`,
					},
					{ name: "description", content: loaderData.description },
				]
			: [],
	}),
	component: Page,
});

function Page() {
	const page = Route.useLoaderData();
	switch (page.type) {
		case "guide":
			return (
				<Suspense>
					<Guide {...page} />
				</Suspense>
			);
		case "overview":
			return <Overview {...page} />;
		case "operation": {
			const { document: host, payload } = page.props;
			// Also keeps the spec that came with the first page
			if (!import.meta.env.SSR && payload.bundled) {
				loadedDocuments.set(host, payload.bundled);
			}
			return (
				<DocsPage full>
					<DocsTitle>{page.title}</DocsTitle>
					<DocsBody>
						<OpenAPIPage {...page.props} />
					</DocsBody>
				</DocsPage>
			);
		}
	}
}

function Guide(props: {
	path: string;
	title: string;
	description: string | undefined;
}) {
	const guide = guidesClient.getPage(props.path);
	if (!guide) throw new Error(`No guide at ${props.path}`);
	const { toc } = use(guide.load());
	const Content = guide.body;
	return (
		<DocsPage toc={toc}>
			<DocsTitle>{props.title}</DocsTitle>
			<DocsDescription>{props.description}</DocsDescription>
			<DocsBody>
				<Content components={defaultMdxComponents} />
			</DocsBody>
		</DocsPage>
	);
}

function Overview(props: { host: string; title: string; description: string }) {
	return (
		<DocsPage>
			<DocsTitle>{props.title}</DocsTitle>
			<DocsBody>
				<p>
					<code>{`https://${props.host}`}</code>
				</p>
				<Markdown>{props.description}</Markdown>
				<p>
					<a href={`${import.meta.env.BASE_URL}${props.host}/openapi.json`}>
						Download the OpenAPI spec
					</a>
				</p>
			</DocsBody>
		</DocsPage>
	);
}
