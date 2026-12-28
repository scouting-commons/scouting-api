// The specs the docs are built from: the copies the client's generator writes,
// with its code samples added.
import { readdir, readFile } from "node:fs/promises";

const SPECS_DIR = "../client-ts/src/generated";

// Only the parts of a spec the scripts read
type Operation = {
	operationId: string;
	"x-codeSamples": [{ source: string }];
};
type Spec = {
	info: { title: string };
	paths: Record<string, Record<string, Operation>>;
};

export function specPath(host: string): string {
	return `${SPECS_DIR}/${host}/openapi.json`;
}

export async function readSpec(host: string): Promise<Spec> {
	return JSON.parse(await readFile(specPath(host), "utf8"));
}

export async function listHosts(): Promise<string[]> {
	return (await readdir(SPECS_DIR)).sort();
}
