import { beforeAll, describe, expect, test } from "vitest";

import { findUnitGuid, first, signIn } from "../../testing/account.ts";
import { createRequest, type RequestOptions } from "../../testing/request.ts";

const request = createRequest("api.scouting.org");

// For cached list endpoints. See the CacheControl parameter.
const noCache = { headers: { "Cache-Control": "no-cache" } };

const unknownStatus = { query: { status: "bogus" } };
const unknownId = 999999;
const unknownGuid = "3D5B0C7E-8F21-4A96-B4D3-6E1C9A7F2058";
// A unit the test account isn't in
const otherUnitGuid = "2cb46226-b47b-4ef1-ab3e-51806fe91dfd";

// Operations without inputs to get wrong
describe.each([
	"listActivityCategories",
	"listActivityTypes",
	"listAddressTypes",
	"listCalendarEventTypes",
	"listCommunicationClassifications",
	"listCommunicationTypes",
	"listEmployers",
	"listEthnicities",
	"listGenders",
	"listGrades",
	"listMaritalStatuses",
	"listMeritBadgeCategories",
	"listMobilePhoneCarriers",
	"listNameSuffixes",
	"listOccupations",
	"listOccupationTypes",
	"listOrganizationTypes",
	"listOrganizationUnitTypes",
	"listPaymentTypes",
	"listPersonPositions",
	"listPhoneCountryCodes",
	"listPositions",
	"listRankSummaries",
	"listRegistrationStatuses",
	"listRelationshipTypes",
	"listReligions",
	"listRenewalOptoutReasons",
	"listSeaScoutElectives",
	"listSocialMediaTypes",
	"listSwimmingClassifications",
	"listTitlePrefixes",
	"listUnitTimezones",
	"listUnitTypes",
])("%s", (operationId) => {
	test("200", async () => {
		const response = await request(operationId);
		expect(response).toMatchSpec(200);
	});
});

describe("listAdventures", () => {
	test("200", async () => {
		const response = await request("listAdventures", noCache);
		expect(response).toMatchSpec(200);
	});

	test("400", async () => {
		const response = await request("listAdventures", {
			...noCache,
			...unknownStatus,
		});
		expect(response).toMatchSpec(400);
	});
});

describe("getAdventureRequirements", () => {
	test("200", async () => {
		const response = await request("getAdventureRequirements", {
			path: { adventureId: 1 },
		});
		expect(response).toMatchSpec(200);
	});

	test("400", async () => {
		const response = await request("getAdventureRequirements", {
			path: { adventureId: 0 },
		});
		expect(response).toMatchSpec(400);
	});

	test("404", async () => {
		const response = await request("getAdventureRequirements", {
			path: { adventureId: unknownId },
		});
		expect(response).toMatchSpec(404);
	});
});

describe("listAdventuresV2", () => {
	test("200", async () => {
		const response = await request("listAdventuresV2");
		expect(response).toMatchSpec(200);
	});

	test("400", async () => {
		const response = await request("listAdventuresV2", unknownStatus);
		expect(response).toMatchSpec(400);
	});
});

describe("getAdventureV2", () => {
	test("200", async () => {
		const response = await request("getAdventureV2", {
			path: { adventureId: 1 },
		});
		expect(response).toMatchSpec(200);
	});

	test("400", async () => {
		const response = await request("getAdventureV2", {
			path: { adventureId: 0 },
		});
		expect(response).toMatchSpec(400);
	});

	test("404", async () => {
		const response = await request("getAdventureV2", {
			path: { adventureId: unknownId },
		});
		expect(response).toMatchSpec(404);
	});
});

describe("listAwards", () => {
	test("200", async () => {
		const response = await request("listAwards", noCache);
		expect(response).toMatchSpec(200);
	});

	test("400", async () => {
		const response = await request("listAwards", {
			...noCache,
			...unknownStatus,
		});
		expect(response).toMatchSpec(400);
	});
});

