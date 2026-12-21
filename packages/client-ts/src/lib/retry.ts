// Attempts per request, counting the first
const maxAttempts = 5;

function wait(ms: number): Promise<void> {
	return new Promise((resolve) => setTimeout(resolve, ms));
}

/** The wait in seconds a busy response asks for, or undefined for any other response */
async function busyRetryAfter(response: Response): Promise<number | undefined> {
	if (response.status !== 503) return undefined;
	const body: unknown = await response
		.clone()
		.json()
		.catch(() => undefined);
	return typeof body === "object" &&
		body !== null &&
		"retryAfterSeconds" in body &&
		typeof body.retryAfterSeconds === "number"
		? body.retryAfterSeconds
		: undefined;
}

/**
 * Wraps `fetch` to resend requests the API refuses as busy, after the wait it
 * asks for plus up to that much again, so a burst of refused requests doesn't
 * retry all at once. Gives up after `maxAttempts` and returns the last response.
 */
export function retryBusy(fetcher: typeof fetch): typeof fetch {
	return async (input, init) => {
		const request = new Request(input, init);
		for (let attempt = 1; ; attempt++) {
			const response = await fetcher(request.clone());
			const retryAfter = await busyRetryAfter(response);
			if (retryAfter === undefined || attempt === maxAttempts) return response;
			await wait(retryAfter * 1000 * (1 + Math.random()));
		}
	};
}
