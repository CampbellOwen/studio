import type { Component } from 'svelte';

export interface SketchMetadata {
	title: string;
	date: Date;
	description?: string;
}

const metas = import.meta.glob<SketchMetadata>('./*/meta.ts', { eager: true, import: 'meta' });
const sketchComponents = import.meta.glob<Component>('./*/Sketch.svelte', { import: 'default' });

export const sketches = Object.entries(metas).map(([path, meta]) => ({
	slug: path.split('/')[1],
	...meta
}));

export const loadSketch = (slug: string) => sketchComponents[`./${slug}/Sketch.svelte`]?.();
