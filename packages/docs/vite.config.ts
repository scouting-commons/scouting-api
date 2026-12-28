import { execFile } from "node:child_process";
import { resolve } from "node:path";
import { promisify } from "node:util";

import tailwindcss from "@tailwindcss/vite";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import react from "@vitejs/plugin-react";
import { fumadocsMdx } from "fumadocs-mdx/vite";
import { defineConfig, type Plugin } from "vite";

const SPECS_DIR = resolve(import.meta.dirname, "../spec/apis");

// Regenerates the specs the site reads when an openapi.yaml changes
function watchSpecs(): Plugin {
	return {
		name: "watch-specs",
		configureServer(server) {
			server.watcher.add(SPECS_DIR);
			// oxlint-disable-next-line typescript/no-misused-promises -- it handles its own errors
			server.watcher.on("change", async (file) => {
				if (!file.startsWith(SPECS_DIR) || !file.endsWith(".yaml")) return;
				try {
					await promisify(execFile)("pnpm", ["build:specs"]);
					// Vite misses the files being deleted and written again
					await server.restart();
				} catch (error) {
					server.config.logger.error(String(error));
				}
			});
		},
	};
}

export default defineConfig({
	// Where GitHub Pages serves the site
	base: "/scouting-api/",
	server: { port: 8080 },
	resolve: { tsconfigPaths: true },
	plugins: [
		watchSpecs(),
		fumadocsMdx(),
		tailwindcss(),
		tanstackStart({
			prerender: {
				enabled: true,
				// Pages render on one thread, so many at once block it until requests time out
				concurrency: 4,
			},
			// Every other page is found by following links
			pages: [{ path: "/" }, { path: "/site.json" }, { path: "/api/search" }],
			// GitHub Pages serves 404.html for unknown paths
			spa: {
				enabled: true,
				maskPath: "/404",
				prerender: { outputPath: "/404" },
			},
		}),
		react(),
	],
});
