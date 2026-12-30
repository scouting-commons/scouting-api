import { beforeAll, describe, expect, test } from "vitest";

import {
	findUnitGuid,
	first,
	signIn,
	signInAccount,
} from "../../testing/account.ts";
import { createRequest, type RequestOptions } from "../../testing/request.ts";

const request = createRequest("api.scouting.org");

// For cached list endpoints. See the CacheControl parameter.
const noCache = { headers: { "Cache-Control": "no-cache" } };

const unknownStatus = { query: { status: "bogus" } };
const unknownId = 999999;
const unknownGuid = "3D5B0C7E-8F21-4A96-B4D3-6E1C9A7F2058";
// A unit the test account isn't in
const otherUnitGuid = "2cb46226-b47b-4ef1-ab3e-51806fe91dfd";
// A person the test account can't see
const otherUserId = 1;
const unknownUserId = 999999999;
// An order the test account can't see
const otherOrderId = 1;
const unknownOrderId = 999999999;
const unknownLeadId = 999999999;
const unknownApplicationId = 999999999;
const allLeadStatusIds = "1,2,3,4,5,6,7";
// Completed and closed applications
const finishedStatusIds = "20,21";
// Alamo Area Council
const councilGuid = "B2A2EF18-512B-4F4C-A094-2E14BA60F491";
// An activity of a unit the test account isn't in
const otherActivityId = 500000;

