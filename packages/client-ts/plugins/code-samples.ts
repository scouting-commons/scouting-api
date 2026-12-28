import {
	type DefinePlugin,
	definePluginConfig,
	type Plugin,
	toCase,
} from "@hey-api/openapi-ts";
import { format } from "oxfmt";

// Plugin.Name only accepts built-in plugin names, so set `name` directly
type Options = {
	/** The client property for this spec's API, such as `scouting.api` */
	api: string;
};
type UserConfig = { name: "code-samples" } & Plugin.Hooks &
	Plugin.UserExports &
	Partial<Options>;
type Config = { name: "code-samples" } & Plugin.Hooks &
	Plugin.Exports &
	Options;
type CodeSamplesPlugin = DefinePlugin<UserConfig, Config>;

// Only the parts of a raw spec that a sample is built from
type Schema = {
	examples?: unknown[];
	enum?: unknown[];
	required?: string[];
	properties?: Record<string, Schema | Ref>;
};
type Ref = { $ref: string };
type Parameter = {
	name: string;
	required?: boolean;
	example?: unknown;
	schema: Schema | Ref;
};
type MediaType = { schema: Schema | Ref; example?: object };
type RequestBody = { required?: boolean; content: Record<string, MediaType> };
type Operation = {
	parameters?: Array<Parameter | Ref>;
	requestBody?: RequestBody | Ref;
	security?: object[];
};

// Adds a sample client call to each operation in the spec as `x-codeSamples`,
// which docs tools show beside the operation. `output.source` writes that spec.
const handler: CodeSamplesPlugin["Handler"] = ({ plugin }) => {
	const { spec } = plugin.context;

	function resolve<T extends object>(value: T | Ref): T {
		return "$ref" in value
			? resolve(plugin.context.resolveRef<T | Ref>(value.$ref))
			: value;
	}

	plugin.forEach("operation", ({ operation }) => {
		const pathItem = spec.paths[operation.path];
		const source: Operation = pathItem[operation.method];

		function exampleOf(name: string, schemaOrRef: Schema | Ref): unknown {
			const schema = resolve(schemaOrRef);
			const example = schema.examples?.[0] ?? schema.enum?.[0];
			if (example === undefined) {
				throw new Error(
					`${operation.id} needs an example for its required \`${name}\``,
				);
			}
			return example;
		}

		const parameters = [
			...(pathItem.parameters ?? []),
			...(source.parameters ?? []),
		]
			.map((parameter: Parameter | Ref) => resolve(parameter))
			.filter(({ required }) => required)
			.map(({ name, example, schema }) => [
				name,
				example ?? exampleOf(name, schema),
			]);

		// The client takes a body under its schema's name, unless it's an inline
		// object, whose fields sit beside the other parameters
		function bodyArguments(): unknown[][] {
			const body = source.requestBody && resolve(source.requestBody);
			const media = body?.required && Object.values(body.content)[0];
			if (!media) return [];
			if ("$ref" in media.schema) {
				const name = media.schema.$ref.split("/").at(-1) ?? "body";
				return [
					[
						toCase(name, "camelCase"),
						media.example ?? exampleOf(name, media.schema),
					],
				];
			}
			if (media.example) return Object.entries(media.example);
			const { required = [], properties = {} } = media.schema;
			return required.map((name) => [
				name,
				exampleOf(name, properties[name] ?? {}),
			]);
		}

		const args = Object.fromEntries([...parameters, ...bodyArguments()]);

		// Sign-in is required when every security option names a scheme
		const security: object[] = source.security ?? spec.security ?? [];
		const requiresAuth =
			security.length > 0 &&
			security.every((option) => Object.keys(option).length > 0);
		const auth = requiresAuth
			? `{ username: "YOUR_USERNAME", password: "YOUR_PASSWORD" }`
			: `"none"`;

		// The client groups methods by the operation's first tag, in camelCase
		const [tag = ""] = operation.tags ?? [];
		const method = `${plugin.config.api}.${toCase(tag, "camelCase")}.${operation.id}`;

		plugin.intent({
			async run(context) {
				const { code, errors } = await format(
					"sample.ts",
					`import { createScoutingClient } from "scouting-api";

					const scouting = createScoutingClient({ auth: ${auth} });

					const { data, error } = await scouting.${method}(${
						Object.keys(args).length ? JSON.stringify(args) : ""
					});`,
					// Fits the width of a docs page's sample panel
					{ printWidth: 48 },
				);
				if (errors.length > 0) {
					throw new Error(
						`${operation.id}'s sample is invalid: ${errors[0]?.message}`,
					);
				}
				context.setExample(operation, { lang: "TypeScript", source: code });
			},
		});
	});
};

export const defineCodeSamplesPlugin = definePluginConfig<
	CodeSamplesPlugin["Types"]
>({
	config: { api: "api" },
	handler,
	name: "code-samples",
});