describe("getAward", () => {
	test("200", async () => {
		const response = await request("getAward", { path: { awardId: 97 } });
		expect(response).toMatchSpec(200);
	});
});

describe("getAwardRequirements", () => {
	test("200", async () => {
		const response = await request("getAwardRequirements", {
			path: { awardId: 97 },
		});
		expect(response).toMatchSpec(200);
	});

	test("400", async () => {
		const response = await request("getAwardRequirements", {
			path: { awardId: 0 },
		});
		expect(response).toMatchSpec(400);
	});

	test("404", async () => {
		const response = await request("getAwardRequirements", {
			path: { awardId: unknownId },
		});
		expect(response).toMatchSpec(404);
	});
});

describe("listMeritBadges", () => {
	test("200", async () => {
		const response = await request("listMeritBadges", noCache);
		expect(response).toMatchSpec(200);
	});

	test("400", async () => {
		const response = await request("listMeritBadges", {
			...noCache,
			...unknownStatus,
		});
		expect(response).toMatchSpec(400);
	});
});

describe("getMeritBadgeRequirements", () => {
	test("200", async () => {
		const response = await request("getMeritBadgeRequirements", {
			path: { meritBadgeId: 3 },
		});
		expect(response).toMatchSpec(200);
	});

	test("404", async () => {
		const response = await request("getMeritBadgeRequirements", {
			path: { meritBadgeId: unknownId },
		});
		expect(response).toMatchSpec(404);
	});
});

describe("listMeritBadgesV2", () => {
	test("200", async () => {
		const response = await request("listMeritBadgesV2");
		expect(response).toMatchSpec(200);
	});

	test("400", async () => {
		const response = await request("listMeritBadgesV2", unknownStatus);
		expect(response).toMatchSpec(400);
	});
});

describe("getMeritBadgeV2", () => {
	test("200", async () => {
		const response = await request("getMeritBadgeV2", {
			path: { meritBadgeId: 3 },
		});
		expect(response).toMatchSpec(200);
	});

	test("400", async () => {
		const response = await request("getMeritBadgeV2", {
			path: { meritBadgeId: unknownId },
		});
		expect(response).toMatchSpec(400);
	});
});

describe("listRanks", () => {
	test("200", async () => {
		const response = await request("listRanks", noCache);
		expect(response).toMatchSpec(200);
	});

	test("400", async () => {
		const response = await request("listRanks", {
			...noCache,
			...unknownStatus,
		});
		expect(response).toMatchSpec(400);
	});
});

describe("getRank", () => {
	test("200", async () => {
		const response = await request("getRank", { path: { rankId: 1 } });
		expect(response).toMatchSpec(200);
	});

	test("400", async () => {
		const response = await request("getRank", { path: { rankId: unknownId } });
		expect(response).toMatchSpec(400);
	});
});

describe("getRankRequirements", () => {
	test("200", async () => {
		const response = await request("getRankRequirements", {
			path: { rankId: 1 },
		});
		expect(response).toMatchSpec(200);
	});

	test("400", async () => {
		const response = await request("getRankRequirements", {
			path: { rankId: 0 },
		});
		expect(response).toMatchSpec(400);
	});

	test("404", async () => {
		const response = await request("getRankRequirements", {
			path: { rankId: unknownId },
		});
		expect(response).toMatchSpec(404);
	});
});

describe("listRanksV2", () => {
	test("200", async () => {
		const response = await request("listRanksV2");
		expect(response).toMatchSpec(200);
	});

	test("400", async () => {
		const response = await request("listRanksV2", unknownStatus);
		expect(response).toMatchSpec(400);
	});
});

describe("getRankV2", () => {
	test("200", async () => {
		const response = await request("getRankV2", { path: { rankId: 1 } });
		expect(response).toMatchSpec(200);
	});

	test("400", async () => {
		const response = await request("getRankV2", { path: { rankId: 0 } });
		expect(response).toMatchSpec(400);
	});

	test("404", async () => {
		const response = await request("getRankV2", {
			path: { rankId: unknownId },
		});
		expect(response).toMatchSpec(404);
	});
});

