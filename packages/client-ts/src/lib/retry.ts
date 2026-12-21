// Attempts per request, counting the first
const maxAttempts = 5;

// Wait before resending a request whose connection dropped
const droppedRetrySeconds = 1;

/** Resolves after `ms`, or rejects with the signal's reason once it aborts */
function wait(ms: number, signal: AbortSignal): Promise<void> {
	return new Promise((resolve, reject) => {
		signal.throwIfAborted();
		function onAbort() {
			clearTimeout(timer);
			reject(signal.reason);
		}
		const timer = setTimeout(() => {
			signal.removeEventListener("abort", onAbort);
			resolve();
		}, ms);
		signal.addEventListener("abort", onAbort, { once: true });
	});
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
 * asks for, and requests whose connection drops, after `droppedRetrySeconds`.
 * Each wait adds up to that much again, so a burst of failed requests doesn't
 * retry all at once. Gives up after `maxAttempts`, returning the last response
 * or throwing the last error. An aborted request is never resent.
 */
export function retryTransient(fetcher: typeof fetch): typeof fetch {
	return async (input, init) => {
		const request = new Request(input, init);
		for (let attempt = 1; ; attempt++) {
			const outcome = await fetcher(request.clone()).then(
				(response) => ({ response }),
				(error: unknown) => ({ error }),
			);
			const retryAfter =
				"response" in outcome
					? await busyRetryAfter(outcome.response)
					: // fetch rejects with a TypeError when the connection fails
						outcome.error instanceof TypeError && !request.signal.aborted
						? droppedRetrySeconds
						: undefined;
			if (retryAfter === undefined || attempt === maxAttempts) {
				if ("response" in outcome) return outcome.response;
				throw outcome.error;
			}
			await wait(retryAfter * 1000 * (1 + Math.random()), request.signal);
		}
	};
}
