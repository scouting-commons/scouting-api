// Every API's spec by host: the copies the client's generator writes, with its
// code samples added. Importing them puts them in the server bundle, which
// can't read files outside it.
import type { Document } from "fumadocs-openapi";
import { createOpenAPI } from "fumadocs-openapi/server";

const files = import.meta.glob<Document>(
	"../../../client-ts/src/generated/*/openapi.json",
	{ eager: true, import: "default" },
);

export const specs = new Map(
	Object.entries(files).map(([path, document]) => {
		const host = path.split("/").at(-2) ?? path;
		return [
			host,
			// Pages load the document separately, since it's large and shared
			createOpenAPI({ input: { [host]: document }, includeDocument: false }),
		];
	}),
);

export async function getDocument(host: string): Promise<Document | undefined> {
	const spec = await specs.get(host)?.getSchema(host);
	return spec?.bundled;
}
