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

describe("getOrganizationIdByLegacyUnitId", () => {
	test("200", async () => {
		const response = await request("getOrganizationIdByLegacyUnitId", {
			path: { legacyUnitId: 278147 },
			query: { zipCode: "55345" },
		});
		expect(response).toMatchSpec(200);
	});

	test("400", async () => {
		const response = await request("getOrganizationIdByLegacyUnitId", {
			path: { legacyUnitId: "abc" },
			query: { zipCode: "55345" },
		});
		expect(response).toMatchSpec(400);
	});

	test("404", async () => {
		const response = await request("getOrganizationIdByLegacyUnitId", {
			path: { legacyUnitId: 999999999 },
			query: { zipCode: "55345" },
		});
		expect(response).toMatchSpec(404);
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

describe("signed in", () => {
	let token: string;

	beforeAll(async () => {
		token = await signIn();
	});

	describe.each([
		"getFamilyOverview",
		"getMyProfile",
		"getSavedCard",
		"listApplicantQuestions",
		"listCountries",
		"listEthnicities",
		"listInactiveMemberships",
		"listNameSuffixes",
		"listPhoneCountries",
		"listRegistrationDrafts",
		"listRegistrationStates",
		"listRelationshipTypes",
		"listRenewalOptOutReasons",
		"listRenewals",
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

	describe.each([
		"getAdultRegistrationState",
		"getRegistrationContext",
		"listRegistrationRequirements",
		"listRegistrationsInProgress",
	])("%s", (operationId) => {
		const path = { organizationId: otherUnitGuid };

		test("200", async () => {
			const response = await request(operationId, { token, path });
			expect(response).toMatchSpec(200);
		});

		test("401", async () => {
			const response = await request(operationId, {
				token: "not-a-token",
				path,
			});
			expect(response).toMatchSpec(401);
		});
	});

	describe("getAdultRegistrationState", () => {
		test("400", async () => {
			const response = await request("getAdultRegistrationState", {
				token,
				path: { organizationId: otherUnitGuid },
				query: { positionId: 0 },
			});
			expect(response).toMatchSpec(400);
		});
	});

	describe("getRegistrationContext", () => {
		test("400", async () => {
			const response = await request("getRegistrationContext", {
				token,
				path: { organizationId: "not-a-uuid" },
			});
			expect(response).toMatchSpec(400);
		});

		test("404", async () => {
			const response = await request("getRegistrationContext", {
				token,
				path: { organizationId: "2cb46226-b47b-4ef1-ab3e-51806fe91dfe" },
			});
			expect(response).toMatchSpec(404);
		});
	});

	describe("listRegistrationsInProgress", () => {
		test("400", async () => {
			const response = await request("listRegistrationsInProgress", {
				token,
				path: { organizationId: "not-a-uuid" },
			});
			expect(response).toMatchSpec(400);
		});
	});

	describe("listAddressSuggestions", () => {
		const query = { searchText: "6100 Main" };

		test("200", async () => {
			const response = await request("listAddressSuggestions", {
				token,
				query,
			});
			expect(response).toMatchSpec(200);
		});

		test("400", async () => {
			const response = await request("listAddressSuggestions", {
				token,
				query: { ...query, country: "USA" },
			});
			expect(response).toMatchSpec(400);
		});

		test("401", async () => {
			const response = await request("listAddressSuggestions", {
				token: "not-a-token",
				query,
			});
			expect(response).toMatchSpec(401);
		});

		test("403", async () => {
			const response = await request("listAddressSuggestions", {
				token,
				query: { ...query, country: "GB" },
			});
			expect(response).toMatchSpec(403);
		});
	});

	describe("listNewsArticles", () => {
		const query = { placement: "FAMILY_HUB" };

		test("200", async () => {
			const response = await request("listNewsArticles", { token, query });
			expect(response).toMatchSpec(200);
		});

		test("400", async () => {
			const response = await request("listNewsArticles", {
				token,
				query: { placement: "NOPE" },
			});
			expect(response).toMatchSpec(400);
		});

		test("401", async () => {
			const response = await request("listNewsArticles", {
				token: "not-a-token",
				query,
			});
			expect(response).toMatchSpec(401);
		});
	});

	describe("profile lookups", () => {
		const nobody = {
			firstName: "Pat",
			lastName: "Nobody-Has-This-Name",
			dateOfBirth: "1980-01-01",
		};
		let own: typeof nobody;
		let memberId: number;
		let zip: string;

		beforeAll(async () => {
			const response = await request<
				typeof nobody & { memberId: number; zipCode: string }
			>("getMyProfile", { token });
			expect(response).toMatchSpec(200);
			const { firstName, lastName, dateOfBirth } = response.body;
			own = { firstName, lastName, dateOfBirth };
			memberId = response.body.memberId;
			zip = response.body.zipCode;
		});

		describe("getProfile", () => {
			test("200", async () => {
				const response = await request("getProfile", {
					token,
					path: { memberId },
					query: own,
				});
				expect(response).toMatchSpec(200);
			});

			test("400", async () => {
				const response = await request("getProfile", {
					token,
					path: { memberId: "x" },
					query: nobody,
				});
				expect(response).toMatchSpec(400);
			});

			test("401", async () => {
				const response = await request("getProfile", {
					token: "not-a-token",
					path: { memberId: 1 },
					query: nobody,
				});
				expect(response).toMatchSpec(401);
			});

			test("404", async () => {
				const response = await request("getProfile", {
					token,
					path: { memberId: 1 },
					query: nobody,
				});
				expect(response).toMatchSpec(404);
			});
		});

		describe("findProfile", () => {
			test("200", async () => {
				const response = await request("findProfile", {
					token,
					query: { ...own, zip },
				});
				expect(response).toMatchSpec(200);
			});

			test("400", async () => {
				const response = await request("findProfile", {
					token,
					query: { ...nobody, zip: "x" },
				});
				expect(response).toMatchSpec(400);
			});

			test("401", async () => {
				const response = await request("findProfile", {
					token: "not-a-token",
					query: { ...nobody, zip: "55345" },
				});
				expect(response).toMatchSpec(401);
			});

			test("404", async () => {
				const response = await request("findProfile", {
					token,
					query: { ...nobody, zip: "55345" },
				});
				expect(response).toMatchSpec(404);
			});
		});
	});

	describe("listRegistrationRequirements", () => {
		test("400", async () => {
			const response = await request("listRegistrationRequirements", {
				token,
				path: { organizationId: otherUnitGuid },
				query: { membershipType: "NOPE" },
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

	async function findApplicationId(type: "ALL" | "YOUTH") {
		const response = await request<{ rows: { applicationId: number }[] }>(
			"listUnitApplications",
			inUnit({ query: { ...lastYear.query, type } }),
		);
		expect(response).toMatchSpec(200);
		return first(
			response.body.rows,
			`application of type ${type} from the last 12 months`,
		).applicationId;
	}

	/** Adds the tests that every operation on an application has in common */
	function testApplicationAccess(
		operationId: string,
		getApplicationId: () => number,
	) {
		testUnitAccess(operationId, () => ({
			path: { applicationId: getApplicationId() },
		}));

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
	}

	describe("applications", () => {
		let applicationId: number;
		let youthApplicationId: number;

		beforeAll(async () => {
			[applicationId, youthApplicationId] = await Promise.all([
				findApplicationId("ALL"),
				findApplicationId("YOUTH"),
			]);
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
			testApplicationAccess(operationId, () => applicationId);
		});

		describe("getUnitApplicationBackgroundResponses", () => {
			testApplicationAccess(
				"getUnitApplicationBackgroundResponses",
				() => youthApplicationId,
			);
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