// Operations without inputs to get wrong
describe.each([
	"listActivityCategories",
	"listActivityCollaborativeOrganizations",
	"listActivityTypes",
	"listActivityValueTypes",
	"listAddressTypes",
	"listAkelaMeritBadges",
	"listAllTrainingCourses",
	"listAlumniAffinityGroups",
	"listAlumniLocalAwards",
	"listAlumniMembershipLevels",
	"listAlumniScoutingAssociations",
	"listApplicantQuestions",
	"listApplicationStatuses",
	"listApplicationTypes",
	"listBackgroundCheckVendors",
	"listCalendarEventTypes",
	"listCommissionerVisitTypes",
	"listCommunicationClassifications",
	"listCommunicationTypes",
	"listCommunityOrganizationCategories",
	"listCommunityOrganizationTypes",
	"listConcentrations",
	"listEmployers",
	"listEthnicities",
	"listGenders",
	"listGrades",
	"listHandicaps",
	"listIndustries",
	"listLeadHeardAbouts",
	"listLeadSources",
	"listLeadStatuses",
	"listMaritalStatuses",
	"listMeritBadgeCategories",
	"listMobilePhoneCarriers",
	"listNameSuffixes",
	"listNesaMembershipLevels",
	"listOccupations",
	"listOccupationTypes",
	"listOrderSources",
	"listOrderTypes",
	"listOrganizationTypes",
	"listOrganizationUnitTypes",
	"listPaymentTypes",
	"listPersonGrades",
	"listPersonPositions",
	"listPhoneCountryCodes",
	"listPositions",
	"listProductPricing",
	"listPromoAmountTypes",
	"listPromoProductPrograms",
	"listRankSummaries",
	"listReassignReasons",
	"listReciprocalRelationships",
	"listRegistrationStatuses",
	"listRelationshipTypes",
	"listReligions",
	"listRenewalOptoutReasons",
	"listSeaScoutElectives",
	"listSocialMediaTypes",
	"listSpecialNeeds",
	"listSubscriptionTopics",
	"listSwimmingClassifications",
	"listTitlePrefixes",
	"listTitleSuffixes",
	"listUnitAffiliations",
	"listUnitPrograms",
	"listUnitSpecialInterestTypes",
	"listUnitTimezones",
	"listUnitTypePrograms",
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

describe("listCouncilAffiliations", () => {
	test("200", async () => {
		const response = await request("listCouncilAffiliations");
		expect(response).toMatchSpec(200);
	});

	test("400", async () => {
		const response = await request("listCouncilAffiliations", {
			query: { name: "a" },
		});
		expect(response).toMatchSpec(400);
	});
});

describe("getUnitExpiryDates", () => {
	test("200", async () => {
		const response = await request("getUnitExpiryDates", {
			query: {
				orgType: "unit",
				action: "renewal",
				effectiveDate: "2026-12-01",
			},
		});
		expect(response).toMatchSpec(200);
	});

	test("400", async () => {
		const response = await request("getUnitExpiryDates", {
			query: {
				orgType: "unit",
				action: "renewal",
				effectiveDate: "2026-12-02",
			},
		});
		expect(response).toMatchSpec(400);
	});
});

describe("listCouncilRequirements", () => {
	test("200", async () => {
		const response = await request("listCouncilRequirements");
		expect(response).toMatchSpec(200);
	});

	test("400", async () => {
		const response = await request("listCouncilRequirements", {
			query: { councilGuid: "bogus" },
		});
		expect(response).toMatchSpec(400);
	});
});

describe("getCouncilFees", () => {
	test("200", async () => {
		const response = await request("getCouncilFees", {
			path: { organizationGuid: "b2a2ef18-512b-4f4c-a094-2e14ba60f491" },
		});
		expect(response).toMatchSpec(200);
	});
});

describe("listPromoProductTypes", () => {
	test("200", async () => {
		const response = await request("listPromoProductTypes", {
			query: { status: "all" },
		});
		expect(response).toMatchSpec(200);
	});

	test("400", async () => {
		const response = await request("listPromoProductTypes", unknownStatus);
		expect(response).toMatchSpec(400);
	});
});

describe("listSecurityQuestions", () => {
	test("200", async () => {
		const response = await request("listSecurityQuestions");
		expect(response).toMatchSpec(200);
	});

	test("400", async () => {
		const response = await request("listSecurityQuestions", {
			query: { id: "bogus" },
		});
		expect(response).toMatchSpec(400);
	});

	test("404", async () => {
		const response = await request("listSecurityQuestions", {
			query: { id: unknownId },
		});
		expect(response).toMatchSpec(404);
	});
});

describe("listUnitedWayOrganizations", () => {
	test("200", async () => {
		const response = await request("listUnitedWayOrganizations", {
			token: await signIn(),
		});
		expect(response).toMatchSpec(200);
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

describe("getCouncilByZipCode", () => {
	test.each([
		[200, "75001"],
		[401, "abcde"],
		[404, "00000"],
	])("%i", async (status, zipCode) => {
		const response = await request("getCouncilByZipCode", {
			path: { zipCode },
		});
		expect(response).toMatchSpec(status);
	});

	test("400", async () => {
		const response = await request("getCouncilByZipCode", {
			token: await signIn(),
			path: { zipCode: "abcde" },
		});
		expect(response).toMatchSpec(400);
	});
});

describe("getAdjustedRegistrationSettings", () => {
	test.each([
		[200, otherUnitGuid],
		[400, "notaguid"],
		[404, unknownGuid],
	])("%i", async (status, organizationGuid) => {
		const response = await request("getAdjustedRegistrationSettings", {
			path: { organizationGuid },
		});
		expect(response).toMatchSpec(status);
	});
});

describe("listMembershipRequirements", () => {
	test.each([
		[200, "Troop"],
		[400, "bogus"],
	])("%i", async (status, unitType) => {
		const response = await request("listMembershipRequirements", {
			path: { unitType },
		});
		expect(response).toMatchSpec(status);
	});
});

describe("signed in", () => {
	let token: string;
	let ownPersonGuid: string;
	let ownMemberId: number;
	let organizationGuid: string;

	beforeAll(async () => {
		const account = await signInAccount();
		token = account.token;
		ownPersonGuid = account.personGuid;
		ownMemberId = account.membership.memberId;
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

	/** Returns a leader of a unit the test account isn't in */
	async function findOtherLeader() {
		const response = await request<
			{ organizationKey3: { memberId: number; personGuid: string } }[]
		>("listOrganizationKey3", {
			token,
			path: { organizationGuid: otherUnitGuid },
		});
		expect(response).toMatchSpec(200);
		return first(response.body, "view of another unit's leaders")
			.organizationKey3;
	}

	/** Returns the GUID of the district the test account's unit is in */
	async function findDistrictGuid() {
		const response = await request<{ districtGuid: string }>(
			"getOrganizationProfile",
			{ path: { organizationGuid } },
		);
		expect(response).toMatchSpec(200);
		return response.body.districtGuid;
	}

	/** Adds the tests that every operation on a person's advancement has in common */
	function testAdvancement(
		operationId: string,
		getPath: () => Record<string, number>,
	) {
		testSignedIn(operationId, () => ({ path: getPath() }));

		test("400", async () => {
			const response = await request(operationId, {
				token,
				path: { ...getPath(), userId: "abc" },
			});
			expect(response).toMatchSpec(400);
		});

		test("403", async () => {
			const response = await request(operationId, {
				token,
				path: { ...getPath(), userId: otherUserId },
			});
			expect(response).toMatchSpec(403);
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

	describe("getAdvancementDashboard", () => {
		testSignedIn("getAdvancementDashboard", () => ({
			path: { organizationGuid },
		}));

		test("400", async () => {
			const response = await request("getAdvancementDashboard", {
				token,
				path: { organizationGuid: "notaguid" },
			});
			expect(response).toMatchSpec(400);
		});

		test("404", async () => {
			const response = await request("getAdvancementDashboard", {
				token,
				path: { organizationGuid: unknownGuid },
			});
			expect(response).toMatchSpec(404);
		});
	});

	describe("listCouncils", () => {
		testSignedIn("listCouncils", () => ({}));
	});

	describe.each([
		"getCommissionerDashboard",
		"listChildOrganizations",
		"listDistricts",
		"listRoundtables",
		"listServiceAreas",
		"listUnits",
	])("%s", (operationId) => {
		testSignedIn(operationId, () => ({
			path: { organizationGuid: councilGuid },
		}));

		test.each([
			[400, "notaguid"],
			[404, unknownGuid],
		])("%i", async (status, guid) => {
			const response = await request(operationId, {
				token,
				path: { organizationGuid: guid },
			});
			expect(response).toMatchSpec(status);
		});
	});

	describe.each([
		"getMembershipSummary",
		"getRegistrationSettings",
		"getUnitActivitiesDashboard",
		"listAvailablePositions",
		"listOrganizationKey3",
		"listPositionHolders",
	])("%s", (operationId) => {
		testSignedIn(operationId, () => ({ path: { organizationGuid } }));

		test.each([
			[400, "notaguid"],
			[404, unknownGuid],
		])("%i", async (status, guid) => {
			const response = await request(operationId, {
				token,
				path: { organizationGuid: guid },
			});
			expect(response).toMatchSpec(status);
		});
	});

	describe.each([
		"getApplicationsDashboard",
		"getLeadAgesDashboard",
		"getLeadsDashboard",
		"getMembershipPinDashboard",
		"getPaymentLogSummary",
		"getRenewalDashboard",
		"getTrainingSummary",
		"getUnitAdultRoster",
		"getUnitAdvancementDashboard",
		"getUnitHealthTotals",
		"getUnitRenewalStatusDashboard",
		"getUnitRoundtableAttendance",
		"getUnitYouthRoster",
		"listPendingLeadershipPositions",
		"listRenewalOrders",
		"listSubUnitAdults",
		"listSubUnits",
		"listSubUnitYouths",
		"listUnitCommissioners",
		"listUnitHealth",
		"listUnitLeadershipPositions",
	])("%s", (operationId) => {
		testSignedIn(operationId, () => ({ path: { organizationGuid } }));

		test.each([
			[400, "notaguid"],
			[403, otherUnitGuid],
			[404, unknownGuid],
		])("%i", async (status, guid) => {
			const response = await request(operationId, {
				token,
				path: { organizationGuid: guid },
			});
			expect(response).toMatchSpec(status);
		});
	});

	describe("getCounselorProfile", () => {
		testSignedIn("getCounselorProfile", () => ({
			path: { memberId: ownMemberId },
		}));

		test("400", async () => {
			const response = await request("getCounselorProfile", {
				token,
				path: { memberId: "abc" },
			});
			expect(response).toMatchSpec(400);
		});
	});

	describe("searchCounselors", () => {
		const pagination = {
			page: 1,
			perPage: 10,
			sortBy: "lastName",
			sortOrder: "asc",
		};

		testSignedIn("searchCounselors", () => ({
			body: { organizationGuid: councilGuid, pagination },
		}));

		test.each([
			[400, { organizationGuid: otherUnitGuid }],
			[404, { organizationGuid: unknownGuid }],
			[
				416,
				{
					organizationGuid: councilGuid,
					pagination: { ...pagination, page: unknownId },
				},
			],
		])("%i", async (status, body) => {
			const response = await request("searchCounselors", { token, body });
			expect(response).toMatchSpec(status);
		});

		test("415", async () => {
			const response = await request("searchCounselors", {
				token,
				headers: { "Content-Type": "application/x-www-form-urlencoded" },
				body: { organizationGuid: councilGuid, pagination },
			});
			expect(response).toMatchSpec(415);
		});
	});

	describe("listLeads", () => {
		testSignedIn("listLeads", () => ({
			path: { organizationGuid },
			query: { leadStatusId: allLeadStatusIds },
		}));

		test.each([
			[400, "notaguid"],
			[403, otherUnitGuid],
			[404, unknownGuid],
		])("%i", async (status, guid) => {
			const response = await request("listLeads", {
				token,
				path: { organizationGuid: guid },
				query: { leadStatusId: allLeadStatusIds },
			});
			expect(response).toMatchSpec(status);
		});
	});

	describe("one lead", () => {
		let leadId: number;

		beforeAll(async () => {
			const response = await request<{ leads: { leadId: number }[] }>(
				"listLeads",
				{
					token,
					path: { organizationGuid },
					query: { leadStatusId: allLeadStatusIds },
				},
			);
			expect(response).toMatchSpec(200);
			leadId = first(response.body.leads, "lead").leadId;
		});

		describe.each(["getLead", "listLeadNotes"])("%s", (operationId) => {
			testSignedIn(operationId, () => ({ path: { leadId } }));

			test.each([
				[400, "abc"],
				[404, unknownLeadId],
			])("%i", async (status, id) => {
				const response = await request(operationId, {
					token,
					path: { leadId: id },
				});
				expect(response).toMatchSpec(status);
			});
		});
	});

	describe("listApplications", () => {
		testSignedIn("listApplications", () => ({
			path: { organizationGuid },
			query: { statusId: finishedStatusIds },
		}));

		test.each([
			[400, "notaguid"],
			[403, otherUnitGuid],
			[404, unknownGuid],
		])("%i", async (status, guid) => {
			const response = await request("listApplications", {
				token,
				path: { organizationGuid: guid },
				query: { statusId: finishedStatusIds },
			});
			expect(response).toMatchSpec(status);
		});

		test("416", async () => {
			const response = await request("listApplications", {
				token,
				path: { organizationGuid },
				query: { statusId: finishedStatusIds, page: unknownId },
			});
			expect(response).toMatchSpec(416);
		});
	});

	describe("one application", () => {
		let registrationId: number;

		beforeAll(async () => {
			const response = await request<{
				registrations: { id: number }[] | null;
			}>("listApplications", {
				token,
				path: { organizationGuid },
				query: { statusId: finishedStatusIds },
			});
			expect(response).toMatchSpec(200);
			registrationId = first(
				response.body.registrations ?? [],
				"application",
			).id;
		});

		describe.each([
			"getApplication",
			"getApplicationStatus",
			"getApplicationV2",
			"listApplicationNotes",
			"listApplicationPayments",
		])("%s", (operationId) => {
			testSignedIn(operationId, () => ({ path: { registrationId } }));

			test.each([
				[400, "abc"],
				[404, unknownApplicationId],
			])("%i", async (status, id) => {
				const response = await request(operationId, {
					token,
					path: { registrationId: id },
				});
				expect(response).toMatchSpec(status);
			});
		});

		describe("getApplicationCart", () => {
			test("200", async () => {
				const response = await request("getApplicationCart", {
					token,
					path: { registrationId },
				});
				expect(response).toMatchSpec(200);
			});

			test.each([
				[400, "abc"],
				[404, unknownApplicationId],
			])("%i", async (status, id) => {
				const response = await request("getApplicationCart", {
					token,
					path: { registrationId: id },
				});
				expect(response).toMatchSpec(status);
			});
		});

		describe("getApplicationCartNesa", () => {
			test.each([
				[200, () => registrationId],
				[400, () => 0],
				[401, () => "abc"],
				[404, () => unknownApplicationId],
			])("%i", async (status, getId) => {
				const response = await request("getApplicationCartNesa", {
					path: { registrationId: getId() },
				});
				expect(response).toMatchSpec(status);
			});
		});

		describe("listApplicationCarts", () => {
			testSignedIn("listApplicationCarts", () => ({
				query: { applicationId: registrationId },
			}));

			test("207", async () => {
				const response = await request("listApplicationCarts", {
					token,
					query: { applicationId: [registrationId, unknownApplicationId] },
				});
				expect(response).toMatchSpec(207);
			});

			test("400", async () => {
				const response = await request("listApplicationCarts", {
					token,
					query: { applicationId: unknownApplicationId },
				});
				expect(response).toMatchSpec(400);
			});
		});

		describe("getPublicApplicationStatus", () => {
			test("200", async () => {
				const response = await request("getPublicApplicationStatus", {
					path: { registrationId },
				});
				expect(response).toMatchSpec(200);
			});

			test.each([
				[400, 0],
				[401, "abc"],
				[404, unknownApplicationId],
			])("%i", async (status, id) => {
				const response = await request("getPublicApplicationStatus", {
					path: { registrationId: id },
				});
				expect(response).toMatchSpec(status);
			});
		});
	});

	describe.each(["listUnitAdultMembers", "listUnitYouthMembers"])(
		"%s",
		(operationId) => {
			testSignedIn(operationId, () => ({
				path: { organizationGuid },
				body: {},
			}));

			test.each([
				[400, "notaguid"],
				[403, otherUnitGuid],
				[404, unknownGuid],
			])("%i", async (status, guid) => {
				const response = await request(operationId, {
					token,
					path: { organizationGuid: guid },
					body: {},
				});
				expect(response).toMatchSpec(status);
			});

			test("415", async () => {
				const response = await request(operationId, {
					token,
					headers: { "Content-Type": "application/x-www-form-urlencoded" },
					path: { organizationGuid },
					body: {},
				});
				expect(response).toMatchSpec(415);
			});
		},
	);

	describe.each([
		"getAlumniAwards",
		"getAlumniDisplaySettings",
		"getAlumniProfile",
	])("%s", (operationId) => {
		testSignedIn(operationId, () => ({ path: { personGuid: ownPersonGuid } }));

		test.each([
			[400, "notaguid"],
			[404, unknownGuid],
		])("%i", async (status, personGuid) => {
			const response = await request(operationId, {
				token,
				path: { personGuid },
			});
			expect(response).toMatchSpec(status);
		});
	});

	describe("listAlumniRegistrations", () => {
		testSignedIn("listAlumniRegistrations", () => ({
			path: { personGuid: ownPersonGuid },
		}));

		test("400", async () => {
			const response = await request("listAlumniRegistrations", {
				token,
				path: { personGuid: "notaguid" },
			});
			expect(response).toMatchSpec(400);
		});
	});

	describe("listNesaRegistrations", () => {
		test("200", async () => {
			const response = await request("listNesaRegistrations", {
				path: { personGuid: ownPersonGuid },
			});
			expect(response).toMatchSpec(200);
		});

		test("400", async () => {
			const response = await request("listNesaRegistrations", {
				token,
				path: { personGuid: "notaguid" },
			});
			expect(response).toMatchSpec(400);
		});

		test("401", async () => {
			const response = await request("listNesaRegistrations", {
				path: { personGuid: "notaguid" },
			});
			expect(response).toMatchSpec(401);
		});
	});

	describe("searchEagleScouts", () => {
		test("200", async () => {
			const profile = await request<{
				profile: { firstName: string; lastName: string; dateOfBirth: string };
			}>("getPersonProfileV2", { token, path: { personId: ownPersonGuid } });
			expect(profile).toMatchSpec(200);
			const { firstName, lastName, dateOfBirth } = profile.body.profile;

			const response = await request<unknown[]>("searchEagleScouts", {
				body: { firstName, lastName, dateOfBirth },
			});
			expect(response).toMatchSpec(200);
			first(response.body, "match");
		});

		test("400", async () => {
			const response = await request("searchEagleScouts", { body: {} });
			expect(response).toMatchSpec(400);
		});

		test("415", async () => {
			const response = await request("searchEagleScouts", {
				headers: { "Content-Type": "application/x-www-form-urlencoded" },
				body: {},
			});
			expect(response).toMatchSpec(415);
		});
	});

	describe("getAlumniMembershipSummary", () => {
		const body = { year: 2025, fromDate: "2025-01-01", toDate: "2025-12-31" };

		testSignedIn("getAlumniMembershipSummary", () => ({ body }));

		test("400", async () => {
			const response = await request("getAlumniMembershipSummary", {
				token,
				body: {},
			});
			expect(response).toMatchSpec(400);
		});

		test("415", async () => {
			const response = await request("getAlumniMembershipSummary", {
				token,
				headers: { "Content-Type": "application/x-www-form-urlencoded" },
				body,
			});
			expect(response).toMatchSpec(415);
		});
	});

	describe("getUnitPin", () => {
		testSignedIn("getUnitPin", () => ({ path: { organizationGuid } }));

		test("403", async () => {
			const response = await request("getUnitPin", {
				token,
				path: { organizationGuid: otherUnitGuid },
			});
			expect(response).toMatchSpec(403);
		});

		test("404", async () => {
			const response = await request("getUnitPin", {
				token,
				path: { organizationGuid: await findDistrictGuid() },
			});
			expect(response).toMatchSpec(404);
		});
	});

	describe("listOrganizationTypePositions", () => {
		testSignedIn("listOrganizationTypePositions", () => ({
			path: { organizationType: "troop" },
		}));

		test("400", async () => {
			const response = await request("listOrganizationTypePositions", {
				token,
				path: { organizationType: "troop" },
				query: { positionType: "bogus" },
			});
			expect(response).toMatchSpec(400);
		});

		test("404", async () => {
			const response = await request("listOrganizationTypePositions", {
				token,
				path: { organizationType: "bogus" },
			});
			expect(response).toMatchSpec(404);
		});
	});

	describe("listEmailRecipients", () => {
		testSignedIn("listEmailRecipients", () => ({ path: { organizationGuid } }));

		test.each([
			[400, "notaguid"],
			[403, otherUnitGuid],
		])("%i", async (status, guid) => {
			const response = await request("listEmailRecipients", {
				token,
				path: { organizationGuid: guid },
			});
			expect(response).toMatchSpec(status);
		});
	});

	describe("listCharters", () => {
		testSignedIn("listCharters", () => ({ path: { organizationGuid } }));

		test("403", async () => {
			const response = await request("listCharters", {
				token,
				path: { organizationGuid: otherUnitGuid },
			});
			expect(response).toMatchSpec(403);
		});
	});

	describe("searchUnits", () => {
		const body = { organizationGuid: councilGuid, unitNumber: "0001" };

		testSignedIn("searchUnits", () => ({ body }));

		test("400", async () => {
			const response = await request("searchUnits", {
				token,
				body: { organizationGuid: councilGuid },
			});
			expect(response).toMatchSpec(400);
		});

		test("415", async () => {
			const response = await request("searchUnits", {
				token,
				headers: { "Content-Type": "application/x-www-form-urlencoded" },
				body,
			});
			expect(response).toMatchSpec(415);
		});
	});

	describe("listAkelaAwards", () => {
		testSignedIn("listAkelaAwards", () => ({}));
	});

	describe("listEducationRecords", () => {
		testSignedIn("listEducationRecords", () => ({
			path: { organizationGuid },
			body: [ownMemberId],
		}));

		test("400", async () => {
			const response = await request("listEducationRecords", {
				token,
				path: { organizationGuid },
				body: [],
			});
			expect(response).toMatchSpec(400);
		});

		test("403", async () => {
			const response = await request("listEducationRecords", {
				token,
				path: { organizationGuid: otherUnitGuid },
				body: [ownMemberId],
			});
			expect(response).toMatchSpec(403);
		});

		test("415", async () => {
			const response = await request("listEducationRecords", {
				token,
				headers: { "Content-Type": "application/x-www-form-urlencoded" },
				path: { organizationGuid },
				body: [ownMemberId],
			});
			expect(response).toMatchSpec(415);
		});
	});

	describe("listAdvancementHistory", () => {
		test.each(["ranks", "meritBadges", "awards", "adventures"])(
			"200",
			async (advancementType) => {
				const response = await request("listAdvancementHistory", {
					token,
					body: { organizationGuid, advancementType },
				});
				expect(response).toMatchSpec(200);
			},
		);

		test("401", async () => {
			const response = await request("listAdvancementHistory", {
				token: "not-a-token",
				body: { organizationGuid, advancementType: "ranks" },
			});
			expect(response).toMatchSpec(401);
		});

		test.each([
			[400, "notaguid"],
			[404, unknownGuid],
		])("%i", async (status, guid) => {
			const response = await request("listAdvancementHistory", {
				token,
				body: { organizationGuid: guid, advancementType: "ranks" },
			});
			expect(response).toMatchSpec(status);
		});

		test("415", async () => {
			const response = await request("listAdvancementHistory", {
				token,
				headers: { "Content-Type": "application/x-www-form-urlencoded" },
				body: { organizationGuid, advancementType: "ranks" },
			});
			expect(response).toMatchSpec(415);
		});
	});

	describe("listPurchaseOrders", () => {
		testSignedIn("listPurchaseOrders", () => ({ path: { organizationGuid } }));

		test.each([
			[400, "notaguid"],
			[403, otherUnitGuid],
		])("%i", async (status, guid) => {
			const response = await request("listPurchaseOrders", {
				token,
				path: { organizationGuid: guid },
			});
			expect(response).toMatchSpec(status);
		});
	});

	describe("getPurchaseOrder", () => {
		let purchaseOrderId: number;

		beforeAll(async () => {
			const response = await request<{ poid: number }[]>("listPurchaseOrders", {
				token,
				path: { organizationGuid },
				query: { perPage: 1 },
			});
			expect(response).toMatchSpec(200);
			purchaseOrderId = first(response.body, "purchase order").poid;
		});

		testSignedIn("getPurchaseOrder", () => ({
			path: { organizationGuid, purchaseOrderId },
		}));

		test.each([
			[400, "abc"],
			[404, unknownOrderId],
		])("%i", async (status, id) => {
			const response = await request("getPurchaseOrder", {
				token,
				path: { organizationGuid, purchaseOrderId: id },
			});
			expect(response).toMatchSpec(status);
		});

		test("403", async () => {
			const response = await request("getPurchaseOrder", {
				token,
				path: { organizationGuid: otherUnitGuid, purchaseOrderId },
			});
			expect(response).toMatchSpec(403);
		});
	});

	describe("one renewal order", () => {
		type Order = { bsaOrderId: number; unitBatchId: number | null };
		let orders: Order[];

		beforeAll(async () => {
			const response = await request<{ renewals: Order[] }>(
				"listRenewalOrders",
				{ token, path: { organizationGuid }, query: { perPage: 100 } },
			);
			expect(response).toMatchSpec(200);
			orders = response.body.renewals;
		});

		describe.each(["getRenewalOrder", "listOrderPayments"])(
			"%s",
			(operationId) => {
				testSignedIn(operationId, () => ({
					path: { orderId: first(orders, "renewal order").bsaOrderId },
				}));

				test.each([
					[400, "abc"],
					[403, otherOrderId],
					[404, unknownOrderId],
				])("%i", async (status, orderId) => {
					const response = await request(operationId, {
						token,
						path: { orderId },
					});
					expect(response).toMatchSpec(status);
				});
			},
		);

		describe("one batch", () => {
			let batchId: number;

			beforeAll(() => {
				const batchIds = orders.flatMap((order) => order.unitBatchId ?? []);
				batchId = first(batchIds, "renewal order paid in a batch");
			});

			describe("listBatchOrders", () => {
				testSignedIn("listBatchOrders", () => ({ path: { batchId } }));

				test.each([
					[400, "abc"],
					[404, unknownOrderId],
				])("%i", async (status, id) => {
					const response = await request("listBatchOrders", {
						token,
						path: { batchId: id },
					});
					expect(response).toMatchSpec(status);
				});
			});

			describe("listBatchOrderPayments", () => {
				testSignedIn("listBatchOrderPayments", () => ({
					path: { organizationGuid, batchId },
				}));

				test.each([
					[400, "notaguid"],
					[403, otherUnitGuid],
					[404, unknownGuid],
				])("%i", async (status, guid) => {
					const response = await request("listBatchOrderPayments", {
						token,
						path: { organizationGuid: guid, batchId },
					});
					expect(response).toMatchSpec(status);
				});
			});
		});
	});

	describe("getOnlineRegistrationFees", () => {
		testSignedIn("getOnlineRegistrationFees", () => ({
			path: { organizationGuid: councilGuid },
		}));

		test("400", async () => {
			const response = await request("getOnlineRegistrationFees", {
				token,
				path: { organizationGuid: unknownGuid },
			});
			expect(response).toMatchSpec(400);
		});
	});

	describe("getRecharterFees", () => {
		let ownCouncilGuid: string;

		beforeAll(async () => {
			const response = await request<{ councilGuid: string }>(
				"getOrganizationProfile",
				{ path: { organizationGuid } },
			);
			expect(response).toMatchSpec(200);
			ownCouncilGuid = response.body.councilGuid;
		});

		testSignedIn("getRecharterFees", () => ({
			path: { organizationGuid: ownCouncilGuid },
		}));

		test.each([
			[400, unknownGuid],
			[403, councilGuid],
		])("%i", async (status, guid) => {
			const response = await request("getRecharterFees", {
				token,
				path: { organizationGuid: guid },
			});
			expect(response).toMatchSpec(status);
		});
	});

	describe("one sub-unit", () => {
		describe("getUnitYouthRoster", () => {
			test("200", async () => {
				const subUnits = await request<{ subUnitId: number }[]>(
					"listSubUnits",
					{
						token,
						path: { organizationGuid },
					},
				);
				expect(subUnits).toMatchSpec(200);
				const { subUnitId } = first(subUnits.body, "patrol or den");
				const response = await request("getUnitYouthRoster", {
					token,
					path: { organizationGuid },
					query: { subUnitId },
				});
				expect(response).toMatchSpec(200);
			});
		});
	});

	describe("activities", () => {
		const query = { page: 1, perPage: 100 };
		const filters = { includeActivities: "both", startDate: "2016-01-01" };

		describe("listActivities", () => {
			testSignedIn("listActivities", () => ({
				query,
				body: { ...filters, hostOrganizationGuid: organizationGuid },
			}));

			test.each([
				[400, "notaguid"],
				[403, otherUnitGuid],
				[404, unknownGuid],
			])("%i", async (status, hostOrganizationGuid) => {
				const response = await request("listActivities", {
					token,
					query,
					body: { ...filters, hostOrganizationGuid },
				});
				expect(response).toMatchSpec(status);
			});

			test("415", async () => {
				const response = await request("listActivities", {
					token,
					headers: { "Content-Type": "application/x-www-form-urlencoded" },
					query,
					body: { ...filters, hostOrganizationGuid: organizationGuid },
				});
				expect(response).toMatchSpec(415);
			});
		});

		describe("getActivity", () => {
			let activityId: number;

			beforeAll(async () => {
				const response = await request<{ activities: { id: number }[] }>(
					"listActivities",
					{
						token,
						query: { page: 1, perPage: 1 },
						body: { ...filters, hostOrganizationGuid: organizationGuid },
					},
				);
				expect(response).toMatchSpec(200);
				activityId = first(response.body.activities, "activity").id;
			});

			testSignedIn("getActivity", () => ({ path: { activityId } }));

			test.each([
				[400, "abc"],
				[403, otherActivityId],
				[404, 999999999],
			])("%i", async (status, id) => {
				const response = await request("getActivity", {
					token,
					path: { activityId: id },
				});
				expect(response).toMatchSpec(status);
			});
		});
	});

	describe("listAdvancementsReadyToAward", () => {
		const everything = { query: { advancementType: "all" }, body: [] };

		testSignedIn("listAdvancementsReadyToAward", () => ({
			path: { organizationGuid },
			...everything,
		}));

		test("400", async () => {
			const response = await request("listAdvancementsReadyToAward", {
				token,
				path: { organizationGuid: "notaguid" },
				...everything,
			});
			expect(response).toMatchSpec(400);
		});

		test("403", async () => {
			const response = await request("listAdvancementsReadyToAward", {
				token,
				path: { organizationGuid: otherUnitGuid },
				...everything,
			});
			expect(response).toMatchSpec(403);
		});

		test("404", async () => {
			const response = await request("listAdvancementsReadyToAward", {
				token,
				path: { organizationGuid: unknownGuid },
				...everything,
			});
			expect(response).toMatchSpec(404);
		});

		test("415", async () => {
			const response = await request("listAdvancementsReadyToAward", {
				token,
				headers: { "Content-Type": "application/x-www-form-urlencoded" },
				path: { organizationGuid },
				...everything,
			});
			expect(response).toMatchSpec(415);
		});
	});

	describe("youth advancement", () => {
		type Youth = {
			memberId: number | string;
			sbUserId: number;
			personGuid: string;
		};
		let youths: Youth[];
		let memberId: string;

		beforeAll(async () => {
			const response = await request<{ members: Youth[] }>(
				"listOrganizationYouths",
				{ token, path: { organizationGuid }, body: {} },
			);
			expect(response).toMatchSpec(200);
			youths = response.body.members;
			// Every member at once, for the widest range of progress
			memberId = youths.map((youth) => youth.memberId).join(",");
		});

		describe("listYouthCounselors", () => {
			testSignedIn("listYouthCounselors", () => ({
				body: { youthMemberId: youths.map((youth) => Number(youth.memberId)) },
			}));

			test("400", async () => {
				const response = await request("listYouthCounselors", {
					token,
					body: { youthMemberId: [] },
				});
				expect(response).toMatchSpec(400);
			});

			test("415", async () => {
				const response = await request("listYouthCounselors", {
					token,
					headers: { "Content-Type": "application/x-www-form-urlencoded" },
					body: { youthMemberId: [ownMemberId] },
				});
				expect(response).toMatchSpec(415);
			});
		});

		describe.each([
			{
				operationId: "listMemberAdventureRequirements",
				advancement: { adventureId: 60 },
				unknown: { adventureId: unknownId },
			},
			{
				operationId: "listMemberAwardRequirements",
				advancement: { awardId: 97 },
				unknown: { awardId: unknownId },
			},
			{
				operationId: "listMemberMeritBadgeRequirements",
				advancement: { meritBadgeId: 3 },
				unknown: { meritBadgeId: unknownId },
			},
			{
				operationId: "listMemberRankRequirements",
				advancement: { rankId: 2 },
			},
		])("$operationId", ({ operationId, advancement, unknown }) => {
			testSignedIn(operationId, () => ({
				path: { organizationGuid, ...advancement },
				query: { memberId },
			}));

			test("400", async () => {
				const response = await request(operationId, {
					token,
					path: { organizationGuid, ...advancement },
					query: { memberId: "abc" },
				});
				expect(response).toMatchSpec(400);
			});

			test("403", async () => {
				const response = await request(operationId, {
					token,
					path: { organizationGuid: otherUnitGuid, ...advancement },
					query: { memberId },
				});
				expect(response).toMatchSpec(403);
			});

			test("404", async () => {
				// An unknown rank is a 400, and only a district is a 404
				const path = unknown
					? { organizationGuid, ...unknown }
					: { organizationGuid: await findDistrictGuid(), ...advancement };
				const response = await request(operationId, {
					token,
					path,
					query: { memberId },
				});
				expect(response).toMatchSpec(404);
			});
		});

		describe("getUserActivitySummary", () => {
			testSignedIn("getUserActivitySummary", () => ({
				path: { userId: first(youths, "youth").sbUserId },
			}));

			test.each([
				[400, "abc"],
				[403, otherUserId],
			])("%i", async (status, userId) => {
				const response = await request("getUserActivitySummary", {
					token,
					path: { userId },
				});
				expect(response).toMatchSpec(status);
			});
		});

		describe.each(["getYouthProtectionTraining", "listRelationships"])(
			"%s",
			(operationId) => {
				testSignedIn(operationId, () => ({
					path: { personGuid: first(youths, "youth").personGuid },
				}));

				test.each([
					[400, "notaguid"],
					[404, unknownGuid],
				])("%i", async (status, personGuid) => {
					const response = await request(operationId, {
						token,
						path: { personGuid },
					});
					expect(response).toMatchSpec(status);
				});

				test("403", async () => {
					const { personGuid } = await findOtherLeader();
					const response = await request(operationId, {
						token,
						path: { personGuid },
					});
					expect(response).toMatchSpec(403);
				});
			},
		);

		describe.each([
			"listLeadershipPositionHistory",
			"listYouthAdventures",
			"listYouthAwards",
			"listYouthMeritBadges",
			"listYouthRanks",
		])("%s", (operationId) => {
			testSignedIn(operationId, () => ({
				path: { userId: first(youths, "youth").sbUserId },
			}));

			test.each([
				[400, "abc"],
				[403, otherUserId],
				[404, unknownUserId],
			])("%i", async (status, userId) => {
				const response = await request(operationId, {
					token,
					path: { userId },
				});
				expect(response).toMatchSpec(status);
			});
		});

		/** Finds a youth whose list has anything in it, and returns the list */
		async function findYouth<Body>(
			operationId: string,
			hasAny: (body: Body) => boolean,
		) {
			for (const { sbUserId } of youths) {
				const response = await request<Body>(operationId, {
					token,
					path: { userId: sbUserId },
				});
				expect(response).toMatchSpec(200);
				if (hasAny(response.body)) {
					return { userId: sbUserId, body: response.body };
				}
			}
			throw new Error(`No youth has anything in ${operationId}`);
		}

		describe("one adventure", () => {
			let path: { userId: number; adventureId: number };

			beforeAll(async () => {
				const { userId, body } = await findYouth<{ adventureId: number }[]>(
					"listYouthAdventures",
					(adventures) => adventures.length > 0,
				);
				path = { userId, adventureId: first(body, "adventure").adventureId };
			});

			describe.each(["getYouthAdventure", "getYouthAdventureRequirements"])(
				"%s",
				(operationId) => {
					testAdvancement(operationId, () => path);

					test("404", async () => {
						const response = await request(operationId, {
							token,
							path: { ...path, adventureId: unknownId },
						});
						expect(response).toMatchSpec(404);
					});
				},
			);
		});

		describe("one award", () => {
			let path: { userId: number; awardId: number };

			beforeAll(async () => {
				const { userId, body } = await findYouth<{ awardId: number }[]>(
					"listYouthAwards",
					(awards) => awards.length > 0,
				);
				path = { userId, awardId: first(body, "award").awardId };
			});

			describe("getYouthAward", () => {
				testAdvancement("getYouthAward", () => path);
			});

			describe("getYouthAwardRequirements", () => {
				testAdvancement("getYouthAwardRequirements", () => path);

				test("404", async () => {
					const response = await request("getYouthAwardRequirements", {
						token,
						path: { ...path, awardId: unknownId },
					});
					expect(response).toMatchSpec(404);
				});
			});
		});

		describe("one merit badge", () => {
			let path: { userId: number; meritBadgeId: number };

			beforeAll(async () => {
				const { userId, body } = await findYouth<{ id: number }[]>(
					"listYouthMeritBadges",
					(meritBadges) => meritBadges.length > 0,
				);
				path = { userId, meritBadgeId: first(body, "merit badge").id };
			});

			describe.each(["getYouthMeritBadge", "getYouthMeritBadgeRequirements"])(
				"%s",
				(operationId) => {
					testAdvancement(operationId, () => path);

					test("404", async () => {
						const response = await request(operationId, {
							token,
							path: { ...path, meritBadgeId: unknownId },
						});
						expect(response).toMatchSpec(404);
					});
				},
			);
		});

		describe("listAdvancementComments", () => {
			let userId: number;
			let body: { advancementType: string; advancementId: number };

			beforeAll(async () => {
				const { userId: rankUserId, body: rankList } = await findYouth<{
					program: { ranks: { id: number }[] }[];
				}>("listYouthRanks", ({ program }) => program.length > 0);
				const ranks = rankList.program.flatMap((program) => program.ranks);
				userId = rankUserId;
				body = {
					advancementType: "ranks",
					advancementId: first(ranks, "rank").id,
				};
			});

			testSignedIn("listAdvancementComments", () => ({
				path: { userId },
				body,
			}));

			test.each([
				[400, "abc"],
				[404, unknownUserId],
			])("%i", async (status, id) => {
				const response = await request("listAdvancementComments", {
					token,
					path: { userId: id },
					body,
				});
				expect(response).toMatchSpec(status);
			});

			test("415", async () => {
				const response = await request("listAdvancementComments", {
					token,
					headers: { "Content-Type": "application/x-www-form-urlencoded" },
					path: { userId },
					body,
				});
				expect(response).toMatchSpec(415);
			});
		});

		describe("getYouthRankRequirements", () => {
			let path: { userId: number; rankId: number };

			beforeAll(async () => {
				const { userId, body } = await findYouth<{
					program: { ranks: { id: number }[] }[];
				}>("listYouthRanks", ({ program }) => program.length > 0);
				const ranks = body.program.flatMap((program) => program.ranks);
				path = { userId, rankId: first(ranks, "rank").id };
			});

			testAdvancement("getYouthRankRequirements", () => path);

			test("404", async () => {
				const response = await request("getYouthRankRequirements", {
					token,
					path: { ...path, rankId: unknownId },
				});
				expect(response).toMatchSpec(404);
			});
		});
	});

	describe("getEagleInformation", () => {
		testSignedIn("getEagleInformation", () => ({
			path: { personGuid: ownPersonGuid },
		}));

		test.each([
			[400, "notaguid"],
			[404, unknownGuid],
		])("%i", async (status, personGuid) => {
			const response = await request("getEagleInformation", {
				token,
				path: { personGuid },
			});
			expect(response).toMatchSpec(status);
		});
	});

	describe("getPersonGuid", () => {
		testSignedIn("getPersonGuid", () => ({ path: { memberId: ownMemberId } }));

		test.each([
			[400, "abc"],
			[404, unknownUserId],
		])("%i", async (status, id) => {
			const response = await request("getPersonGuid", {
				token,
				path: { memberId: id },
			});
			expect(response).toMatchSpec(status);
		});

		test("403", async () => {
			const { memberId } = await findOtherLeader();
			const response = await request("getPersonGuid", {
				token,
				path: { memberId },
			});
			expect(response).toMatchSpec(403);
		});
	});

	describe.each([
		["getPersonProfile", "notaguid"],
		["listHeldPositions", "notaguid"],
		["listPersonRenewalOrders", "notaguid"],
		["listRenewalRelationships", "notaguid"],
		["listSubscriptions", "notaguid"],
		// Also takes a member ID, and text that isn't a number causes a 500
		["listTrainedPositions", 99999999999],
	])("%s", (operationId, invalidId) => {
		testSignedIn(operationId, () => ({ path: { personGuid: ownPersonGuid } }));

		test.each([
			[400, invalidId],
			[404, unknownGuid],
		])("%i", async (status, id) => {
			const response = await request(operationId, {
				token,
				path: { personGuid: id },
			});
			expect(response).toMatchSpec(status);
		});

		test("403", async () => {
			const { personGuid } = await findOtherLeader();
			const response = await request(operationId, {
				token,
				path: { personGuid },
			});
			expect(response).toMatchSpec(403);
		});
	});

	describe("by user ID", () => {
		let ownUserId: number;

		beforeAll(async () => {
			const response = await request<{ profile: { userId: number } }>(
				"getPersonProfileV2",
				{ token, path: { personId: ownPersonGuid } },
			);
			ownUserId = response.body.profile.userId;
		});

		describe("getPersonProfileV2", () => {
			testSignedIn("getPersonProfileV2", () => ({
				path: { personId: ownPersonGuid },
			}));

			test("200", async () => {
				const response = await request("getPersonProfileV2", {
					token,
					path: { personId: ownUserId },
				});
				expect(response).toMatchSpec(200);
			});

			test.each([
				[400, "notaguid"],
				[404, unknownGuid],
				[404, unknownUserId],
			])("%i", async (status, personId) => {
				const response = await request("getPersonProfileV2", {
					token,
					path: { personId },
				});
				expect(response).toMatchSpec(status);
			});

			test("403", async () => {
				const { personGuid } = await findOtherLeader();
				const response = await request("getPersonProfileV2", {
					token,
					path: { personId: personGuid },
				});
				expect(response).toMatchSpec(403);
			});
		});

		describe("listUserCalendars", () => {
			testSignedIn("listUserCalendars", () => ({
				path: { userId: ownUserId },
			}));

			test.each([
				[400, "abc"],
				[403, unknownUserId],
			])("%i", async (status, userId) => {
				const response = await request("listUserCalendars", {
					token,
					path: { userId },
				});
				expect(response).toMatchSpec(status);
			});
		});

		describe("listScouts", () => {
			testSignedIn("listScouts", () => ({ path: { userId: ownUserId } }));

			test.each([
				[400, "abc"],
				[403, otherUserId],
				[404, unknownUserId],
			])("%i", async (status, userId) => {
				const response = await request("listScouts", {
					token,
					path: { userId },
				});
				expect(response).toMatchSpec(status);
			});
		});
	});

	describe.each([
		["listCompletedTrainings", {}],
		["listMembershipRegistrations", { status: ["all"] }],
		["listPositionTrainingRequirements", {}],
	])("%s", (operationId, body) => {
		testSignedIn(operationId, () => ({
			path: { personGuid: ownPersonGuid },
			body,
		}));

		test.each([
			[400, "notaguid"],
			[404, unknownGuid],
		])("%i", async (status, personGuid) => {
			const response = await request(operationId, {
				token,
				path: { personGuid },
				body,
			});
			expect(response).toMatchSpec(status);
		});

		test("415", async () => {
			const response = await request(operationId, {
				token,
				headers: { "Content-Type": "application/x-www-form-urlencoded" },
				path: { personGuid: ownPersonGuid },
				body,
			});
			expect(response).toMatchSpec(415);
		});
	});

	describe("listMembershipRegistrations", () => {
		test("403", async () => {
			const { personGuid } = await findOtherLeader();
			const response = await request("listMembershipRegistrations", {
				token,
				path: { personGuid },
				body: {},
			});
			expect(response).toMatchSpec(403);
		});
	});

	describe("listToolkits", () => {
		testSignedIn("listToolkits", () => ({
			path: { personGuid: ownPersonGuid },
		}));

		test("403", async () => {
			const response = await request("listToolkits", {
				token,
				path: { personGuid: unknownGuid },
			});
			expect(response).toMatchSpec(403);
		});
	});

	describe("listTools", () => {
		testSignedIn("listTools", () => ({
			path: { personGuid: ownPersonGuid, organizationGuid },
		}));

		test("400", async () => {
			const response = await request("listTools", {
				token,
				path: { personGuid: ownPersonGuid, organizationGuid: "notaguid" },
			});
			expect(response).toMatchSpec(400);
		});

		test("403", async () => {
			const response = await request("listTools", {
				token,
				path: { personGuid: unknownGuid, organizationGuid },
			});
			expect(response).toMatchSpec(403);
		});
	});

	describe("listMemberIds", () => {
		testSignedIn("listMemberIds", () => ({}));
	});

	describe("calendar", () => {
		const period = { fromDate: "2026-01-01", toDate: "2026-12-31" };
		let unitId: number;
		let eventId: number;

		beforeAll(async () => {
			const unit = await request<{ sbOrganizationId: number }>(
				"getOrganizationProfile",
				{ path: { organizationGuid } },
			);
			unitId = unit.body.sbOrganizationId;
			const events = await request<{ id: number }[]>("listCalendarEvents", {
				token,
				body: { unitId, ...period },
			});
			eventId = first(events.body, "event on the unit's 2026 calendar").id;
		});

		describe("listCalendarEvents", () => {
			testSignedIn("listCalendarEvents", () => ({
				body: { unitId, ...period },
			}));

			test.each([
				[400, {}],
				[404, { unitId: unknownUserId }],
				[422, { invitedUserId: unknownUserId }],
			])("%i", async (status, filter) => {
				const response = await request("listCalendarEvents", {
					token,
					body: { ...filter, ...period },
				});
				expect(response).toMatchSpec(status);
			});

			test("415", async () => {
				const response = await request("listCalendarEvents", {
					token,
					headers: { "Content-Type": "application/x-www-form-urlencoded" },
					body: { unitId, ...period },
				});
				expect(response).toMatchSpec(415);
			});
		});

		describe.each([
			"getCalendarEvent",
			"listEventGuests",
			"listEventRequirements",
		])("%s", (operationId) => {
			testSignedIn(operationId, () => ({ path: { eventId } }));

			test.each([
				[400, "abc"],
				[404, unknownUserId],
			])("%i", async (status, id) => {
				const response = await request(operationId, {
					token,
					path: { eventId: id },
				});
				expect(response).toMatchSpec(status);
			});
		});

		describe("listEventComments", () => {
			testSignedIn("listEventComments", () => ({
				body: { calendarEventId: eventId },
			}));

			test("400", async () => {
				const response = await request("listEventComments", {
					token,
					body: { calendarEventId: "abc" },
				});
				expect(response).toMatchSpec(400);
			});

			test("415", async () => {
				const response = await request("listEventComments", {
					token,
					headers: { "Content-Type": "application/x-www-form-urlencoded" },
					body: { calendarEventId: eventId },
				});
				expect(response).toMatchSpec(415);
			});
		});
	});

	describe("announcements", () => {
		const query = {
			communicationType: "Announcement",
			fromDate: "2020-01-01T00:00:00",
			toDate: "2030-01-01T00:00:00",
			status: "all",
			page: 1,
			perPage: 100,
			everyChildOrganization: "true",
		};
		let eventGuid: string;

		beforeAll(async () => {
			const response = await request<{ events: { eventGuid: string }[] }>(
				"listAnnouncements",
				{ token, query: { ...query, organizationGuid } },
			);
			eventGuid = first(response.body.events, "announcement").eventGuid;
		});

		describe("listAnnouncements", () => {
			testSignedIn("listAnnouncements", () => ({
				query: { ...query, organizationGuid },
			}));

			test.each([
				[400, "notaguid"],
				[404, unknownGuid],
			])("%i", async (status, guid) => {
				const response = await request("listAnnouncements", {
					token,
					query: { ...query, organizationGuid: guid },
				});
				expect(response).toMatchSpec(status);
			});
		});

		describe("getAnnouncement", () => {
			testSignedIn("getAnnouncement", () => ({ path: { eventGuid } }));

			test.each([
				[400, "notaguid"],
				[404, unknownGuid],
			])("%i", async (status, guid) => {
				const response = await request("getAnnouncement", {
					token,
					path: { eventGuid: guid },
				});
				expect(response).toMatchSpec(status);
			});
		});
	});

	describe("listRoles", () => {
		testSignedIn("listRoles", () => ({
			path: { personGuid: ownPersonGuid },
			query: { includeScoutbookRoles: "true" },
		}));

		test("400", async () => {
			const response = await request("listRoles", {
				token,
				path: { personGuid: ownPersonGuid },
				...unknownStatus,
			});
			expect(response).toMatchSpec(400);
		});

		test("403", async () => {
			const response = await request("listRoles", {
				token,
				path: { personGuid: unknownGuid },
			});
			expect(response).toMatchSpec(403);
		});
	});

	describe("one unit", () => {
		describe("getCommissionerDashboard", () => {
			test("200", async () => {
				const response = await request("getCommissionerDashboard", {
					token,
					path: { organizationGuid },
				});
				expect(response).toMatchSpec(200);
			});
		});
	});

	describe("listUnitLastContacts", () => {
		let districtGuid: string;

		beforeAll(async () => {
			districtGuid = await findDistrictGuid();
		});

		testSignedIn("listUnitLastContacts", () => ({
			path: { organizationGuid: districtGuid },
		}));

		test.each([
			[400, "notaguid"],
			[404, unknownGuid],
		])("%i", async (status, guid) => {
			const response = await request("listUnitLastContacts", {
				token,
				path: { organizationGuid: guid },
			});
			expect(response).toMatchSpec(status);
		});
	});

	describe("listUnitCommissionerCounts", () => {
		testSignedIn("listUnitCommissionerCounts", () => ({
			path: { organizationGuid: councilGuid },
		}));

		test("400", async () => {
			const response = await request("listUnitCommissionerCounts", {
				token,
				path: { organizationGuid: otherUnitGuid },
			});
			expect(response).toMatchSpec(400);
		});
	});

	describe("listUnitHealthManualEntries", () => {
		testSignedIn("listUnitHealthManualEntries", () => ({
			path: { organizationGuid },
		}));

		test("400", async () => {
			const response = await request("listUnitHealthManualEntries", {
				token,
				path: { organizationGuid: await findDistrictGuid() },
			});
			expect(response).toMatchSpec(400);
		});

		test("403", async () => {
			const response = await request("listUnitHealthManualEntries", {
				token,
				path: { organizationGuid: otherUnitGuid },
			});
			expect(response).toMatchSpec(403);
		});
	});

	describe("getRoundtable", () => {
		let roundtableGuid: string;

		beforeAll(async () => {
			const response = await request<{
				roundtables: { roundtableGuid: string }[];
			}>("listRoundtables", { token, path: { organizationGuid: councilGuid } });
			expect(response).toMatchSpec(200);
			roundtableGuid = first(
				response.body.roundtables,
				"roundtable",
			).roundtableGuid;
		});

		testSignedIn("getRoundtable", () => ({ path: { roundtableGuid } }));

		test("400", async () => {
			const response = await request("getRoundtable", {
				token,
				path: { roundtableGuid: unknownGuid },
			});
			expect(response).toMatchSpec(400);
		});
	});

	describe("listAssignedUnits", () => {
		let personGuid: string;

		beforeAll(async () => {
			const response = await request<{
				assignedCommissioners: { personGuid: string }[];
			}>("listUnitCommissioners", { token, path: { organizationGuid } });
			expect(response).toMatchSpec(200);
			personGuid = first(
				response.body.assignedCommissioners,
				"unit commissioner",
			).personGuid;
		});

		testSignedIn("listAssignedUnits", () => ({ path: { personGuid } }));

		test("400", async () => {
			const response = await request("listAssignedUnits", {
				token,
				path: { personGuid: "notaguid" },
			});
			expect(response).toMatchSpec(400);
		});
	});

	describe("listAssessmentQuestions", () => {
		const query = { unitTypeId: 2, year: 2026 };

		testSignedIn("listAssessmentQuestions", () => ({ query }));

		test("400", async () => {
			const response = await request("listAssessmentQuestions", {
				token,
				query: { ...query, unitTypeId: "abc" },
			});
			expect(response).toMatchSpec(400);
		});
	});

	describe("listAssessmentAnswerOptions", () => {
		testSignedIn("listAssessmentAnswerOptions", () => ({
			path: { questionId: 5 },
		}));

		test("400", async () => {
			const response = await request("listAssessmentAnswerOptions", {
				token,
				path: { questionId: "abc" },
			});
			expect(response).toMatchSpec(400);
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
