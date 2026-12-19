// Imported through Vite so each file gets a hashed, long-cached URL.
const files = import.meta.glob<string>('../assets/screenshots/*/*.webp', {
	eager: true,
	query: '?url',
	import: 'default'
});

/** Width in pixels of the `-720` variants. */
export const SMALL_WIDTH = 720;

export function screenshotUrls(slug: string, name: string): { small: string; full: string } {
	const path = `../assets/screenshots/${slug}/${name}`;
	const small = files[`${path}-${SMALL_WIDTH}.webp`];
	const full = files[`${path}.webp`];
	// Every project page is prerendered, so a missing file fails the build.
	if (!small || !full) throw new Error(`Missing screenshot: ${slug}/${name}`);
	return { small, full };
}
