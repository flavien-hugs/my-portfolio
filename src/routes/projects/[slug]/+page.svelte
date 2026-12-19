<script lang="ts">
	import Container from '$lib/components/layout/Container.svelte';
	import Badge from '$lib/components/ui/Badge.svelte';
	import Card from '$lib/components/ui/Card.svelte';
	import Button from '$lib/components/ui/Button.svelte';
	import Breadcrumb from '$lib/components/ui/Breadcrumb.svelte';
	import ProjectGallery from '$lib/components/project/ProjectGallery.svelte';
	import { onlineLinks, projects } from '$lib/data/projects';
	import { lang } from '$lib/i18n.svelte';
	import { page } from '$app/state';
	import { base } from '$app/paths';

	let slug = $derived(page.params.slug);
	let project = $derived(projects.find((p) => p.slug === slug));

	const title = $derived(
		project
			? typeof project.title === 'string'
				? project.title
				: lang.t(project.title.en, project.title.fr)
			: 'Error'
	);
	const description = $derived(
		project ? lang.t(project.description.en, project.description.fr) : ''
	);
	const links = $derived(project ? onlineLinks(project) : []);

	const label = 'font-mono text-[10px] tracking-[0.4em] text-zinc-500 uppercase';
</script>

<svelte:head>
	<title>{project ? `${title} | flavien HUGS` : 'Project not found | flavien HUGS'}</title>
	{#if project}
		<meta name="description" content={description} />
	{/if}
</svelte:head>

<Container>
	<section class="py-20">
		<Breadcrumb
			crumbs={[
				{ label: lang.t('Projects', 'Projets'), href: `${base}/projects` },
				{ label: title ?? slug }
			]}
		/>
		{#if project}
			<h1 class="text-4xl font-bold">{title}</h1>
			<p class="mt-4 max-w-3xl text-lg leading-relaxed text-zinc-200">{description}</p>
			<p class="mt-4 max-w-3xl leading-relaxed text-zinc-400">
				{lang.t(project.longDescription.en, project.longDescription.fr)}
			</p>

			<div class="mt-8 flex flex-wrap items-center gap-3">
				{#each links as link (link.url)}
					<Button href={link.url}>{lang.t(link.label.en, link.label.fr)} ↗</Button>
				{/each}
				{#if project.repo.private}
					<span
						class="inline-flex items-center gap-2 rounded-xl border border-dashed border-zinc-700 px-4 py-2 text-sm text-zinc-400"
					>
						<svg
							width="14"
							height="14"
							viewBox="0 0 24 24"
							fill="none"
							stroke="currentColor"
							stroke-width="2"
							stroke-linecap="round"
							stroke-linejoin="round"
							aria-hidden="true"
						>
							<rect x="4" y="11" width="16" height="10" rx="2" />
							<path d="M8 11V7a4 4 0 0 1 8 0v4" />
						</svg>
						{lang.t('Private source code', 'Code source privé')}
					</span>
				{:else}
					<Button href={project.repo.url} variant={links.length > 0 ? 'secondary' : 'primary'}>
						{lang.t('Source code', 'Code source')} ↗
					</Button>
				{/if}
			</div>

			<div class="mt-12">
				{#key project.slug}
					<ProjectGallery {project} />
				{/key}
			</div>

			<div class="mt-14 border-l-2 border-emerald-500 pl-6">
				<h2 class={label}>{lang.t('Added value', 'Valeur ajoutée')}</h2>
				<p class="mt-3 max-w-3xl text-lg leading-relaxed text-zinc-200">
					{lang.t(project.value.en, project.value.fr)}
				</p>
			</div>

			<div class="mt-14 grid gap-6 md:grid-cols-2">
				<Card>
					<h2 class="mb-5 {label}">{lang.t('Features', 'Fonctionnalités')}</h2>
					<ul class="space-y-3 text-sm leading-relaxed text-zinc-300">
						{#each project.features as item (item.en)}
							<li class="flex items-start gap-3">
								<span class="text-emerald-500" aria-hidden="true">✓</span>
								<span>{lang.t(item.en, item.fr)}</span>
							</li>
						{/each}
					</ul>
				</Card>

				<Card>
					<h2 class="mb-5 {label}">{lang.t('Technical choices', 'Choix techniques')}</h2>
					<ul class="space-y-3 text-sm leading-relaxed text-zinc-300">
						{#each project.architecture as item (item.en)}
							<li class="flex items-start gap-3">
								<span class="text-zinc-500" aria-hidden="true">—</span>
								<span>{lang.t(item.en, item.fr)}</span>
							</li>
						{/each}
					</ul>
				</Card>
			</div>

			<div class="mt-14">
				<h2 class={label}>{lang.t('Technologies used', 'Technologies utilisées')}</h2>
				<div class="mt-5 flex flex-wrap gap-2">
					{#each project.stack as tech (tech)}
						<Badge text={tech} />
					{/each}
				</div>
			</div>
		{:else}
			<h1 class="text-3xl font-bold">{lang.t('Project not found', 'Projet introuvable')}</h1>
			<p class="mt-4 text-zinc-400">
				{lang.t('This project does not exist.', 'Ce projet n’existe pas.')}
			</p>
		{/if}
	</section>
</Container>
