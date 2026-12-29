import type { BaseLayoutProps } from "fumadocs-ui/layouts/shared";

import { SITE_NAME } from "@/lib/head";

export const layoutOptions: BaseLayoutProps = {
	nav: {
		title: (
			<>
				<img
					src={`${import.meta.env.BASE_URL}logo.svg`}
					alt=""
					width={24}
					height={24}
				/>
				{SITE_NAME}
			</>
		),
	},
	githubUrl: "https://github.com/scouting-commons/scouting-api",
};
