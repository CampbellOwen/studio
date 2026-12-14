import type { EntryGenerator, PageLoad } from './$types';
import { works, loadSketch } from '#lib/works/index.ts';
import { error } from '@sveltejs/kit';
export const ssr = false;
export const entries: EntryGenerator = () => works.map(({ slug }) => ({ slug }));

export const load: PageLoad = async ({ params }) => {
	const meta = works.find((w) => w.slug === params.slug);
	const Sketch = await loadSketch(params.slug);

	if (!meta || !Sketch) {
		error(404);
	}
	return { meta, Sketch };
};
