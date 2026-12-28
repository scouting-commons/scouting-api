type RequestOptions = { responseValidator?: unknown };
type Client = {
	interceptors: {
		request: {
			use: (
				interceptor: (request: Request, options: RequestOptions) => Request,
			) => unknown;
		};
	};
};

/** Returns responses as they are, without checking them against the spec */
export function skipResponseChecks(client: Client) {
	client.interceptors.request.use((request, options) => {
		options.responseValidator = undefined;
		return request;
	});
}
