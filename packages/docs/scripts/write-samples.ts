// Writes each code sample to its own file under generated/, so tsc checks it
// against the client.
import { mkdir, rm, writeFile } from "node:fs/promises";

import { listHosts, readSpec } from "./specs.ts";

const SAMPLES_DIR = "generated";

await rm(SAMPLES_DIR, { recursive: true, force: true });

for (const host of await listHosts()) {
	const { paths } = await readSpec(host);
	const operations = Object.values(paths).flatMap((pathItem) =>
		Object.values(pathItem).filter((operation) => "operationId" in operation),
	);
	await mkdir(`${SAMPLES_DIR}/${host}`, { recursive: true });
	await Promise.all(
		operations.map(({ operationId, "x-codeSamples": [sample] }) =>
			writeFile(
				`${SAMPLES_DIR}/${host}/${operationId}.ts`,
				// Exporting the results keeps tsc from reporting them as unused
				`${sample.source}\nexport { data, error };\n`,
			),
		),
	);
}
