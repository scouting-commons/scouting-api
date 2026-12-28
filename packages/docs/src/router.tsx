import { createRouter } from "@tanstack/react-router";
import { DefaultNotFound } from "fumadocs-ui/layouts/home/not-found";

import { routeTree } from "./routeTree.gen";

export function getRouter() {
	return createRouter({
		routeTree,
		defaultPreload: "intent",
		scrollRestoration: true,
		defaultNotFoundComponent: DefaultNotFound,
	});
}
