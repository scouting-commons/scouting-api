import type { ScoutingClient } from "scouting-api";
import type { z } from "zod";

type Result = { data?: unknown; error?: unknown; response?: Response };

type ToolInfo = {
	name: string;
	title?: string | undefined;
	description?: string | undefined;
	/** null when it's unknown whether the tool changes data */
	readOnly: boolean | null;
	/** Whether the API rejects calls without signing in */
	requiresAuth: boolean;
};

// What the server registers. Every tool has this one shape, so they can share
// a loop.
export type Tool = ToolInfo & {
	input?: z.ZodObject | undefined;
	output: z.ZodType;
	call: (scouting: ScoutingClient, args: unknown) => Promise<Result>;
};

// Wraps each generated tool, so its `call` is type-checked against its own
// input schema
export function defineTool<Input extends z.ZodObject>(
	tool: ToolInfo & {
		input?: Input;
		output: z.ZodType;
		call: (scouting: ScoutingClient, args: z.infer<Input>) => Promise<Result>;
	},
): Tool {
	return {
		...tool,
		// The MCP SDK validates args against `input` before calling the tool
		call: (scouting, args) => tool.call(scouting, args as z.infer<Input>),
	};
}
