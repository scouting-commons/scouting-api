// The handwritten pages in content/
import { defineDocs } from "fumadocs-mdx/macro";

const guides = defineDocs({ dir: "content" });

export const guidesSource = guides.toFumadocsSource();
export const guidesClient = guides.client();
