import { createFileRoute, Outlet } from "@tanstack/react-router";
import { useFumadocsLoader } from "fumadocs-core/source/client";
import { DocsLayout } from "fumadocs-ui/layouts/docs";

import { layoutOptions } from "@/lib/layout";
import { loadSite } from "@/lib/site";

export const Route = createFileRoute("/_docs")({
	loader: async () => {
		const { pageTree } = await loadSite();
		return { pageTree };
	},
	// Every page shares the same tree
	staleTime: Infinity,
	component: Layout,
});

function Layout() {
	const { pageTree } = useFumadocsLoader(Route.useLoaderData());
	return (
		<DocsLayout {...layoutOptions} tree={pageTree}>
			<Outlet />
		</DocsLayout>
	);
}
