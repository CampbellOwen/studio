<script lang="ts">
	import type { PageProps } from './$types';
	let { data }: PageProps = $props();
</script>

<svelte:head><title>{data.meta.title}</title></svelte:head>

<data.Sketch />
