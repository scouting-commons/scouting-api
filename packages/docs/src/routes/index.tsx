import { createFileRoute, notFound } from "@tanstack/react-router";
import Link from "fumadocs-core/link";
import { Callout } from "fumadocs-ui/components/callout";
import { Card, Cards } from "fumadocs-ui/components/card";
import { buttonVariants } from "fumadocs-ui/components/ui/button";
import { HomeLayout } from "fumadocs-ui/layouts/home";
import defaultMdxComponents from "fumadocs-ui/mdx";
import { Suspense, use } from "react";

import { guidesClient } from "@/lib/guides";
import { pageMeta } from "@/lib/head";
import { layoutOptions } from "@/lib/layout";
import { loadSite } from "@/lib/site";

const HOME_FILE = "index.mdx";

export const Route = createFileRoute("/")({
	loader: async () => {
		const { pages } = await loadSite();
		const home = pages["/"];
		if (!home) throw notFound();
		await guidesClient.getPage(HOME_FILE)?.preload();
		return {
			title: home.title,
			description: home.description,
			apis: Object.values(pages).filter((page) => page.type === "overview"),
		};
	},
	head: ({ loaderData }) => ({
		meta: loaderData ? pageMeta({ ...loaderData, url: "/" }) : [],
	}),
	component: Home,
});

function Home() {
	const { description, apis } = Route.useLoaderData();
	const operationCount = apis.reduce(
		(total, api) => total + api.operationCount,
		0,
	);
	return (
		<HomeLayout
			{...layoutOptions}
			links={[
				{ text: "TypeScript client", url: "/client" },
				{ text: "MCP server", url: "/mcp" },
				{ text: "API reference", url: "/api.scouting.org" },
			]}
		>
			<section className="relative isolate border-b">
				<div
					aria-hidden
					className="topo-lines absolute inset-0 -z-10 bg-fd-primary opacity-20"
				/>
				<div className="mx-auto grid w-full max-w-(--fd-layout-width) items-center gap-12 px-6 py-16 lg:grid-cols-2 lg:py-28">
					<div>
						<h1 className="text-4xl font-bold text-balance sm:text-5xl lg:text-6xl">
							Scouting America's APIs, documented
						</h1>
						<p className="mt-6 max-w-prose text-lg text-pretty text-fd-muted-foreground">
							{description}
						</p>
						<div className="mt-8 flex flex-wrap gap-3">
							<Link
								href="/client"
								className={buttonVariants({
									variant: "primary",
									className: "px-5 py-2.5",
								})}
							>
								Get started
							</Link>
							<Link
								href="/api.scouting.org"
								className={buttonVariants({
									variant: "outline",
									className: "bg-fd-background px-5 py-2.5",
								})}
							>
								Browse the endpoints
							</Link>
						</div>
						<p className="mt-8 text-sm text-fd-muted-foreground">
							{operationCount} endpoints across {apis.length} APIs, checked
							against the live APIs every week.
						</p>
					</div>
					<div className="min-w-0">
						<Suspense>
							<Examples />
						</Suspense>
					</div>
				</div>
			</section>

			<div className="mx-auto w-full max-w-(--fd-layout-width) space-y-16 px-6 py-16">
				<section>
					<h2 className="mb-6 text-2xl font-bold">Ways to use them</h2>
					<Cards className="grid-cols-1 md:grid-cols-3">
						<Card title="TypeScript client" href="/client">
							Call the APIs from JavaScript or TypeScript, with typed parameters
							and responses.
						</Card>
						<Card title="MCP server" href="/mcp">
							Let an AI assistant like Claude look things up in the APIs for
							you.
						</Card>
						<Card
							title="OpenAPI specs"
							href="https://github.com/scouting-commons/scouting-api/tree/main/packages/spec#readme"
						>
							Generate a client in another language, or import the APIs into a
							tool like Bruno.
						</Card>
					</Cards>
				</section>

				<section>
					<h2 className="mb-6 text-2xl font-bold">API reference</h2>
					<ul className="divide-y rounded-xl border bg-fd-card">
						{apis.map((api) => (
							<li key={api.host}>
								<Link
									href={`/${api.host}`}
									className="grid gap-x-8 gap-y-2 p-5 transition-colors hover:bg-fd-accent/80 md:grid-cols-[18rem_1fr_auto]"
								>
									<div>
										<h3 className="font-semibold">{api.title}</h3>
										<p className="font-mono text-xs text-fd-muted-foreground">
											{api.host}
										</p>
									</div>
									<p className="text-sm text-fd-muted-foreground">
										{api.topics.join(", ")}
									</p>
									<p className="text-sm font-medium text-fd-primary tabular-nums">
										{api.operationCount} endpoints
									</p>
								</Link>
							</li>
						))}
					</ul>
				</section>

				<Callout title="Unofficial">
					This project is not affiliated with or endorsed by Scouting America.
					Calling these APIs is subject to Scouting America's terms of service.
					Every endpoint is either public or unlocked by your own Scouting
					America credentials.
				</Callout>
			</div>
		</HomeLayout>
	);
}

// The code samples in content/index.mdx
function Examples() {
	const page = guidesClient.getPage(HOME_FILE);
	if (!page) throw new Error(`No guide at ${HOME_FILE}`);
	use(page.load());
	const Content = page.body;
	return <Content components={defaultMdxComponents} />;
}
