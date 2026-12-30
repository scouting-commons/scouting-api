import { defineConfig, OperationStrategy } from "@hey-api/openapi-ts";

import { defineCodeSamplesPlugin } from "./plugins/code-samples.ts";

// One client per API, named by its host like the spec folders. `api` is its
// property on the client from createScoutingClient. The paths are written out
// in full so knip can see the dependency on the spec package.
const specs = {
	"api.scouting.org": {
		api: "api",
		input: import.meta
			.resolve("@scouting-commons/scouting-api-spec/apis/api.scouting.org/openapi.yaml"),
	},
	"auth.scouting.org": {
		api: "auth",
		input: import.meta
			.resolve("@scouting-commons/scouting-api-spec/apis/auth.scouting.org/openapi.yaml"),
	},
	"my.scouting.org": {
		api: "myScouting",
		input: import.meta
			.resolve("@scouting-commons/scouting-api-spec/apis/my.scouting.org/openapi.yaml"),
	},
	"scoutconnect-api.scouting.org": {
		api: "scoutConnect",
		input: import.meta
			.resolve("@scouting-commons/scouting-api-spec/apis/scoutconnect-api.scouting.org/openapi.yaml"),
	},
};

export default defineConfig(
	Object.entries(specs).map(([host, { api, input }]) => ({
		input,
		output: {
			path: `src/generated/${host}`,
			// A copy of the spec with the client's code samples, for the docs
			source: { fileName: "openapi" },
		},
		plugins: [
			"@hey-api/client-fetch",

			{
				name: "zod",
				// include the zod schemas in the generated index file
				includeInEntry: true,
				// include z.describe() annotations in the output
				metadata: true,
				$resolvers: {
					// The plugin ignores `additionalProperties: false`, so its schemas
					// would accept unknown fields
					object(ctx) {
						const extraFields = ctx.schema.additionalProperties;
						if (extraFields !== false && extraFields?.type !== "never") return;
						return ctx
							.$(ctx.plugin.imports.z)
							.attr("strictObject")
							.call(ctx.nodes.shape(ctx));
					},
				},
			},

			{
				name: "@hey-api/sdk",
				// One object holds every path, query, header, and body parameter
				paramsStructure: "flat",
				// Each operation checks its request and response against the Zod
				// schemas. createSdk turns the response check off unless it's strict.
				validator: true,
				operations: {
					// emit the SDK as a single class, with the operations nested by tag.
					// This goes in `strategy` rather than `nesting` because a custom
					// `nesting` makes type names come from paths instead of operationIds.
					strategy: OperationStrategy.single({
						root: "Sdk",
						path: (operation) => {
							const [tag] = operation.tags ?? [];
							if (!tag || !operation.operationId) {
								throw new Error(
									`${host} ${operation.method} ${operation.path} needs a tag and an operationId`,
								);
							}
							return [tag, operation.operationId];
						},
					}),
					// A custom strategy makes the methods static unless this is set
					methods: "instance",
					segmentName: { case: "camelCase" },
				},
			},

			defineCodeSamplesPlugin({ api }),
		],
	})),
);
