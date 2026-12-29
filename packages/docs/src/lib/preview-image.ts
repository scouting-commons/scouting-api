// The image a page's link shows when shared. scripts/write-preview-images.ts
// draws them.
export const PREVIEW_WIDTH = 1200;
export const PREVIEW_HEIGHT = 630;

export function previewImagePath(pageUrl: string): string {
	return `/previews${pageUrl === "/" ? "/index" : pageUrl}.webp`;
}
