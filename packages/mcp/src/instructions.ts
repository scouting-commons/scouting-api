const signedInInstructions = `The user is signed in, and results depend on the positions they hold.
- For the units they manage, call scoutConnect_listManagedUnits. A unit's \`organizationGuid\` works as the unit's ID in both the api_ and scoutConnect_ tools.
- A 403 usually means their account has no access to that record, or it doesn't exist.
- Rosters, applications, and leads hold personal details, often about children. Fetch and show only what the user's question needs.`;

const signedOutInstructions = `The user isn't signed in, so the tools for accounts, rosters, and unit management are missing. If they ask for one of those, tell them to add their my.scouting.org login: the extension's settings in Claude Desktop, or the SCOUTING_USERNAME and SCOUTING_PASSWORD environment variables in other clients.`;

// Covers only what no single tool's description can. Details of one endpoint
// belong in its spec.
export function createInstructions(signedIn: boolean): string {
	return `Looks up Scouting America data: advancement requirements (ranks, merit badges, Cub Scout adventures, and awards), councils and units, and, when signed in, the user's own account and the units they manage.

Made by Scouting Commons, an unofficial community project not affiliated with Scouting America. Runs on the user's machine and calls Scouting America directly, so Scouting Commons sees no data or credentials.

Every tool only reads. None can submit, approve, or change anything.

Most tools take an ID that another tool returns. Look it up, and never guess one.
- For requirements, list the ranks, merit badges, adventures, or awards to get the \`id\`, then get its requirements.
- To find a unit, call scoutConnect_searchOrganizations with a ZIP code.

When a tool has a V2 version, prefer it.

${signedIn ? signedInInstructions : signedOutInstructions}

Setup and sign-in help: https://scouting-commons.github.io/scouting-api/mcp/
Report wrong or missing data: https://github.com/scouting-commons/scouting-api/issues`;
}
