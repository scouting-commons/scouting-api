import { readFileSync } from "node:fs";

import { parse } from "yaml";

import { listOperations, specPath, type Spec } from "../scripts/apis.ts";

export type RequestOptions = {
	path?: Record<string, string | number>;
	/** An array is sent as a repeated parameter */
	query?: Record<string, string | number | (string | number)[]>;
	headers?: Record<string, string>;
	body?: unknown;
	/** Sent as a bearer token */
	token?: string;
};

export type ApiResponse<Body = unknown> = {
	spec: Spec;
	operation: ReturnType<typeof listOperations>[number];
	status: number;
	contentType: string;
	/** Parsed if it's JSON, otherwise text */
	body: Body;
};

/** Responses can hold members' personal data, and CI logs are public */
export function showLocally(value: unknown) {
	return process.env["CI"] ? "" : `: ${JSON.stringify(value).slice(0, 500)}`;
}

// The built-in error quotes the text
function parseJson(text: string, status: number) {
	try {
		return JSON.parse(text);
	} catch {
		throw new Error(
			`The ${status} response isn't valid JSON${showLocally(text)}`,
		);
	}
}

function toUrl(server: string, path: string, options: RequestOptions) {
	const filledPath = path.replace(/\{(\w+)\}/g, (_, name: string) => {
		const value = options.path?.[name];
		if (value === undefined) throw new Error(`${path} needs ${name}`);
		return encodeURIComponent(value);
	});
	const url = new URL(server + filledPath);
	for (const [name, value] of Object.entries(options.query ?? {})) {
		for (const item of [value].flat()) {
			url.searchParams.append(name, String(item));
		}
	}
	return url;
}

/**
 * Returns a function that calls an API's operations by `operationId`.
 * `headers` go on every request.
 */
export function createRequest(
	host: string,
	headers: Record<string, string> = {},
) {
	const spec: Spec = parse(readFileSync(specPath(host), "utf8"));
	const operations = new Map(
		listOperations(spec).map((operation) => [operation.operationId, operation]),
	);

	return async function request<Body = unknown>(
		operationId: string,
		options: RequestOptions = {},
	): Promise<ApiResponse<Body>> {
		const operation = operations.get(operationId);
		if (!operation) throw new Error(`${operationId} isn't in ${host}'s spec`);

		const { body, token } = options;
		const response = await fetch(
			toUrl(spec.servers[0].url, operation.path, options),
			{
				method: operation.method,
				headers: {
					...headers,
					...(body !== undefined && { "Content-Type": "application/json" }),
					...(token !== undefined && { Authorization: `Bearer ${token}` }),
					...options.headers,
				},
				...(body !== undefined && { body: JSON.stringify(body) }),
			},
		);
		const contentType =
			response.headers.get("Content-Type")?.split(";")[0] ?? "none";
		const text = await response.text();
		return {
			spec,
			operation,
			status: response.status,
			contentType,
			body: contentType.endsWith("json")
				? parseJson(text, response.status)
				: text,
		};
	};
}
