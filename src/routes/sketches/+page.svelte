<script lang="ts">
	import type { PageProps } from './$types';
	import { resolve } from '$app/paths';
	const { data }: PageProps = $props();
	const sketchesByDate = $derived(
		data.sketches.toSorted((first, second) => second.date.getTime() - first.date.getTime())
	);
</script>

<ul>
	{#each sketchesByDate as sketch (sketch.slug)}
		<li>
			<a href={resolve(`/sketches/(pieces)/[slug]`, { slug: sketch.slug })}>
				{sketch.date.toLocaleDateString()} - {sketch.title}
			</a>
		</li>
	{/each}
</ul>
