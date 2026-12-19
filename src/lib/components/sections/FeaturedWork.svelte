<script lang="ts">
	import { base } from '$app/paths';
	import { lang } from '$lib/i18n.svelte';
	import { onlineLinks, projects, type Project } from '$lib/data/projects';
	import ProjectShot from '$lib/components/project/ProjectShot.svelte';

	const featuredProjects = projects.filter((p) => p.featured).slice(0, 3);
	let activeIndex = $state(0);

	function titleOf(project: Project): string {
		return typeof project.title === 'string'
			? project.title
			: lang.t(project.title.en, project.title.fr);
	}
</script>

<section class="py-10">
	<!-- Header -->
	<div class="mb-14 flex items-end justify-between border-b border-zinc-800 pb-8">
		<div>
			<p class="mb-3 font-mono text-[10px] tracking-[0.4em] text-zinc-600 uppercase">
				{lang.t('Selected Work', 'Sélection de projets')} — {featuredProjects.length} / {projects.length}
			</p>
			<h2 class="text-3xl font-bold tracking-tight text-white">
				{lang.t('Featured Work', 'Projets mis en avant')}
			</h2>
		</div>
	</div>

	<!-- Split panel -->
	<div class="grid grid-cols-1 overflow-hidden rounded-2xl lg:grid-cols-[4fr_8fr]">
		<!-- LEFT — project selector list -->
		<div
			class="flex flex-col justify-between border-b border-zinc-800 bg-zinc-950 p-8 lg:border-r lg:border-b-0"
		>
			<ul class="flex flex-col">
				{#each featuredProjects as project, i (project.slug)}
					<li class="border-b border-zinc-800/60 last:border-0">
						<button
							class="group flex w-full cursor-pointer items-start gap-5 py-6 text-left"
							aria-pressed={activeIndex === i}
							onmouseenter={() => (activeIndex = i)}
							onclick={() => (activeIndex = i)}
						>
							<!-- Index -->
							<span
								class="w-6 shrink-0 pt-0.5 font-mono text-xs transition-colors duration-300 {activeIndex ===
								i
									? 'text-white'
									: 'text-zinc-700'}"
							>
								{String(i + 1).padStart(2, '0')}
							</span>

							<!-- Title + stack preview -->
							<div class="flex-1 text-left">
								<span
									class="block font-semibold transition-colors duration-300 {activeIndex === i
										? 'text-white'
										: 'text-zinc-500'}"
								>
									{titleOf(project)}
								</span>
								<span
									class="mt-1 block font-mono text-[10px] tracking-widest uppercase transition-colors duration-300 {activeIndex ===
									i
										? 'text-zinc-500'
										: 'text-zinc-700'}"
								>
									{project.stack.slice(0, 2).join(' · ')}
								</span>
							</div>

							<!-- Active arrow -->
							<span
								class="shrink-0 pt-0.5 text-sm transition-all duration-300 {activeIndex === i
									? 'translate-x-0 text-white opacity-100'
									: '-translate-x-2 opacity-0'}"
							>
								→
							</span>
						</button>
					</li>
				{/each}
			</ul>

			<!-- View all -->
			<a
				href="{base}/projects"
				class="group mt-10 flex items-center gap-2 text-xs font-medium tracking-widest text-zinc-500 uppercase transition-colors duration-300 hover:text-white"
			>
				{lang.t('All projects', 'Tous les projets')}
				<span class="inline-block transition-transform duration-300 group-hover:translate-x-1"
					>→</span
				>
			</a>
		</div>

		<!-- RIGHT — detail panels, stacked in one cell so the height never jumps -->
		<div class="grid bg-zinc-950/50">
			{#each featuredProjects as project, i (project.slug)}
				<div
					class="col-start-1 row-start-1 flex min-w-0 flex-col p-6 transition-opacity duration-200 sm:p-8 {activeIndex ===
					i
						? 'opacity-100'
						: 'invisible opacity-0'}"
				>
					<a
						href="{base}/projects/{project.slug}"
						class="block overflow-hidden rounded-xl border border-zinc-800 bg-zinc-900"
						tabindex="-1"
						aria-hidden="true"
					>
						<ProjectShot
							slug={project.slug}
							shot={project.screenshots[0]}
							sizes="(min-width: 1024px) 700px, 100vw"
							decorative
							class="aspect-[16/10] w-full object-cover object-left-top"
						/>
					</a>

					<h3 class="mt-6 text-2xl leading-snug font-bold text-white">
						{titleOf(project)}
					</h3>
					<p class="mt-3 max-w-xl text-sm leading-relaxed text-zinc-400">
						{lang.t(project.description.en, project.description.fr)}
					</p>

					<ul class="mt-5 space-y-2 text-sm text-zinc-400">
						{#each project.features.slice(0, 3) as feature (feature.en)}
							<li class="flex items-start gap-3">
								<span class="text-emerald-500" aria-hidden="true">✓</span>
								<span>{lang.t(feature.en, feature.fr)}</span>
							</li>
						{/each}
					</ul>

					<div class="mt-auto pt-6">
						<!-- Stack -->
						<div class="mb-6 flex flex-wrap gap-2">
							{#each project.stack.slice(0, 5) as tech (tech)}
								<span
									class="rounded-full border border-zinc-800 px-3 py-1 font-mono text-[10px] text-zinc-400"
								>
									{tech}
								</span>
							{/each}
							{#if project.stack.length > 5}
								<span
									class="rounded-full border border-zinc-800 px-3 py-1 font-mono text-[10px] text-zinc-500"
								>
									+{project.stack.length - 5}
								</span>
							{/if}
						</div>

						<!-- CTAs -->
						<div class="flex flex-wrap items-center gap-x-6 gap-y-3 font-mono text-xs">
							<a
								href="{base}/projects/{project.slug}"
								aria-label="{lang.t('View project', 'Voir le projet')} {titleOf(project)}"
								class="group flex items-center gap-2 text-zinc-200 transition-colors duration-200 hover:text-white"
							>
								{lang.t('view project', 'voir le projet')}
								<span
									class="inline-block transition-transform duration-300 group-hover:translate-x-1"
									>→</span
								>
							</a>

							{#each onlineLinks(project) as link (link.url)}
								<a
									href={link.url}
									target="_blank"
									rel="noopener noreferrer"
									class="text-zinc-400 transition-colors duration-200 hover:text-white"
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
									class="text-zinc-400 transition-colors duration-200 hover:text-white"
								>
									{lang.t('source code', 'code source')} ↗
								</a>
							{/if}
						</div>
					</div>
				</div>
			{/each}
		</div>
	</div>
</section>
