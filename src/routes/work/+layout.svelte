<script lang="ts">
	import type { LayoutProps } from './$types';
	import { page } from '$app/state';
	import { routes } from '$app/manifest';

	const modules = import.meta.glob<{ _meta: App.PageData['meta'] }>('./*/+page.ts', {
		eager: true
	});

	const works = Object.entries(modules);
	console.log({ works });
	console.log({ page });
	console.log({ routes });
	let { children }: LayoutProps = $props();
</script>

{@render children()}
