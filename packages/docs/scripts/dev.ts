// Serves the built docs and rebuilds them whenever a spec changes. Open pages
// reload themselves after each rebuild.
import { execFile } from "node:child_process";
import { readFile, watch } from "node:fs/promises";
import { createServer, type ServerResponse } from "node:http";
import { promisify } from "node:util";

const PORT = Number(process.env["PORT"] ?? 8080);
const RELOAD_SCRIPT = `<script>new EventSource("/__reload").onmessage = () => location.reload();</script>`;

const clients = new Set<ServerResponse>();

async function build(): Promise<boolean> {
	try {
		await promisify(execFile)("pnpm", ["build"]);
		console.log("Rebuilt the docs");
		return true;
	} catch (error) {
		console.error(error);
		return false;
	}
}

const server = createServer(async (req, res) => {
	if (req.url === "/__reload") {
		res.writeHead(200, {
			"Content-Type": "text/event-stream",
			"Cache-Control": "no-cache",
		});
		clients.add(res);
		req.on("close", () => clients.delete(res));
		return;
	}
	// "/", "/<host>/", and "/<host>/openapi.json"
	const match = req.url?.match(
		/^\/((?:[a-z][a-z.-]*\/)?)(index\.html|openapi\.json)?$/,
	);
	if (!match) {
		res.writeHead(404).end();
		return;
	}
	const [, folder, file = "index.html"] = match;
	const path = `dist/${folder}${file}`;
	try {
		const content = await readFile(path, "utf8");
		if (file === "openapi.json") {
			res.writeHead(200, { "Content-Type": "application/json" }).end(content);
			return;
		}
		res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
		res.end(content.replace("</body>", `${RELOAD_SCRIPT}</body>`));
	} catch {
		res.writeHead(404).end(`Could not read ${path}`);
	}
});

await build();
server.listen(PORT, () => console.log(`Docs at http://localhost:${PORT}`));

// Editors often emit several events per save, so debounce rebuilds.
let timer: NodeJS.Timeout | undefined;
for await (const _ of watch("../spec/apis", { recursive: true })) {
	clearTimeout(timer);
	timer = setTimeout(async () => {
		if (await build())
			for (const client of clients) client.write("data: reload\n\n");
	}, 100);
}
