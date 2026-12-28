import { useStaticSearch } from "fumadocs-core/search/client";
import {
	SearchDialog as Dialog,
	SearchDialogClose,
	SearchDialogContent,
	SearchDialogHeader,
	SearchDialogIcon,
	SearchDialogInput,
	SearchDialogList,
	SearchDialogListItem,
	SearchDialogOverlay,
	type SharedProps,
} from "fumadocs-ui/components/dialog/search";
import type { ComponentProps } from "react";

function SearchResult(props: ComponentProps<typeof SearchDialogListItem>) {
	return <SearchDialogListItem {...props} className="cursor-pointer" />;
}

// Searches in the browser, with an index built into the site
export function SearchDialog(props: SharedProps) {
	const search = useStaticSearch();
	return (
		<Dialog {...search} {...props}>
			<SearchDialogOverlay />
			<SearchDialogContent>
				<SearchDialogHeader>
					<SearchDialogIcon />
					<SearchDialogInput />
					<SearchDialogClose />
				</SearchDialogHeader>
				<SearchDialogList Item={SearchResult} />
			</SearchDialogContent>
		</Dialog>
	);
}
