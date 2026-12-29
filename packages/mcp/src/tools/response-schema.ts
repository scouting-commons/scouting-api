import type { McpServer } from "@modelcontextprotocol/server";
import { z } from "zod";

import type { Tool } from "./define.ts";

// Serves the response schemas on request. As each tool's `outputSchema` they
// would swell the tool list, and the SDK would reject any response that
// differs from the spec.
export function registerResponseSchemaTool(server: McpServer, tools: Tool[]) {
	const outputs = new Map(tools.map((tool) => [tool.name, tool.output]));

	server.registerTool(
		"getResponseSchema",
		{
			title: "Get a tool's response schema",
			description:
				"Returns the JSON Schema of what another tool returns: its fields, their types, and what they mean. It makes no API request.",
			inputSchema: z.object({
				tool: z
					.string()
					.describe("Name of the tool, such as `api_listMeritBadgesV2`"),
			}),
			annotations: { readOnlyHint: true },
		},
		({ tool }) => {
			const output = outputs.get(tool);
			if (!output) throw new Error(`There is no API tool named ${tool}`);
			// Writes a schema used more than once only once, to keep the result small
			const schema = z.toJSONSchema(output, { reused: "ref" });
			return { content: [{ type: "text", text: JSON.stringify(schema) }] };
		},
	);
}
