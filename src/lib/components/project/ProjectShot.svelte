<script lang="ts">
	import { type Screenshot } from '$lib/data/projects';
	import { SMALL_WIDTH, screenshotUrls } from '$lib/data/screenshots';
	import { lang } from '$lib/i18n.svelte';

	type Props = {
		slug: string;
		shot: Screenshot;
		sizes: string;
		eager?: boolean;
		/** Set when the surrounding control already describes the image. */
		decorative?: boolean;
		class?: string;
	};

	let {
		slug,
		shot,
		sizes,
		eager = false,
		decorative = false,
		class: className = ''
	}: Props = $props();

	const urls = $derived(screenshotUrls(slug, shot.name));
</script>

<img
	src={urls.full}
	srcset="{urls.small} {SMALL_WIDTH}w, {urls.full} {shot.width}w"
	{sizes}
	width={shot.width}
	height={shot.height}
	alt={decorative ? '' : lang.t(shot.alt.en, shot.alt.fr)}
	loading={eager ? 'eager' : 'lazy'}
	decoding="async"
	class={className}
/>
