import { describe, expect, test } from "vitest";

import { createRequest } from "../../testing/request.ts";

const request = createRequest("my.scouting.org");

describe("listPrograms", () => {
	test("200", async () => {
		const response = await request("listPrograms");
		expect(response).toMatchSpec(200);
	});

	test("400", async () => {
		const response = await request("listPrograms", { query: { id: 30 } });
		expect(response).toMatchSpec(400);
	});
});
