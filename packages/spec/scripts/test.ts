// Runs the contract tests for every API, or for the tests files given as
// arguments. Passes SCOUTING_USERNAME and SCOUTING_PASSWORD from the
// environment as workflow inputs, for the tests that need to sign in.
import { execFileSync } from "node:child_process";
import { mkdtemp, readFile, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { listApis, testsPath } from "./apis.ts";

// Only the parts of redocly's JSON report this script reads
type Step = {
	stepId: string;
	workflowId: string;
	response?: { statusCode?: number };
	checks?: { name: string; status: string }[];
};
type Report = {
	files: Record<string, { executedWorkflows: { executedSteps: Step[] }[] }>;
};

const files =
	process.argv.length > 2
		? process.argv.slice(2)
		: (await listApis()).map(testsPath);

const inputs = {
	username: process.env["SCOUTING_USERNAME"],
	password: process.env["SCOUTING_PASSWORD"],
};

const args = ["respect", ...files, "--input", JSON.stringify(inputs)];

function listFailures(report: Report) {
	return Object.entries(report.files).flatMap(([file, { executedWorkflows }]) =>
		executedWorkflows
			.flatMap((workflow) => workflow.executedSteps)
			.flatMap((step) =>
				(step.checks ?? [])
					.filter((check) => check.status === "error")
					.map(
						(check) =>
							`${file}: ${step.workflowId} / ${step.stepId}: ${check.name} (status ${step.response?.statusCode ?? "none"})`,
					),
			),
	);
}

// redocly quotes the response around a failure, which can hold members'
// personal data, and CI logs are public. Prints only which checks failed.
async function runWithoutResponses() {
	const folder = await mkdtemp(join(tmpdir(), "contract-tests-"));
	const reportFile = join(folder, "report.json");
	try {
		execFileSync("redocly", [...args, "--json-output", reportFile], {
			stdio: "ignore",
		});
		console.log("Every contract test passed.");
	} catch {
		console.error("Contract tests failed. Run them locally for details.");
		const report: Report = JSON.parse(await readFile(reportFile, "utf8"));
		for (const failure of listFailures(report)) console.error(`- ${failure}`);
		process.exitCode = 1;
	} finally {
		await rm(folder, { recursive: true });
	}
}

function runWithDetails() {
	try {
		execFileSync("redocly", args, { stdio: "inherit" });
	} catch {
		process.exitCode = 1;
	}
}

if (process.env["CI"]) await runWithoutResponses();
else runWithDetails();
