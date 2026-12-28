import {
	createClient,
	createConfig,
} from "../../generated/scoutconnect-api.scouting.org/client/index.js";
import { Sdk } from "../../generated/scoutconnect-api.scouting.org/index.js";
import { limitConcurrency } from "../limit.js";
import { retryTransient } from "../retry.js";
import { skipResponseChecks } from "../strict.js";
import type { SdkConfig } from "../types.js";

export * from "../../generated/scoutconnect-api.scouting.org/index.js";
export type { SdkConfig };

// Requests in flight at once
const maxInFlight = 16;

export function createSdk(config: SdkConfig = {}) {
	const client = createClient(
		createConfig({
			baseUrl: config.baseUrl ?? "https://scoutconnect-api.scouting.org",
			auth: config.token,
			// The API refuses or drops requests when busy, more of them the more
			// arrive at once. See the quirks in the spec's info.description.
			fetch: retryTransient(
				limitConcurrency(config.fetch ?? fetch, maxInFlight),
			),
			// The API rejects the default User-Agent of Node's fetch. See the
			// quirks in the spec's info.description.
			headers: { "User-Agent": "scouting-api" },
		}),
	);
	if (!config.strict) skipResponseChecks(client);
	return new Sdk({ client });
}
