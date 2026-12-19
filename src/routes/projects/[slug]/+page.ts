import { projects } from '$lib/data/projects';
import type { EntryGenerator } from './$types';

// The projects list only links to the first few cards at build time, so the
// crawler cannot discover every page: list them all explicitly.
export const entries: EntryGenerator = () => projects.map(({ slug }) => ({ slug }));
