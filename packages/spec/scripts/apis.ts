// Each API lives in its own folder under apis/, named by its host, with an
// openapi.yaml and contract tests in contract.test.ts.
import { readdir } from "node:fs/promises";

const APIS_DIR = "apis";

export function specPath(host: string) {
	return `${APIS_DIR}/${host}/openapi.yaml`;
}

export function testsPath(host: string) {
	return `${APIS_DIR}/${host}/contract.test.ts`;
}

const METHODS = [
	"get",
	"put",
	"post",
	"delete",
	"options",
	"head",
	"patch",
	"trace",
] as const;

// Only the parts of an openapi.yaml the scripts and tests read
type Response = { content?: Record<string, { schema: object }> };
type SpecOperation = {
	operationId: string;
	responses: Record<string, Response | { $ref: string }>;
	"x-untested"?: string;
};
export type Spec = {
	servers: [{ url: string }];
	paths: Record<
		string,
		Partial<Record<(typeof METHODS)[number], SpecOperation>>
	>;
	components: { responses?: Record<string, Response> };
};

function resolveResponse(
	spec: Spec,
	response: Response | { $ref: string },
): Response {
	if (!("$ref" in response)) return response;
	const name = response.$ref.replace("#/components/responses/", "");
	const shared = spec.components.responses?.[name];
	if (!shared) throw new Error(`Nothing at ${response.$ref}`);
	return shared;
}

export function listOperations(spec: Spec) {
	return Object.entries(spec.paths).flatMap(([path, item]) =>
		METHODS.flatMap((method) => {
			const operation = item[method];
			if (!operation) return [];
			return {
				operationId: operation.operationId,
				method: method.toUpperCase(),
				path,
				responses: Object.fromEntries(
					Object.entries(operation.responses).map(([status, response]) => [
						status,
						resolveResponse(spec, response),
					]),
				),
				untested: operation["x-untested"] !== undefined,
			};
		}),
	);
}

export async function listApis(): Promise<string[]> {
	const entries = await readdir(APIS_DIR, { withFileTypes: true });
	return entries
		.filter((entry) => entry.isDirectory())
		.map((entry) => entry.name)
		.toSorted();
}
