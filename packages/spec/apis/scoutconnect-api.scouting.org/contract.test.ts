import { beforeAll, describe, expect, test } from "vitest";

import { findUnitGuid, first, signIn } from "../../testing/account.ts";
import { createRequest, type RequestOptions } from "../../testing/request.ts";

const request = createRequest("scoutconnect-api.scouting.org", {
	"User-Agent": "scouting-api",
});

// A unit the test account doesn't manage
const otherUnitGuid = "2cb46226-b47b-4ef1-ab3e-51806fe91dfd";

describe("listCouncils", () => {
	test("200", async () => {
		const response = await request("listCouncils", {
			query: { zipCode: "55345" },
		});
		expect(response).toMatchSpec(200);
	});

	test("400", async () => {
		const response = await request("listCouncils", {
			query: { zipCode: "abcde" },
		});
		expect(response).toMatchSpec(400);
	});
});

describe("getOrganization", () => {
	test("200", async () => {
		const response = await request("getOrganization", {
			path: { organizationId: otherUnitGuid },
		});
		expect(response).toMatchSpec(200);
	});

	test("404", async () => {
		const response = await request("getOrganization", {
			path: { organizationId: "2cb46226-b47b-4ef1-ab3e-51806fe91dfe" },
		});
		expect(response).toMatchSpec(404);
	});
});

describe("searchOrganizations", () => {
	test("200", async () => {
		const response = await request("searchOrganizations", {
			body: { zip: "55345", radius: 10 },
		});
		expect(response).toMatchSpec(200);
	});

	test("400", async () => {
		const response = await request("searchOrganizations", {
			body: { zip: "abcde" },
		});
		expect(response).toMatchSpec(400);
	});
});

describe("getZipCodeCoordinates", () => {
	test("200", async () => {
		const response = await request("getZipCodeCoordinates", {
			path: { zipCode: "55345" },
		});
		expect(response).toMatchSpec(200);
	});

	test("400", async () => {
		const response = await request("getZipCodeCoordinates", {
			path: { zipCode: "abcde" },
		});
		expect(response).toMatchSpec(400);
	});

	test("404", async () => {
		const response = await request("getZipCodeCoordinates", {
			path: { zipCode: "99999" },
		});
		expect(response).toMatchSpec(404);
	});
});

describe("listGrades", () => {
	test("200", async () => {
		const response = await request("listGrades");
		expect(response).toMatchSpec(200);
	});
});

describe("signed-in lookups", () => {
	let token: string;

	beforeAll(async () => {
		token = await signIn();
	});

	describe.each([
		"listApplicantQuestions",
		"listCountries",
		"listEthnicities",
		"listNameSuffixes",
		"listPhoneCountries",
		"listRegistrationStates",
		"listRelationshipTypes",
		"listRenewalOptOutReasons",
		"listStates",
	])("%s", (operationId) => {
		test("200", async () => {
			const response = await request(operationId, { token });
			expect(response).toMatchSpec(200);
		});

		test("401", async () => {
			const response = await request(operationId, { token: "not-a-token" });
			expect(response).toMatchSpec(401);
		});
	});

	describe("listRelationshipTypes", () => {
		test("400", async () => {
			const response = await request("listRelationshipTypes", {
				token,
				query: { gender: "NOPE" },
			});
			expect(response).toMatchSpec(400);
		});
	});
});

