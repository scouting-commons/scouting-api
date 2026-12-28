import {
	createClient,
	createConfig,
} from "../../generated/api.scouting.org/client/index.js";
import { Sdk } from "../../generated/api.scouting.org/index.js";
import { limitConcurrency } from "../limit.js";
import { retryTransient } from "../retry.js";
import { skipResponseChecks } from "../strict.js";
import type { SdkConfig } from "../types.js";

export * from "../../generated/api.scouting.org/index.js";
export type { SdkConfig };

// Requests in flight at once
const maxInFlight = 16;

export function createSdk(config: SdkConfig = {}) {
	const client = createClient(
		createConfig({
			baseUrl: config.baseUrl ?? "https://api.scouting.org",
			auth: config.token,
			// The API answers some requests with a 502 when many arrive at once. See
			// the quirks in the spec's info.description.
			fetch: retryTransient(
				limitConcurrency(config.fetch ?? fetch, maxInFlight),
			),
			// Some list endpoints ignore query filters without this header. See
			// the quirks in the spec's info.description.
			headers: { "Cache-Control": "no-cache" },
		}),
	);
	if (!config.strict) skipResponseChecks(client);
	return new Sdk({ client });
}
