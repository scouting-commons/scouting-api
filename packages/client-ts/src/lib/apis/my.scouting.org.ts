import {
	createClient,
	createConfig,
} from "../../generated/my.scouting.org/client/index.js";
import { Sdk } from "../../generated/my.scouting.org/index.js";
import { skipResponseChecks } from "../strict.js";
import type { SdkConfig } from "../types.js";

export * from "../../generated/my.scouting.org/index.js";
export type { SdkConfig };

export function createSdk(config: SdkConfig = {}) {
	const client = createClient(
		createConfig({
			baseUrl: config.baseUrl ?? "https://my.scouting.org",
			auth: config.token,
			fetch: config.fetch,
		}),
	);
	if (!config.strict) skipResponseChecks(client);
	return new Sdk({ client });
}
