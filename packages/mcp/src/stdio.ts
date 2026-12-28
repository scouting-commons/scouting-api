#!/usr/bin/env node

import { serveStdio } from "@modelcontextprotocol/server/stdio";
import { createScoutingClient } from "scouting-api";
import { z } from "zod";

import { createServer } from "./server.ts";

const env = z
	.object({
		// A my.scouting.org login. Without one, or when both are empty, the server
		// calls only public endpoints.
		SCOUTING_USERNAME: z.string().optional(),
		SCOUTING_PASSWORD: z.string().optional(),
		// Fails calls whose response doesn't match the spec
		SCOUTING_STRICT: z.stringbool().default(false),
	})
	.refine(
		(variables) =>
			!variables.SCOUTING_USERNAME === !variables.SCOUTING_PASSWORD,
		"Set both SCOUTING_USERNAME and SCOUTING_PASSWORD, or neither",
	)
	.parse(process.env);

const { SCOUTING_USERNAME: username, SCOUTING_PASSWORD: password } = env;
const auth = username && password ? { username, password } : "none";
const scouting = createScoutingClient({ auth, strict: env.SCOUTING_STRICT });

void serveStdio(() => createServer(scouting, auth !== "none"));
console.error("mcp server running on stdio");
