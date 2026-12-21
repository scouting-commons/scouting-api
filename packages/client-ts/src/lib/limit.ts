/**
 * Wraps `fetch` so at most `max` requests are in flight at once. The rest
 * wait their turn in the order they were made.
 */
export function limitConcurrency(
	fetcher: typeof fetch,
	max: number,
): typeof fetch {
	let active = 0;
	const waiting: (() => void)[] = [];

	async function acquire(): Promise<void> {
		if (active < max) {
			active++;
			return;
		}
		// `release` hands its slot straight to the next request
		await new Promise<void>((resolve) => waiting.push(resolve));
	}

	function release() {
		const next = waiting.shift();
		if (next) next();
		else active--;
	}

	return async (input, init) => {
		await acquire();
		try {
			return await fetcher(input, init);
		} finally {
			release();
		}
	};
}
