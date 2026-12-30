import { createSdk as createApiSdk } from "./lib/apis/api.scouting.org.js";
import { createSdk as createAuthSdk } from "./lib/apis/auth.scouting.org.js";
import { createSdk as createMyScoutingSdk } from "./lib/apis/my.scouting.org.js";
import { createSdk as createScoutConnectSdk } from "./lib/apis/scoutconnect-api.scouting.org.js";
import { createSession } from "./lib/session.js";
import type { ScoutingClientConfig } from "./lib/types.js";

export * as api from "./lib/apis/api.scouting.org.js";
export * as auth from "./lib/apis/auth.scouting.org.js";
export * as myScouting from "./lib/apis/my.scouting.org.js";
export * as scoutConnect from "./lib/apis/scoutconnect-api.scouting.org.js";

export type { ScoutingClientConfig };
export type ScoutingClient = ReturnType<typeof createScoutingClient>;

/** initialize an api client */
export function createScoutingClient(config: ScoutingClientConfig) {
	const { auth, baseUrl, fetch, strict } = config;
	const token =
		auth === "none"
			? undefined
			: "token" in auth
				? auth.token
				: // A separate SDK without a token signs in, so signing in never
					// waits on itself
					createSession(
						createAuthSdk({ baseUrl: baseUrl?.auth, fetch, strict }),
						auth,
					);

	return {
		api: createApiSdk({ baseUrl: baseUrl?.api, token, fetch, strict }),
		auth: createAuthSdk({ baseUrl: baseUrl?.auth, token, fetch, strict }),
		myScouting: createMyScoutingSdk({
			baseUrl: baseUrl?.myScouting,
			token,
			fetch,
			strict,
		}),
		scoutConnect: createScoutConnectSdk({
			baseUrl: baseUrl?.scoutConnect,
			token,
			fetch,
			strict,
		}),
	};
}
