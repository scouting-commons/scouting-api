import { existsSync } from "node:fs";

import { defineConfig } from "vitest/config";

// Holds SCOUTING_USERNAME and SCOUTING_PASSWORD, for the tests that sign in
const envFile = "../../.env";
if (existsSync(envFile)) process.loadEnvFile(envFile);

export default defineConfig({
	test: {
		include: ["apis/*/contract.test.ts"],
		setupFiles: ["testing/matchers.ts"],
		testTimeout: 30_000,
		hookTimeout: 30_000,
	},
});
