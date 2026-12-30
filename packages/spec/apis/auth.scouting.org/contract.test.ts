import { describe, expect, test } from "vitest";

import { credentials, signIn } from "../../testing/account.ts";
import { createRequest } from "../../testing/request.ts";

const request = createRequest("auth.scouting.org");

// The API sometimes never answers a rejected sign-in or token when the request
// comes from GitHub Actions
const retryHangs = { timeout: 10_000, retry: { count: 2, delay: 1000 } };

describe("authenticate", () => {
	test("200", async () => {
		const response = await request("authenticate", credentials());
		expect(response).toMatchSpec(200);
	});

	test("400", async () => {
		const response = await request("authenticate", {
			...credentials(),
			body: { password: "short" },
		});
		expect(response).toMatchSpec(400);
	});

	// An unknown username, so failed sign-ins never count against a real account
	test("403", retryHangs, async () => {
		const response = await request("authenticate", {
			headers: { Accept: "application/json; version=2" },
			path: { username: "nosuchuser_zz9" },
			body: { password: "wrongpassword" },
		});
		expect(response).toMatchSpec(403);
	});
});

describe("refreshToken", () => {
	const headers = { Accept: "application/json; version=1" };

	test("200", async () => {
		const token = await signIn();
		const response = await request("refreshToken", { headers, token });
		expect(response).toMatchSpec(200);
	});

	test("401", retryHangs, async () => {
		const token = "not-a-token";
		const response = await request("refreshToken", { headers, token });
		expect(response).toMatchSpec(401);
	});
});

describe("getSessionStatus", () => {
	const headers = { Accept: "application/json; version=1" };
	const path = { guid: "72254a8e-1440-11e9-ab14-d663bd873d93" };

	test("200", async () => {
		const token = await signIn();
		const response = await request("getSessionStatus", {
			headers,
			token,
			path,
		});
		expect(response).toMatchSpec(200);
	});

	test("400", async () => {
		const token = await signIn();
		const response = await request("getSessionStatus", {
			headers,
			token,
			path: { guid: "notaguid" },
		});
		expect(response).toMatchSpec(400);
	});

	test("401", retryHangs, async () => {
		const response = await request("getSessionStatus", {
			headers,
			token: "not-a-token",
			path,
		});
		expect(response).toMatchSpec(401);
	});
});