describe("getRankRequirementsV2", () => {
	test("200", async () => {
		const response = await request("getRankRequirementsV2", {
			path: { rankId: 1 },
		});
		expect(response).toMatchSpec(200);
	});

	test("400", async () => {
		const response = await request("getRankRequirementsV2", {
			path: { rankId: 0 },
		});
		expect(response).toMatchSpec(400);
	});

	test("404", async () => {
		const response = await request("getRankRequirementsV2", {
			path: { rankId: 1 },
			query: { versionId: unknownId },
		});
		expect(response).toMatchSpec(404);
	});
});

describe("getSeaScoutElectiveRequirements", () => {
	test("200", async () => {
		const response = await request("getSeaScoutElectiveRequirements", {
			path: { ssElectiveId: 1 },
		});
		expect(response).toMatchSpec(200);
	});

	test("400", async () => {
		const response = await request("getSeaScoutElectiveRequirements", {
			path: { ssElectiveId: 1 },
			query: { ssVersionId: unknownId },
		});
		expect(response).toMatchSpec(400);
	});

	test("404", async () => {
		const response = await request("getSeaScoutElectiveRequirements", {
			path: { ssElectiveId: unknownId },
		});
		expect(response).toMatchSpec(404);
	});
});

describe("getSeaScoutElectiveV2", () => {
	test("200", async () => {
		const response = await request("getSeaScoutElectiveV2", {
			path: { ssElectiveId: 1 },
		});
		expect(response).toMatchSpec(200);
	});

	test("400", async () => {
		const response = await request("getSeaScoutElectiveV2", {
			path: { ssElectiveId: 0 },
		});
		expect(response).toMatchSpec(400);
	});

	test("404", async () => {
		const response = await request("getSeaScoutElectiveV2", {
			path: { ssElectiveId: unknownId },
		});
		expect(response).toMatchSpec(404);
	});
});

describe("getOrganizationProfile", () => {
	test("200", async () => {
		const response = await request("getOrganizationProfile", {
			path: { organizationGuid: otherUnitGuid },
		});
		expect(response).toMatchSpec(200);
	});

	test("400", async () => {
		const response = await request("getOrganizationProfile", {
			path: { organizationGuid: "notaguid" },
		});
		expect(response).toMatchSpec(400);
	});

	test("404", async () => {
		const response = await request("getOrganizationProfile", {
			path: { organizationGuid: unknownGuid },
		});
		expect(response).toMatchSpec(404);
	});
});

describe("listCountries", () => {
	test("200", async () => {
		const response = await request("listCountries");
		expect(response).toMatchSpec(200);
	});

	test("400", async () => {
		const response = await request("listCountries", { query: { id: "abc" } });
		expect(response).toMatchSpec(400);
	});

	test("404", async () => {
		const response = await request("listCountries", {
			query: { id: unknownId },
		});
		expect(response).toMatchSpec(404);
	});
});

describe("listStates", () => {
	test("200", async () => {
		const response = await request("listStates");
		expect(response).toMatchSpec(200);
	});

	test("400", async () => {
		const response = await request("listStates", { query: { id: "abc" } });
		expect(response).toMatchSpec(400);
	});

	test("404", async () => {
		const response = await request("listStates", { query: { id: unknownId } });
		expect(response).toMatchSpec(404);
	});
});

describe("listOrganizationPositions", () => {
	test("200", async () => {
		const response = await request("listOrganizationPositions");
		expect(response).toMatchSpec(200);
	});

	test("400", async () => {
		const response = await request("listOrganizationPositions", {
			query: { organizationType: 8 },
		});
		expect(response).toMatchSpec(400);
	});
});

describe("listSchools", () => {
	test("200", async () => {
		const response = await request("listSchools", { query: { name: "aa" } });
		expect(response).toMatchSpec(200);
	});

	test("400", async () => {
		const response = await request("listSchools", { query: { name: "a" } });
		expect(response).toMatchSpec(400);
	});
});

