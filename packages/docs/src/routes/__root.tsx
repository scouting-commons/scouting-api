import {
	createRootRoute,
	HeadContent,
	Outlet,
	Scripts,
} from "@tanstack/react-router";
import { RootProvider } from "fumadocs-ui/provider/tanstack";

import { SearchDialog } from "@/components/search-dialog";
import { SITE_NAME } from "@/lib/head";

import styles from "@/styles.css?url";

export const Route = createRootRoute({
	head: () => ({
		meta: [
			{ charSet: "utf-8" },
			{ name: "viewport", content: "width=device-width, initial-scale=1" },
			{ title: SITE_NAME },
		],
		links: [
			{ rel: "stylesheet", href: styles },
			{
				rel: "icon",
				type: "image/svg+xml",
				href: `${import.meta.env.BASE_URL}logo.svg`,
			},
			{
				rel: "apple-touch-icon",
				href: `${import.meta.env.BASE_URL}apple-touch-icon.png`,
			},
		],
	}),
	component: Root,
});

function Root() {
	return (
		<html lang="en" suppressHydrationWarning>
			<head>
				<HeadContent />
			</head>
			<body className="flex min-h-screen flex-col">
				<RootProvider search={{ SearchDialog }}>
					<Outlet />
				</RootProvider>
				<Scripts />
			</body>
		</html>
	);
}
