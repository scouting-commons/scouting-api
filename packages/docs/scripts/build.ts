// Builds the docs site into dist/: a page and a downloadable spec for every API,
// plus an index page linking to each.
import { execFile } from "node:child_process";
import { copyFile, mkdir, writeFile } from "node:fs/promises";
import { promisify } from "node:util";
import { listHosts, readSpec, specPath } from "./specs.ts";

const OUT_DIR = "dist";
const CLIENT_DOCS =
	"https://github.com/scouting-commons/scouting-api/tree/main/packages/client-ts#readme";

async function buildApi(host: string): Promise<string> {
	const { info } = await readSpec(host);
	await mkdir(`${OUT_DIR}/${host}`, { recursive: true });
	await Promise.all([
		copyFile(specPath(host), `${OUT_DIR}/${host}/openapi.json`),
		promisify(execFile)("redocly", [
			"build-docs",
			specPath(host),
			"-o",
			`${OUT_DIR}/${host}/index.html`,
		]),
	]);
	return `<li><a href="${host}/">${info.title}</a> (${host}, <a href="${host}/openapi.json">openapi.json</a>)</li>`;
}

const links = await Promise.all((await listHosts()).map(buildApi));

await writeFile(
	`${OUT_DIR}/index.html`,
	`<!doctype html>
<html lang="en">
<head><meta charset="utf-8"><title>Scouting America APIs</title></head>
<body>
<h1>Scouting America APIs</h1>
<p>Unofficial, community-maintained descriptions. Not affiliated with or endorsed by Scouting America.</p>
<ul>
${links.join("\n")}
</ul>
<p>The code samples use the <a href="${CLIENT_DOCS}">TypeScript client</a>. Its README covers installing it, signing in, and handling errors.</p>
</body>
</html>
`,
);
console.log(`Built docs into ${OUT_DIR}/`);