describe("listTrainingCourses", () => {
	test("200", async () => {
		const response = await request("listTrainingCourses");
		expect(response).toMatchSpec(200);
	});

	test("400", async () => {
		const response = await request("listTrainingCourses", {
			query: { programId: "abc" },
		});
		expect(response).toMatchSpec(400);
	});

	test("404", async () => {
		const response = await request("listTrainingCourses", {
			query: { programId: 99 },
		});
		expect(response).toMatchSpec(404);
	});
});

describe("listYouthLeadershipPositions", () => {
	test("200", async () => {
		const response = await request("listYouthLeadershipPositions");
		expect(response).toMatchSpec(200);
	});

	test("400", async () => {
		const response = await request("listYouthLeadershipPositions", {
			query: { unitTypeId: unknownId },
		});
		expect(response).toMatchSpec(400);
	});
});

describe("signed in", () => {
	let token: string;
	let organizationGuid: string;

	beforeAll(async () => {
		token = await signIn();
		organizationGuid = await findUnitGuid(token);
	});

	/** Adds the tests that every signed-in operation has in common */
	function testSignedIn(operationId: string, getOptions: () => RequestOptions) {
		test("200", async () => {
			const response = await request(operationId, { token, ...getOptions() });
			expect(response).toMatchSpec(200);
		});

		test("401", async () => {
			const response = await request(operationId, {
				token: "not-a-token",
				...getOptions(),
			});
			expect(response).toMatchSpec(401);
		});
	}

	describe.each(["listOrganizationAdults", "listOrganizationYouths"])(
		"%s",
		(operationId) => {
			const body = { includeRegistrationDetails: true, includeExpired: true };

			testSignedIn(operationId, () => ({ path: { organizationGuid }, body }));

			test("400", async () => {
				const response = await request(operationId, {
					token,
					path: { organizationGuid: "notaguid" },
					body,
				});
				expect(response).toMatchSpec(400);
			});

			test("403", async () => {
				const response = await request(operationId, {
					token,
					path: { organizationGuid: otherUnitGuid },
					body,
				});
				expect(response).toMatchSpec(403);
			});

			test("404", async () => {
				const response = await request(operationId, {
					token,
					headers: { "Content-Type": "text/plain" },
					path: { organizationGuid },
					body,
				});
				expect(response).toMatchSpec(404);
			});

			test("415", async () => {
				const response = await request(operationId, {
					token,
					headers: { "Content-Type": "application/x-www-form-urlencoded" },
					path: { organizationGuid },
					body,
				});
				expect(response).toMatchSpec(415);
			});
		},
	);

	describe.each(["getYouthMembershipDashboard", "listUnitParents"])(
		"%s",
		(operationId) => {
			testSignedIn(operationId, () => ({ path: { organizationGuid } }));

			test("400", async () => {
				const response = await request(operationId, {
					token,
					path: { organizationGuid: "notaguid" },
				});
				expect(response).toMatchSpec(400);
			});

			test("403", async () => {
				const response = await request(operationId, {
					token,
					path: { organizationGuid: otherUnitGuid },
				});
				expect(response).toMatchSpec(403);
			});

			test("404", async () => {
				const response = await request(operationId, {
					token,
					path: { organizationGuid: unknownGuid },
				});
				expect(response).toMatchSpec(404);
			});
		},
	);

	describe("listMemberMeritBadgeRequirements", () => {
		let memberId: string;

		beforeAll(async () => {
			const response = await request<{ members: { memberId: number }[] }>(
				"listOrganizationYouths",
				{ token, path: { organizationGuid }, body: {} },
			);
			expect(response).toMatchSpec(200);
			// Every member at once, for the widest range of progress
			memberId = response.body.members
				.map((member) => member.memberId)
				.join(",");
		});

		testSignedIn("listMemberMeritBadgeRequirements", () => ({
			path: { organizationGuid, meritBadgeId: 3 },
			query: { memberId },
		}));

		test("400", async () => {
			const response = await request("listMemberMeritBadgeRequirements", {
				token,
				path: { organizationGuid, meritBadgeId: 3 },
				query: { memberId: "abc" },
			});
			expect(response).toMatchSpec(400);
		});

		test("403", async () => {
			const response = await request("listMemberMeritBadgeRequirements", {
				token,
				path: { organizationGuid: otherUnitGuid, meritBadgeId: 3 },
				query: { memberId },
			});
			expect(response).toMatchSpec(403);
		});

		test("404", async () => {
			const response = await request("listMemberMeritBadgeRequirements", {
				token,
				path: { organizationGuid, meritBadgeId: unknownId },
				query: { memberId },
			});
			expect(response).toMatchSpec(404);
		});
	});

	describe("getUnitCommissionerContacts", () => {
		testSignedIn("getUnitCommissionerContacts", () => ({
			path: { organizationGuid },
		}));

		test("400", async () => {
			const response = await request("getUnitCommissionerContacts", {
				token,
				path: { organizationGuid: "notaguid" },
			});
			expect(response).toMatchSpec(400);
		});

		test("404", async () => {
			const response = await request("getUnitCommissionerContacts", {
				token,
				path: { organizationGuid: unknownGuid },
			});
			expect(response).toMatchSpec(404);
		});
	});

	describe("commissioner contact", () => {
		let contactGuid: string;

		beforeAll(async () => {
			type Contact = { contactGuid: string; assessmentType: string };
			const response = await request<{
				lastCompletedContactDetails: Contact;
				contacts: Contact[];
			}>("getUnitCommissionerContacts", { token, path: { organizationGuid } });
			expect(response).toMatchSpec(200);
			// Only a contact with a simple assessment works with every operation
			const contacts = [
				response.body.lastCompletedContactDetails,
				...response.body.contacts,
			].filter((contact) => contact.assessmentType === "SimpleAssessment");
			contactGuid = first(
				contacts,
				"commissioner contact with a simple assessment",
			).contactGuid;
		});

		describe("getUnitContactDetails", () => {
			testSignedIn("getUnitContactDetails", () => ({ path: { contactGuid } }));

			test("404", async () => {
				const response = await request("getUnitContactDetails", {
					token,
					path: { contactGuid: unknownGuid },
				});
				expect(response).toMatchSpec(404);
			});
		});

		describe("getSimpleAssessment", () => {
			testSignedIn("getSimpleAssessment", () => ({ path: { contactGuid } }));

			test("400", async () => {
				const response = await request("getSimpleAssessment", {
					token,
					path: { contactGuid: "notaguid" },
				});
				expect(response).toMatchSpec(400);
			});
		});

		describe("getDetailedAssessment", () => {
			testSignedIn("getDetailedAssessment", () => ({ path: { contactGuid } }));

			test("400", async () => {
				const response = await request("getDetailedAssessment", {
					token,
					path: { contactGuid: "notaguid" },
				});
				expect(response).toMatchSpec(400);
			});

			test("404", async () => {
				const response = await request("getDetailedAssessment", {
					token,
					path: { contactGuid: unknownGuid },
				});
				expect(response).toMatchSpec(404);
			});
		});

		describe("getCommissionerContactHistory", () => {
			let personGuid: string;
			let year: string;

			beforeAll(async () => {
				const response = await request<{
					personGuid: string;
					contactDate: string;
				}>("getUnitContactDetails", { token, path: { contactGuid } });
				expect(response).toMatchSpec(200);
				personGuid = response.body.personGuid;
				year = response.body.contactDate.slice(0, 4);
			});

			testSignedIn("getCommissionerContactHistory", () => ({
				path: { personGuid },
				query: { year },
			}));

			test("400", async () => {
				const response = await request("getCommissionerContactHistory", {
					token,
					path: { personGuid },
					query: { year: "abc" },
				});
				expect(response).toMatchSpec(400);
			});
		});
	});
});
