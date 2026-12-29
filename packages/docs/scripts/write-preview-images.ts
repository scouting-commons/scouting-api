// Draws the image each page's link shows when shared, from the built site's page
// list. The build can't serve them from a route: TanStack Start saves every
// response as text.
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname } from "node:path";
import { fileURLToPath } from "node:url";

import { render } from "takumi-js";
import { container, image, text } from "takumi-js/helpers";

import type { Site } from "../src/lib/build-site.ts";
import {
	PREVIEW_HEIGHT,
	PREVIEW_WIDTH,
	previewImagePath,
} from "../src/lib/preview-image.ts";

type Page = Site["pages"][string];

const SITE_DIR = "dist/client";

async function loadFont(name: string, packageName: string) {
	const file = import.meta.resolve(
		`@fontsource-variable/${packageName}/files/${packageName}-latin-wght-normal.woff2`,
	);
	return { name, data: await readFile(fileURLToPath(file)) };
}

const fonts = await Promise.all([
	loadFont("National Park", "national-park"),
	loadFont("Public Sans", "public-sans"),
	loadFont("JetBrains Mono", "jetbrains-mono"),
]);
const logo = await readFile("public/logo.svg", "utf8");
const contours = (await readFile("src/assets/topo.svg", "utf8")).replace(
	'stroke="#000"',
	'stroke="#fff"',
);

function toDataUrl(svg: string): string {
	return `data:image/svg+xml;base64,${Buffer.from(svg).toString("base64")}`;
}

function describe(page: Page) {
	switch (page.type) {
		case "guide":
			return text(page.description ?? "", { fontSize: 34, lineClamp: 3 });
		case "overview":
			return text(`https://${page.host}`, {
				fontFamily: "JetBrains Mono",
				fontSize: 34,
			});
		case "operation":
			return text(
				(page.props.operations ?? [])
					.map(({ method, path }) => `${method.toUpperCase()} ${path}`)
					.join("\n"),
				{ fontFamily: "JetBrains Mono", fontSize: 28, lineClamp: 2 },
			);
	}
}

function draw(page: Page, siteName: string) {
	return container({
		style: {
			width: "100%",
			height: "100%",
			display: "flex",
			flexDirection: "column",
			justifyContent: "space-between",
			padding: 72,
			backgroundColor: "#16432f",
			color: "#fff",
			fontFamily: "Public Sans",
		},
		children: [
			image({
				src: toDataUrl(contours),
				style: {
					position: "absolute",
					inset: 0,
					width: "100%",
					height: "100%",
					objectFit: "cover",
					opacity: 0.14,
				},
			}),
			container({
				style: {
					position: "relative",
					display: "flex",
					alignItems: "center",
					gap: 24,
				},
				children: [
					image({ src: toDataUrl(logo), width: 72, height: 72 }),
					text(`${siteName} (unofficial)`, { fontSize: 34, fontWeight: 600 }),
				],
			}),
			container({
				style: {
					position: "relative",
					display: "flex",
					flexDirection: "column",
					gap: 24,
				},
				children: [
					text(page.title, {
						fontFamily: "National Park",
						fontSize: 80,
						fontWeight: 700,
						lineHeight: 1.05,
						lineClamp: 3,
					}),
					container({
						style: { color: "#f2b866" },
						children: [describe(page)],
					}),
				],
			}),
		],
	});
}

const { pages }: Site = JSON.parse(
	await readFile(`${SITE_DIR}/site.json`, "utf8"),
);
const siteName = pages["/"]?.title;
if (!siteName) throw new Error("The site has no home page");

await Promise.all(
	Object.entries(pages).map(async ([url, page]) => {
		const file = `${SITE_DIR}${previewImagePath(url)}`;
		await mkdir(dirname(file), { recursive: true });
		await writeFile(
			file,
			await render(draw(page, siteName), {
				width: PREVIEW_WIDTH,
				height: PREVIEW_HEIGHT,
				format: "webp",
				quality: 80,
				fonts,
			}),
		);
	}),
);
