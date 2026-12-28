import { createFileRoute } from "@tanstack/react-router";

import { getDocument } from "@/lib/specs";

export const Route = createFileRoute("/$host/openapi.json")({
	server: {
		handlers: {
			GET: async ({ params }) => {
				const document = await getDocument(params.host);
				return document
					? Response.json(document)
					: new Response(null, { status: 404 });
			},
		},
	},
});
