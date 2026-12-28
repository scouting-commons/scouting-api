import { expect } from "vitest";

import { createRequest } from "./request.ts";

const requestAuth = createRequest("auth.scouting.org");
const requestScoutConnect = createRequest("scoutconnect-api.scouting.org", {
	"User-Agent": "scouting-api",
});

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

type Account = {
	token: string;
	personGuid: string;
	membership: { memberId: number };
};

/** Signs in to the test account and returns it */
export async function signInAccount() {
	const response = await requestAuth<Account>("authenticate", credentials());
	expect(response).toMatchSpec(200);
	return response.body;
}

/** Signs in to the test account and returns its token */
export async function signIn() {
	const { token } = await signInAccount();
	return token;
}

/** Returns the first row, or fails saying what the test account lacks */
export function first<Row>(rows: Row[], name: string): Row {
	const [row] = rows;
	if (row === undefined) throw new Error(`The test account has no ${name}`);
	return row;
}

/** Returns the GUID of a unit the test account manages */
export async function findUnitGuid(token: string) {
	const response = await requestScoutConnect<{
		units: { organizationGuid: string }[];
	}>("listManagedUnits", { token });
	expect(response).toMatchSpec(200);
	return first(response.body.units, "unit").organizationGuid;
}
