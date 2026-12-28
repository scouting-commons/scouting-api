import { createCodeUsageGeneratorRegistry } from "fumadocs-openapi/requests/generators";
import { createOpenAPIPage } from "fumadocs-openapi/ui";

export const OpenAPIPage = createOpenAPIPage({
	// An empty registry leaves only the specs' own code samples
	codeUsages: createCodeUsageGeneratorRegistry(),
	// The APIs don't accept requests from this site's origin
	playground: { enabled: false },
	schemaUI: { showExample: true },
});
