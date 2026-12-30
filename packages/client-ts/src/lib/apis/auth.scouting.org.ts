import {
	createClient,
	createConfig,
} from "../../generated/auth.scouting.org/client/index.js";
import { Sdk } from "../../generated/auth.scouting.org/index.js";
import { skipResponseChecks } from "../strict.js";
import type { SdkConfig } from "../types.js";

export * from "../../generated/auth.scouting.org/index.js";
export type { SdkConfig };

// The API rejects requests without a version in Accept, and each endpoint
// answers on only one version. See the quirks in the spec's info.description.
const versionOneUrls = new Set([
	"/api/users/auth/refresh",
	"/api/users/self_{guid}/sessions/status",
]);

export function createSdk(config: SdkConfig = {}) {
	const client = createClient(
		createConfig({
			baseUrl: config.baseUrl ?? "https://auth.scouting.org",
			auth: config.token,
			fetch: config.fetch,
			headers: { Accept: "application/json; version=2" },
		}),
	);
	client.interceptors.request.use((request, options) => {
		if (versionOneUrls.has(options.url)) {
			request.headers.set("Accept", "application/json; version=1");
		}
		return request;
	});
	if (!config.strict) skipResponseChecks(client);
	return new Sdk({ client });
}
