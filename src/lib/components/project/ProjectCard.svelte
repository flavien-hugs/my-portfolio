<script lang="ts">
	import { base } from '$app/paths';
	import { lang } from '$lib/i18n.svelte';
	import { onlineLinks, type Project } from '$lib/data/projects';
	import ProjectShot from './ProjectShot.svelte';

	type Props = { project: Project; index?: number };

	let { project, index = 0 }: Props = $props();

	const title = $derived(
		typeof project.title === 'string' ? project.title : lang.t(project.title.en, project.title.fr)
	);
	const description = $derived(lang.t(project.description.en, project.description.fr));
	const stack = $derived(project.stack.slice(0, 4));
	const links = $derived(onlineLinks(project));
</script>

<div class="group relative block h-full">
	<div
		class="relative flex h-full flex-col overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-950/90 shadow-2xl transition-all duration-300 group-hover:border-zinc-700/50"
	>
		<!-- Terminal Header -->
		<div
			class="flex items-center justify-between gap-3 border-b border-zinc-800 bg-zinc-900/50 px-4 py-3"
		>
			<div class="flex shrink-0 gap-1.5">
				<div
					class="h-2.5 w-2.5 rounded-full bg-zinc-800 transition-colors group-hover:bg-red-500/50"
				></div>
				<div
					class="h-2.5 w-2.5 rounded-full bg-zinc-800 transition-colors group-hover:bg-amber-500/50"
				></div>
				<div
					class="h-2.5 w-2.5 rounded-full bg-zinc-800 transition-colors group-hover:bg-emerald-500/50"
				></div>
			</div>
			<div class="truncate font-mono text-[10px] tracking-wider text-zinc-600 uppercase">
				{project.slug}.py — {String(index).padStart(2, '0')}
			</div>
		</div>

		<!-- Cover -->
		<a
			href="{base}/projects/{project.slug}"
			class="block overflow-hidden border-b border-zinc-800 bg-zinc-900"
			tabindex="-1"
			aria-hidden="true"
		>
			<ProjectShot
				slug={project.slug}
				shot={project.screenshots[0]}
				sizes="(min-width: 1024px) 384px, (min-width: 640px) 50vw, 100vw"
				decorative
				class="aspect-[16/10] w-full object-cover object-left-top transition-transform duration-500 group-hover:scale-[1.02]"
			/>
		</a>

		<!-- Code Content -->
		<div class="flex flex-1 flex-col p-5 font-mono text-[13px] leading-relaxed">
			<a href="{base}/projects/{project.slug}" class="block transition-all hover:translate-x-1">
				<div class="break-words">
					<span class="text-blue-400">class</span>
					<span class="text-emerald-400">{title.replace(/\s+/g, '')}</span>:
				</div>

				<div class="mt-1.5 pl-4">
					<span class="text-zinc-600 italic">"""</span>
					<div class="my-1 border-l border-zinc-800 pl-4 text-zinc-400">
						{description}
					</div>
					<span class="text-zinc-600 italic">"""</span>
				</div>
			</a>

			<div class="mt-5 flex flex-wrap gap-x-2 gap-y-1.5">
				<span class="text-purple-400">stack</span>
				<span class="text-zinc-500">= [</span>
				{#each stack as tech, i (tech)}
					<span>
						<span class="text-emerald-500/80">"{tech}"</span>{i < stack.length - 1 ? ',' : ''}
					</span>
				{/each}
				{#if project.stack.length > stack.length}
					<span class="text-zinc-600">...</span>
				{/if}
				<span class="text-zinc-500">]</span>
			</div>

			<!-- Terminal Action Footer -->
			<div class="mt-auto pt-6">
				<div
					class="flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-zinc-900 pt-3 text-[11px]"
				>
					<a
						href="{base}/projects/{project.slug}"
						aria-label="{lang.t('Details of', 'Détails de')} {title}"
						class="flex items-center gap-2 text-zinc-300 transition-colors hover:text-white"
					>
						<span class="text-emerald-500">➜</span>
						<span>{lang.t('details', 'détails')}</span>
					</a>

					{#each links as link (link.url)}
						<a
							href={link.url}
							target="_blank"
							rel="noopener noreferrer"
							class="text-zinc-400 transition-colors hover:text-white"
						>
							{lang.t(link.label.en, link.label.fr).toLowerCase()} ↗
						</a>
					{/each}

					{#if project.repo.private}
						<span class="text-zinc-500">{lang.t('private code', 'code privé')}</span>
					{:else}
						<a
							href={project.repo.url}
							target="_blank"
							rel="noopener noreferrer"
							class="text-zinc-400 transition-colors hover:text-white"
						>
							{lang.t('source code', 'code source')} ↗
						</a>
					{/if}
				</div>
			</div>
		</div>
	</div>
</div>
