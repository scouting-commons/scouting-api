import addFormats from "ajv-formats";
import { Ajv2020, type ErrorObject } from "ajv/dist/2020.js";
import { expect } from "vitest";

import { showLocally, type ApiResponse } from "./request.ts";

declare module "vitest" {
	interface Matchers<R, T> {
		/**
		 * Checks that a response has this status, and the content type and body
		 * its spec documents for it
		 */
		toMatchSpec: (status: number) => R;
	}
}

const ajv = new Ajv2020({
	strict: true,
	allowUnionTypes: true,
	allErrors: true,
	// Attaches the failing value to each error
	verbose: true,
});
addFormats.default(ajv);
// Holds the schemas that `$ref`s point to
ajv.addVocabulary(["components"]);

function describeError({ instancePath, message, params }: ErrorObject) {
	const field = instancePath.replace(/\/\d+(?=\/|$)/g, "/*") || "/";
	const extra = params["additionalProperty"];
	return `${field} ${message}${extra === undefined ? "" : ` (${extra})`}`;
}

function findProblems(response: ApiResponse, status: number) {
	const { spec, operation, contentType, body } = response;
	const documented = operation.responses[status];
	if (!documented) {
		return [`The spec has no ${status} for ${operation.operationId}`];
	}
	if (response.status !== status) {
		return [`Expected ${status}, got ${response.status}${showLocally(body)}`];
	}
	const content = documented.content?.[contentType];
	if (!content) {
		return [`The spec has no ${contentType} content for this ${status}`];
	}
	const validate = ajv.compile({
		components: spec.components,
		...content.schema,
	});
	validate(body);
	return Object.entries(
		Object.groupBy(validate.errors ?? [], describeError),
	).map(([problem, errors]) => `${problem}${showLocally(errors?.[0]?.data)}`);
}

expect.extend({
	toMatchSpec(response: ApiResponse, status: number) {
		const problems = findProblems(response, status);
		return {
			pass: problems.length === 0,
			message: () =>
				`${response.operation.operationId} doesn't match its spec:\n${problems.join("\n")}`,
		};
	},
});
