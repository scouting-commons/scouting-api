import { defineConfig } from "knip/config";

// knip runs with --no-gitignore so it reads the generated client, which is
// gitignored and is the only code that imports some dependencies (zod).
// Run it after generating, as pnpm check does.
export default defineConfig({
	ignoreIssues: {
		// Generated code exports more than the entry files use
		"packages/client-ts/src/generated/**": ["exports", "types", "duplicates"],
		"packages/mcp/src/tools/generated/**": ["exports", "types", "duplicates"],
	},
	workspaces: {
		"packages/client-ts": {
			// Leave out builds, which may be stale or missing
			project: ["**/*.ts", "!dist/**"],
		},
		"packages/docs": {
			// The code samples are the only code that imports the client
			entry: ["generated/**/*.ts"],
			project: ["**/*.{ts,tsx,css,mdx}", "!dist/**"],
		},
		"packages/mcp": {
			project: ["**/*.ts", "!dist/**"],
		},
	},
});
