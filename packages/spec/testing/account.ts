import { expect } from "vitest";
import { createRequest } from "./request.ts";

const request = createRequest("auth.scouting.org");

function requireEnv(name: string) {
	const value = process.env[name];
	if (!value) throw new Error(`Set ${name} to run the tests that sign in`);
	return value;
}

/** The auth API's `authenticate` options for the test account */
export function credentials() {
	return {
		headers: { Accept: "application/json; version=2" },
		path: { username: requireEnv("SCOUTING_USERNAME") },
		body: { password: requireEnv("SCOUTING_PASSWORD") },
	};
}

/** Signs in to the test account and returns its token */
export async function signIn() {
	const response = await request<{ token: string }>(
		"authenticate",
		credentials(),
	);
	expect(response).toMatchSpec(200);
	return response.body.token;
}