describe("unit manager", () => {
	let token: string;
	let unitGuid: string;

	beforeAll(async () => {
		token = await signIn();
		unitGuid = await findUnitGuid(token);
	});

	function inUnit(options: RequestOptions = {}): RequestOptions {
		return { token, ...options, path: { unitGuid, ...options.path } };
	}

	/** Adds the tests that every operation on a unit has in common */
	function testUnitAccess(
		operationId: string,
		getOptions: () => RequestOptions = () => ({}),
	) {
		test("200", async () => {
			const response = await request(operationId, inUnit(getOptions()));
			expect(response).toMatchSpec(200);
		});

		test("401", async () => {
			const response = await request(operationId, {
				...inUnit(getOptions()),
				token: "not-a-token",
			});
			expect(response).toMatchSpec(401);
		});

		test("403", async () => {
			const options = inUnit(getOptions());
			const response = await request(operationId, {
				...options,
				path: { ...options.path, unitGuid: otherUnitGuid },
			});
			expect(response).toMatchSpec(403);
		});
	}

	describe("listManagedUnits", () => {
		test("200", async () => {
			const response = await request("listManagedUnits", { token });
			expect(response).toMatchSpec(200);
		});

		test("401", async () => {
			const response = await request("listManagedUnits", {
				token: "not-a-token",
			});
			expect(response).toMatchSpec(401);
		});
	});

	describe("listManagedUnitTimezones", () => {
		test("200", async () => {
			const response = await request("listManagedUnitTimezones", { token });
			expect(response).toMatchSpec(200);
		});

		test("401", async () => {
			const response = await request("listManagedUnitTimezones", {
				token: "not-a-token",
			});
			expect(response).toMatchSpec(401);
		});
	});

	describe("listReassignReasons", () => {
		test("200", async () => {
			const response = await request("listReassignReasons", {
				token,
				query: { for: "LEAD" },
			});
			expect(response).toMatchSpec(200);
		});

		test("400", async () => {
			const response = await request("listReassignReasons", {
				token,
				query: { for: "NOPE" },
			});
			expect(response).toMatchSpec(400);
		});

		test("401", async () => {
			const response = await request("listReassignReasons", {
				token: "not-a-token",
				query: { for: "LEAD" },
			});
			expect(response).toMatchSpec(401);
		});
	});

	describe.each([
		"getManagedUnit",
		"getUnitApplicationsSummary",
		"getUnitCharterCertificate",
		"getUnitLeadsSummary",
		"getUnitPaymentSetup",
		"getUnitPin",
		"getUnitRenewalStatus",
		"getUnitSettings",
		"listUnitPaymentContactCandidates",
		"listUnitPinContactCandidates",
		"listUnitReports",
	])("%s", (operationId) => {
		testUnitAccess(operationId);
	});

	// The default range is too short to count on finding a record
	const lastYear = { query: { range: "LAST_12_MONTHS" } };
	const unknownRange = { query: { range: "NOPE" } };

	describe("applications", () => {
		let applicationId: number;

		beforeAll(async () => {
			const response = await request<{ rows: { applicationId: number }[] }>(
				"listUnitApplications",
				inUnit(lastYear),
			);
			expect(response).toMatchSpec(200);
			const application = first(
				response.body.rows,
				"application from the last 12 months",
			);
			applicationId = application.applicationId;
		});

		describe("listUnitApplications", () => {
			testUnitAccess("listUnitApplications", () => lastYear);

			test("400", async () => {
				const response = await request(
					"listUnitApplications",
					inUnit(unknownRange),
				);
				expect(response).toMatchSpec(400);
			});
		});

		describe("listUnitApplicationEmails", () => {
			testUnitAccess("listUnitApplicationEmails", () => ({
				body: { applicationIds: [applicationId] },
			}));

			test("400", async () => {
				const response = await request(
					"listUnitApplicationEmails",
					inUnit({ body: { applicationIds: [] } }),
				);
				expect(response).toMatchSpec(400);
			});
		});

		describe.each([
			"getUnitApplication",
			"getUnitApplicationInvoice",
			"getUnitApplicationInvoicePdf",
			"listUnitApplicationNotes",
		])("%s", (operationId) => {
			testUnitAccess(operationId, () => ({ path: { applicationId } }));

			test("400", async () => {
				const response = await request(
					operationId,
					inUnit({ path: { applicationId: "x" } }),
				);
				expect(response).toMatchSpec(400);
			});

			test("404", async () => {
				const response = await request(
					operationId,
					inUnit({ path: { applicationId: 1 } }),
				);
				expect(response).toMatchSpec(404);
			});
		});
	});

	describe("leads", () => {
		let leadId: number;

		beforeAll(async () => {
			const response = await request<{ rows: { leadId: number }[] }>(
				"listUnitLeads",
				inUnit(lastYear),
			);
			expect(response).toMatchSpec(200);
			leadId = first(response.body.rows, "lead from the last 12 months").leadId;
		});

		describe("listUnitLeads", () => {
			testUnitAccess("listUnitLeads", () => lastYear);

			test("400", async () => {
				const response = await request("listUnitLeads", inUnit(unknownRange));
				expect(response).toMatchSpec(400);
			});
		});

		describe("getUnitLead", () => {
			testUnitAccess("getUnitLead", () => ({ path: { leadId } }));

			test("400", async () => {
				const response = await request(
					"getUnitLead",
					inUnit({ path: { leadId: "x" } }),
				);
				expect(response).toMatchSpec(400);
			});

			test("404", async () => {
				const response = await request(
					"getUnitLead",
					inUnit({ path: { leadId: 1 } }),
				);
				expect(response).toMatchSpec(404);
			});
		});
	});
});
