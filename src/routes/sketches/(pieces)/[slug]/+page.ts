import type { EntryGenerator, PageLoad } from './$types';
import { sketches, loadSketch } from '#lib/sketches/index.ts';
import { error } from '@sveltejs/kit';
export const ssr = false;
export const entries: EntryGenerator = () => sketches.map(({ slug }) => ({ slug }));

export const load: PageLoad = async ({ params }) => {
	const meta = sketches.find((w) => w.slug === params.slug);
	const Sketch = await loadSketch(params.slug);

	if (!meta || !Sketch) {
		error(404);
	}
	return { meta, Sketch };
};
