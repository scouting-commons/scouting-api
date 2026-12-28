# AGENTS.md

This repo holds unofficial OpenAPI descriptions of APIs we don't control. The live APIs are the source of truth: each spec records what its API actually does, observed by calling it.

Each API's `openapi.yaml` is the single source of truth for its details. Keep endpoint behavior, field meanings, and quirks there, and keep the README and this file about the repo.

This is a pnpm workspace with four packages: the specs in `packages/spec/`, the TypeScript client in `packages/client-ts/`, the docs site in `packages/docs/`, and the MCP server in `packages/mcp/`. File paths below are relative to `packages/spec/` unless they start with `packages/`. Run commands from the repo root. Each package declares the tools it uses as its own dev dependencies.

Each API lives in `apis/<host>/`, named by its full host (such as `apis/api.scouting.org/`), with its spec in `openapi.yaml` and its contract tests in `contract.test.ts`.

`endpoints.md` at the repo root lists every known endpoint, documented or not. Keep it current: add a row when you discover an endpoint, and update its status when an endpoint gets documented.

## Adding or changing an endpoint

You may be given some info to start with in the issue/prompt. Treat this info as a hint, but verify everything yourself.

1. Read `info.description` in the API's `openapi.yaml`. It lists API-wide quirks that change how you must call the API, both when sampling and in contract tests.
2. Call the live endpoint and save real responses, including every error case (bad input, unknown ID). Sample until each field's presence and type is settled: many records, and every variant a parameter can select, such as filters and old versions.
3. Probe for undocumented query parameters. Try likely names, and read the error messages, which can name the valid parameters.
4. Trace every foreign key: a field holding another record's ID, such as `actTypeId`. Find the endpoint that lists those records, in any spec here or by trying paths guessed from the field name, and confirm its IDs cover the values you sampled. Report any key you couldn't trace, and any new endpoint you found, to the user.
5. Describe it in `openapi.yaml` following the spec rules below. A new API-wide quirk goes in `info.description`, and the client applies it too (see TypeScript client below).
6. Add a contract test in the API's `contract.test.ts` for every status code you documented. When the results depend on the signed-in account (its positions, units, or council), sign in and look up the IDs at run time, as `apis/scoutconnect-api.scouting.org/contract.test.ts` does. Set `x-untested` on the operation, with the reason, only when no lookup can supply what the test needs.
7. Done when `pnpm check` and `pnpm test` both pass.

## Adding an API

1. Create `apis/<host>/openapi.yaml` and `apis/<host>/contract.test.ts`, and register the spec as an `apis` entry in `redocly.yaml`, or it won't be linted.
2. Add the API to the client: an entry in `specs` in `packages/client-ts/openapi-ts.config.ts`, with `api` set to its property on the client from `createScoutingClient`, a file `packages/client-ts/src/lib/apis/<host>.ts`, and its SDK in `createScoutingClient` and its namespace export in `packages/client-ts/src/index.ts`.
3. Add the API to the MCP server: an entry in `specs` in `packages/mcp/openapi-ts.config.ts`, with `api` set to its property on the client from `createScoutingClient`, and its `operations` in the list in `packages/mcp/src/tools/register.ts`.
4. Add a row for it to the API table in `packages/spec/README.md`.
5. Done when `pnpm check` and `pnpm build` pass, and the `exports` that `pnpm build` writes into `packages/client-ts/package.json` are committed. CI fails when they're stale.

## Spec rules

