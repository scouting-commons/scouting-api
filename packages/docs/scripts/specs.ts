// The specs with code samples added, which the client's generator writes.
import { readdir, readFile } from "node:fs/promises";

const SPECS_DIR = "../client-ts/src/generated";

// Only the parts of a spec the scripts read
type Operation = {
	operationId: string;
	"x-codeSamples": [{ source: string }];
};
type Spec = {
	paths: Record<string, Record<string, Operation>>;
};

export async function readSpec(host: string): Promise<Spec> {
	return JSON.parse(
		await readFile(`${SPECS_DIR}/${host}/openapi.json`, "utf8"),
	);
}

export async function listHosts(): Promise<string[]> {
	return (await readdir(SPECS_DIR)).toSorted();
}
