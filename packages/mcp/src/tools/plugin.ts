import {
	$,
	type DefinePlugin,
	definePluginConfig,
	type Plugin,
	toCase,
} from "@hey-api/openapi-ts";

// Plugin.Name only accepts built-in plugin names, so set `name` directly
type Options = {
	/**
	 * The client property for this spec's API, such as `scouting.api`. It also
	 * prefixes tool names, since two APIs can share an `operationId`.
	 */
	api: string;
};
type UserConfig = { name: "mcp-tools" } & Plugin.Hooks &
	Plugin.UserExports &
	Partial<Options>;
type Config = { name: "mcp-tools" } & Plugin.Hooks & Plugin.Exports & Options;
type McpToolsPlugin = DefinePlugin<UserConfig, Config>;

// Headers the client sends by itself, so tools don't ask for them
const clientHeaders = new Set(["Cache-Control"]);

// Writes a table of every operation that returns JSON, which the server turns
// into tools
const handler: McpToolsPlugin["Handler"] = ({ plugin }) => {
	const defineTool = plugin.symbol("defineTool", {
		external: "../../define.ts",
	});
	const z = plugin.symbol("z", { external: "zod", importKind: "namespace" });
	const operations = $.array();

	plugin.forEach("operation", ({ operation }) => {
		// Tool results are JSON, so file downloads can't be tools
		const mediaType = operation.responses?.["200"]?.mediaType;
		if (mediaType && mediaType !== "application/json") return;

		function zodSchema(
			role:
				| "request-path"
				| "request-query"
				| "request-headers"
				| "request-body"
				| "responses",
		) {
			return plugin.querySymbol({
				artifact: "zod",
				category: "schema",
				resource: "operation",
				resourceId: operation.id,
				role,
			});
		}

		const output = zodSchema("responses");
		if (!output) {
			throw new Error(`${operation.id} needs a schema for its response`);
		}

		// The tool's input matches the client's flat parameters: path, query, and
		// header fields as they are, and a body under its schema's name unless
		// it's an inline object, whose fields are spread too.
		// z.object({ ...zPath.shape, ...zQuery.shape, organizationSearch: zBody })
		const fields = $.object();
		for (const layer of ["path", "query", "body"] as const) {
			const symbol = zodSchema(`request-${layer}`);
			if (!symbol) continue;
			const body = operation.body?.schema;
			if (layer !== "body" || (!body?.$ref && body?.properties)) {
				fields.spread($(symbol).attr("shape"));
			} else {
				const name = body?.$ref ? body.$ref.split("/").at(-1) : undefined;
				fields.prop(name ? toCase(name, "camelCase") : "body", $(symbol));
			}
		}
		const headers = zodSchema("request-headers");
		for (const { name } of Object.values(operation.parameters?.header ?? {})) {
			if (!headers || clientHeaders.has(name)) continue;
			fields.prop(name, $(headers).attr("shape").attr(name));
		}
		const input = fields.hasProps()
			? $(z).attr("object").call(fields)
			: undefined;

		// The client groups methods by the operation's first tag, in camelCase
		const [tag = ""] = operation.tags ?? [];
		const method = $("scouting")
			.attr(plugin.config.api)
			.attr(toCase(tag, "camelCase"))
			.attr(operation.id);

		// (scouting, args) => scouting.api.<tag>.<operationId>(args)
		const call = $.func((f) =>
			input
				? f
						.param("scouting")
						.param("args")
						.do($.return(method.call($("args"))))
				: f.param("scouting").do($.return(method.call())),
		);

		// The IR drops the `{}` that marks sign-in as optional, so read the raw
		// spec. Sign-in is required when every security option names a scheme.
		const { spec } = plugin.context;
		const security: Array<object> =
			spec.paths[operation.path][operation.method].security ??
			spec.security ??
			[];
		const requiresAuth =
			security.length > 0 &&
			security.every((option) => Object.keys(option).length > 0);

		operations.element(
			$(defineTool).call(
				$.object()
					.prop("name", $.literal(`${plugin.config.api}_${operation.id}`))
					.prop("title", $.fromValue(operation.summary))
					.prop("description", $.fromValue(operation.description))
					// null (unknown) for POST, which this API uses for searches too
					.prop(
						"readOnly",
						operation.method === "post"
							? $.fromValue(null)
							: $.literal(operation.method === "get"),
					)
					.prop("requiresAuth", $.literal(requiresAuth))
					.prop("input", input ?? null)
					.prop("output", $(output))
					.prop("call", call),
			),
		);
	});

	plugin.node($.const(plugin.symbol("operations")).export().assign(operations));
};

export const defineMcpToolsPlugin = definePluginConfig<McpToolsPlugin["Types"]>(
	{
		config: { api: "api" },
		dependencies: ["zod"],
		handler,
		name: "mcp-tools",
	},
);
