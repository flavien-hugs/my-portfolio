<script lang="ts">
	import { type Project } from '$lib/data/projects';
	import { screenshotUrls } from '$lib/data/screenshots';
	import { lang } from '$lib/i18n.svelte';
	import ProjectShot from './ProjectShot.svelte';

	let { project }: { project: Project } = $props();

	let selected = $state(0);
	const shot = $derived(project.screenshots[selected] ?? project.screenshots[0]);
</script>

<figure>
	<a
		href={screenshotUrls(project.slug, shot.name).full}
		target="_blank"
		rel="noopener"
		title={lang.t('Open full size', 'Ouvrir en taille réelle')}
		class="block overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-900 transition-colors hover:border-zinc-600"
	>
		<ProjectShot
			slug={project.slug}
			{shot}
			sizes="(min-width: 1280px) 1152px, 100vw"
			eager
			class="h-auto w-full"
		/>
	</a>
	<figcaption class="mt-3 text-xs leading-relaxed text-zinc-500">
		{lang.t(shot.alt.en, shot.alt.fr)}
		{#if project.sampleData}
			<span>· {lang.t('sample data', 'données de démonstration')}</span>
		{/if}
	</figcaption>
</figure>

{#if project.screenshots.length > 1}
	<ul class="mt-5 grid grid-cols-3 gap-3 sm:gap-4">
		{#each project.screenshots as item, i (item.name)}
			<li>
				<button
					type="button"
					aria-pressed={selected === i}
					aria-label={lang.t(item.alt.en, item.alt.fr)}
					onclick={() => (selected = i)}
					class="block w-full cursor-pointer overflow-hidden rounded-xl border transition {selected ===
					i
						? 'border-white'
						: 'border-zinc-800 opacity-60 hover:opacity-100'}"
				>
					<ProjectShot
						slug={project.slug}
						shot={item}
						sizes="(min-width: 1280px) 370px, 33vw"
						decorative
						class="aspect-[16/10] w-full object-cover object-left-top"
					/>
				</button>
			</li>
		{/each}
	</ul>
{/if}
