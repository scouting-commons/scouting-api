// For every API under apis/, fails if its openapi.yaml isn't registered in
// redocly.yaml, which would leave it unlinted, or if its contract tests don't
// match its documented response statuses. A status's test is named for it, in a
// `describe` named for its operationId. An operation with `x-untested: <reason>`
// doesn't need tests.
import { execFileSync } from "node:child_process";
import { readFile } from "node:fs/promises";
import { resolve } from "node:path";

import { parse } from "yaml";

import {
	listApis,
	listOperations,
	specPath,
	testsPath,
	type Spec,
} from "./apis.ts";

// Loads the test files to list their tests, without running any
const tests: { name: string; file: string }[] = JSON.parse(
	execFileSync("vitest", ["list", "--no-static-parse", "--json"], {
		encoding: "utf8",
	}),
);

const config: { apis: Record<string, { root: string }> } = parse(
	await readFile("redocly.yaml", "utf8"),
);
const registered = new Set(Object.values(config.apis).map((api) => api.root));

async function findProblems(host: string) {
	const specFile = specPath(host);
	const testsFile = resolve(testsPath(host));
	const spec: Spec = parse(await readFile(specFile, "utf8"));
	const tested = new Set(
		tests
			.filter((test) => test.file === testsFile)
			.map((test) => test.name.split(" > ").slice(-2).join(" ")),
	);
	const documented = listOperations(spec).flatMap(
		({ operationId, responses, untested }) =>
			Object.keys(responses).map((status) => ({
				name: `${operationId} ${status}`,
				untested,
			})),
	);
	const documentedNames = new Set(documented.map(({ name }) => name));

	return [
		...(registered.has(specFile)
			? []
			: [`${specFile} is not an \`apis\` root in redocly.yaml`]),
		...documented
			.filter(({ name, untested }) => !untested && !tested.has(name))
			.map(({ name }) => `no test for ${name}`),
		...[...tested]
			.filter((name) => !documentedNames.has(name))
			.map((name) => `test for ${name}, which isn't in the spec`),
	];
}

for (const host of await listApis()) {
	const problems = await findProblems(host);
	if (problems.length) {
		process.exitCode = 1;
		console.error(`${host}:`);
		for (const problem of problems) console.error(`  - ${problem}`);
	} else {
		console.log(
			`${host}: every operation and response status has a contract test.`,
		);
	}
}
