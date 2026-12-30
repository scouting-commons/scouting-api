import type { McpServer } from "@modelcontextprotocol/server";
import type { ScoutingClient } from "scouting-api";

import { operations as apiOperations } from "./generated/api.scouting.org/index.ts";
import { operations as myScoutingOperations } from "./generated/my.scouting.org/index.ts";
import { operations as scoutConnectOperations } from "./generated/scoutconnect-api.scouting.org/index.ts";
import { registerResponseSchemaTool } from "./response-schema.ts";

const operations = [
	...apiOperations,
	...myScoutingOperations,
	...scoutConnectOperations,
];

// JSON.stringify turns an Error into {}, so its message and causes are read
// out instead
function errorText(error: unknown): string {
	if (!(error instanceof Error)) return JSON.stringify(error);
	// Its own message is empty when a connection fails
	if (error instanceof AggregateError) {
		return error.errors.map(errorText).join(", ");
	}
	return error.cause === undefined
		? error.message
		: `${error.message}: ${errorText(error.cause)}`;
}

// Without a sign-in, leaves out the tools that need one
export function registerTools(
	server: McpServer,
	scouting: ScoutingClient,
	signedIn: boolean,
) {
	const tools = operations.filter(
		(operation) => signedIn || !operation.requiresAuth,
	);
	registerResponseSchemaTool(server, tools);
	for (const operation of tools) {
		server.registerTool(
			operation.name,
			{
				title: operation.title,
				description: operation.description,
				inputSchema: operation.input,
				annotations: {
					readOnlyHint: operation.readOnly ?? undefined,
				},
			},
			async (args) => {
				const { data, error, response } = await operation.call(scouting, args);
				// The client only checks responses in strict mode
				if (
					response?.ok &&
					error instanceof Error &&
					error.name === "ZodError"
				) {
					throw new Error(
						`Strict mode withheld this response because it doesn't match the API's spec. Tell the user which fields differ, so the spec can be fixed: ${error.message}`,
					);
				}
				// The SDK turns a thrown error into an isError result. An error from the
				// API is plain JSON, and any other failure is an Error.
				if (error) {
					throw new Error(
						errorText(
							error instanceof Error
								? error
								: { status: response?.status, error },
						),
					);
				}

				return { content: [{ type: "text", text: JSON.stringify(data) }] };
			},
		);
	}

	return server;
}
