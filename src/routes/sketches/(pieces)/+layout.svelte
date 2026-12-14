<script lang="ts">
	import type { LayoutProps } from './$types';
	import { page } from '$app/state';
	import { routes } from '$app/manifest';

	console.log({ page });
	console.log({ routes });

	let { children }: LayoutProps = $props();
</script>

{@render children()}
