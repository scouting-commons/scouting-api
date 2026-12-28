import { McpServer } from "@modelcontextprotocol/server";
import type { ScoutingClient } from "scouting-api";

import pkg from "../package.json" with { type: "json" };
import { createInstructions } from "./instructions.ts";
import { registerTools } from "./tools/register.ts";

// The MCP server every entry shares. Each entry signs in its own way and
// passes in the client, and whether it signed in.
export function createServer(
	scouting: ScoutingClient,
	signedIn: boolean,
): McpServer {
	return registerTools(
		new McpServer(
			{
				name: pkg.name,
				title: "Scouting America (unofficial)",
				version: pkg.version,
				description: pkg.description,
				websiteUrl: "https://scouting-commons.github.io/scouting-api/mcp/",
			},
			{ instructions: createInstructions(signedIn) },
		),
		scouting,
		signedIn,
	);
}
