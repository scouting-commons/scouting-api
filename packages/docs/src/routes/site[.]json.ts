import { createFileRoute } from "@tanstack/react-router";

import { buildSite } from "@/lib/build-site";

export const Route = createFileRoute("/site.json")({
	server: { handlers: { GET: async () => Response.json(await buildSite()) } },
});
