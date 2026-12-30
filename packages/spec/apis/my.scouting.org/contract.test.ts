import { describe, expect, test } from "vitest";

import { createRequest } from "../../testing/request.ts";

const request = createRequest("my.scouting.org");

// Lists that take no parameters and have no error responses
describe.each([
	"getDiscountCodeSettings",
	"getLapsePeriod",
	"getMembershipRenewalPeriod",
	"getUnitRenewalPeriod",
	"listAcceptedGenders",
	"listActivityCategories",
	"listActivityCollaborativeOrganizations",
	"listActivityTypes",
	"listActivityValueTypes",
	"listAddressTypes",
	"listAdvancementMeetingContentTypes",
	"listAdvancementMeetingSections",
	"listAdvancementMeetingStatuses",
	"listAdvancementMeetingTypes",
	"listAdvancementPermissions",
	"listAdvancementPrograms",
	"listAdvancementRelationships",
	"listAdvancementStatuses",
	"listAdvancementTypes",
	"listAdvancementUnitTypes",
	"listAkelaMeritBadges",
	"listAkelaRanks",
	"listAlumniLocalAwards",
	"listAlumniPrivacySettings",
	"listAlumniSubscriptionTopics",
	"listApplicantShirtSizes",
	"listApplicationGrades",
	"listApplicationPaymentTypes",
	"listApplicationQuestions",
	"listApplicationSources",
	"listApplicationStatuses",
	"listApplicationTypes",
	"listBackgroundCheckVendors",
	"listBatchApplicationMemberTypes",
	"listBatchApplicationStatuses",
	"listBatchApplicationTypes",
	"listBouncedMailErrors",
	"listBoysLifeTypes",
	"listBusinessMonths",
	"listCalendarDemographics",
	"listCalendarEventTypes",
	"listCommentObjectTypes",
	"listCommunicationClassifications",
	"listCommunicationTypes",
	"listCommunityOrganizationCategories",
	"listCommunityOrganizationEntities",
	"listCommunityOrganizationOccupations",
	"listCommunityOrganizationTypes",
	"listConnectionPermissions",
	"listCouncilAcceptedGenders",
	"listCouncilFeeTypes",
	"listCouncilStructureTypes",
	"listCounselorAvailabilities",
	"listCountries",
	"listDenTypes",
	"listEagleExtensionTypes",
	"listEmployers",
	"listEntitySourceTypes",
	"listEthnicities",
	"listExtendedProfileFields",
	"listFeatureFlags",
	"listGenders",
	"listGrades",
	"listGroupTypes",
	"listHandicaps",
	"listIndustries",
	"listLeadHeardAbouts",
	"listLeadSources",
	"listLeadStatuses",
	"listLeadTypes",
	"listMaritalStatuses",
	"listMeetingFrequencies",
	"listMeetingRecurrences",
	"listMembershipOccupations",
	"listMembershipPaymentTypes",
	"listMergeApprovalSources",
	"listMeritBadgeCategories",
	"listMeritBadgeUploadStatuses",
	"listMfaMethods",
	"listMobilePhoneCarriers",
	"listNameSuffixes",
	"listOccupationTypes",
	"listOccupations",
	"listOrderSources",
	"listOrderStatuses",
	"listOrderTypes",
	"listOrganizationEntityTypes",
	"listOrganizationTypes",
	"listPaidStatuses",
	"listParentRequestInitiators",
	"listParentRequestStatuses",
	"listParentShirtSizes",
	"listPaymentGatewayStatuses",
	"listPaymentGateways",
	"listPaymentLogTypes",
	"listPhoneCountryCodes",
	"listPositionExtendedAccessLevels",
	"listPositionRequirementTypes",
	"listPositionRequirements",
	"listProductCategories",
	"listProductCouncilFeeTypes",
	"listProductTransactionTypes",
	"listProgramTypes",
	"listPromoAmountTypes",
	"listPromoProductFeeCodes",
	"listPromoProductPrograms",
	"listPromoProductTypes",
	"listPurchaseOrderStatuses",
	"listRanks",
	"listReassignReasons",
	"listRecipientTypes",
	"listReciprocalRelationships",
	"listRegistrationStatuses",
	"listRegistrationTerms",
	"listRelationshipTypes",
	"listReligions",
	"listReminderSchedules",
	"listRenewalOptoutReasons",
	"listRenewalTypes",
	"listRsvpCodes",
	"listSchoolTypes",
	"listSecurityQuestions",
	"listSocialMediaTypes",
	"listSpecialNeeds",
	"listStates",
	"listStatusReasons",
	"listStemPaymentMethods",
	"listStemProgramTypes",
	"listSubscriptionTopics",
	"listSwimmingClassifications",
	"listTitlePrefixes",
	"listTitleSuffixes",
	"listTrainingCourseTypes",
	"listTrainingDeliveryMethods",
	"listUnitAffiliations",
	"listUnitPinMeetingFrequencies",
	"listUnitSpecialInterestTypes",
	"listUnitSubtypes",
	"listUnitTimezones",
	"listUnitTypes",
	"listUnitValidations",
	"listVendors",
])("%s", (operationId) => {
	test("200", async () => {
		const response = await request(operationId);
		expect(response).toMatchSpec(200);
	});
});

// Lists that reject unknown or invalid query parameters
describe.each([
	{ operationId: "listAdultAwards", badQuery: { include: "bogus" } },
	{ operationId: "listAdvancementPositions", badQuery: { id: 1 } },
	{
		operationId: "listCouncilRequirements",
		badQuery: { councilGuid: "notaguid" },
	},
	{ operationId: "listLeadershipPositions", badQuery: { unitTypeId: 99 } },
	{ operationId: "listMembershipPositions", badQuery: { id: "bogus" } },
	{
		operationId: "listNonTraditionalPaymentMerchantTypes",
		badQuery: { status: "bogus" },
	},
	{ operationId: "listPaymentMerchantTypes", badQuery: { status: "bogus" } },
	{ operationId: "listPrograms", badQuery: { id: 30 } },
	{ operationId: "listProgramTrainingCourses", badQuery: { programId: 99 } },
	{ operationId: "listTrainingCourses", badQuery: { typeId: 99 } },
])("$operationId", ({ operationId, badQuery }) => {
	test("200", async () => {
		const response = await request(operationId);
		expect(response).toMatchSpec(200);
	});

	test("400", async () => {
		const response = await request(operationId, { query: badQuery });
		expect(response).toMatchSpec(400);
	});
});

// Lists that return one page at a time
describe.each([
	"listConcentrations",
	"listCouncilZipCodes",
	"listLogos",
	"listSchools",
])("%s", (operationId) => {
	test.each([
		[200, {}],
		[206, { Range: "lookups=0-1" }],
		[416, { Range: "lookups=1" }],
	])("%i", async (status, headers) => {
		const response = await request(operationId, { headers });
		expect(response).toMatchSpec(status);
	});
});

describe("listCouncilZipCodes", () => {
	test("400", async () => {
		const response = await request("listCouncilZipCodes", {
			query: { zipCode: "abcde" },
		});
		expect(response).toMatchSpec(400);
	});
});
