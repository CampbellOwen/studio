import type { Component } from 'svelte';

export interface WorkMetadata {
	title: string;
}

const metas = import.meta.glob<WorkMetadata>('./*/meta.ts', { eager: true, import: 'meta' });
const sketches = import.meta.glob<Component>('./*/Sketch.svelte', { import: 'default' });

export const works = Object.entries(metas).map(([path, meta]) => ({
	slug: path.split('/')[1],
	...meta
}));

export const loadSketch = (slug: string) => sketches[`./${slug}/Sketch.svelte`]?.();