- Describe only observed behavior. When a field's meaning is unknown, leave its description out rather than guess, and tell the user.
- Write durable descriptions: the behavior a client relies on. Leave out how it was found, sample counts, server internals, and anything the name, type, or schema already says.
- Type response values exactly as the API returns them, even when that looks odd. Type inputs by how the API validates them: an ID it parses as a number is `type: integer`, and a filter it matches as text stays a string.
- List a field in `required` only if it appeared in every sampled response.
- Every object schema sets `additionalProperties: false`, so the contract tests fail when the API adds a field. Give every schema a `type`, including `anyOf` unions, because the lint rule for this treats an untyped schema as an object.
- Give every operation an `operationId` and a tag. The client groups operations by their first tag and names each method by its `operationId`, and its generation fails without them.
- Give every required parameter and request body an example. The docs' code samples are built from them, and the client's generation fails without them.
- Quote dates in examples. Some YAML parsers turn an unquoted date into a timestamp.
- Reuse what's in `components` (schemas, parameters, responses) before adding new ones.
- Give each traced foreign key a named ID schema in `components`, and `$ref` it from both the key and the `id` of the record it points to. When the two sides have different types, describe the link in the key's description instead.
- Document each error response with a real example captured from the API.

## Strictness

Checks are meant to be strict. When one fails, fix the spec or tests to satisfy it. Loosen a rule in `redocly.yaml` only when it conflicts with real API behavior, and add a comment saying why. Loosen it under that API's entry in `apis`, not for every API. One-off exceptions go in `.redocly.lint-ignore.yaml`; regenerate it with `--generate-ignore-file` whenever an exception is added or resolved.

Turn a rule off in `oxlint.config.ts` when it only adds ceremony to the code.

## Contract tests

The tests run in Vitest. Name each test for its status, in a `describe` named for the `operationId`, because `pnpm check:lint` finds missing tests by name. They call the API with `request` from `testing/request.ts` because the generated client hides what they look for: it accepts unknown fields, rejects bad input, and works around quirks. Run one API's tests with `pnpm --filter @scouting-commons/scouting-api-spec test apis/<host>/`.

`pnpm test` hits the production API. Keep each test to the fewest requests that cover its status codes: one request per documented response.

This repo and its CI logs are public, and signed-in responses hold members' personal data. In examples and tests, replace names, IDs, contact details, places, and dates taken from a signed-in response with invented ones. CI leaves response values out of its failure messages, so run the test locally to see them.

When a test fails on an operation you didn't change, call that endpoint directly before touching anything, since the API itself may be failing. If it is, report it to the user and leave the test as is.

## TypeScript client

`@hey-api/openapi-ts` regenerates each API's client into `packages/client-ts/src/generated/<host>/` on every `pnpm generate`, `pnpm check`, and `pnpm build`, so a spec change reaches the client with no client edits. The hand-written layer is one file per API, `packages/client-ts/src/lib/apis/<host>.ts`: it re-exports the generated code and exports `createSdk`, which builds a client that applies every API-wide quirk in that spec's `info.description`, so users of the package never need to know them. The package's only entry, `packages/client-ts/src/index.ts`, combines every API's `createSdk` into `createScoutingClient` and exports each API's file as a namespace. Everything else goes in `packages/client-ts/src/lib/`.

The client and the MCP server install two TypeScript versions. `typescript` is TypeScript 6, for `@hey-api/openapi-ts` and `tsdown`: the generator uses the compiler API that TypeScript 7 removed. `@typescript/native` is TypeScript 7, which provides `tsc`.

## Docs site

Generating the client also writes `packages/client-ts/src/generated/<host>/openapi.json`, a copy of the spec with a sample client call added to each operation by `packages/client-ts/plugins/code-samples.ts`. `packages/docs/` is a TanStack Start app using Fumadocs. It makes an overview and a page per operation from every one of those copies, at `/<host>/`, so a new API needs no docs changes. Its `check:types` checks every sample against the built client.

The guides to the client and the MCP server are in `packages/docs/content/`. The packages' READMEs hold only installation and one example, and link to the guides for the rest.

Pushes to `main` deploy the site to https://scouting-commons.github.io/scouting-api/. GitHub Pages only serves files, so everything a page needs has to be written at build time: the browser loads page data from JSON files, through `packages/docs/src/lib/site.ts`.

`pnpm build` runs one package at a time, because the docs and MCP packages each regenerate the client. The `check:*` scripts run in parallel, so they only read generated code: `pnpm check` runs `pnpm generate` before them.
