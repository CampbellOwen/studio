<script lang="ts">
	import type { PageProps } from './$types';
	import { resolve } from '$app/paths';
	const { data }: PageProps = $props();
</script>

{#each data.sketches as sketch}
	<a href={resolve(`/sketches/(pieces)/[slug]`, { slug: sketch.slug })}>{sketch.title}</a>
{/each}
