// Loads what the pages show. The browser reads it from JSON files built into the
// site, so the site can be hosted without a server.
import { notFound } from "@tanstack/react-router";
import { createIsomorphicFn } from "@tanstack/react-start";
import type { Document } from "fumadocs-openapi";

import { buildSite, type Site } from "@/lib/build-site";
import { getDocument } from "@/lib/specs";

async function fetchJson<T>(path: string): Promise<T> {
	const response = await fetch(`${import.meta.env.BASE_URL}${path}`);
	if (!response.ok) throw new Error(`${path} returned ${response.status}`);
	return response.json();
}

export const loadSite = createIsomorphicFn()
	.server(buildSite)
	.client(() => fetchJson<Site>("site.json"));

export const loadDocument = createIsomorphicFn()
	.server(async (host: string) => {
		const document = await getDocument(host);
		if (!document) throw notFound();
		return document;
	})
	.client((host: string) => fetchJson<Document>(`${host}/openapi.json`));
