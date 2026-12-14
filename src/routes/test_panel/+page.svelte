<script lang="ts">
	import Panel from '#lib/art/ui/panel/Panel.svelte';
	import type { PanelProperty } from '#lib/art/ui/panel/types.ts';

	let properties: PanelProperty[] = $state([
		{ label: 'Test string', type: 'string', value: 'default value' },
		{ label: 'Test number', type: 'numberentry', value: 0 },
		{ label: 'Test slider', type: 'numberslider', value: 0, min: 0, max: 100 },
		{
			label: 'Test button',
			type: 'button',
			onClick: () => {
				alert('Hello!');
			}
		}
	]);

	// eslint-disable-next-line svelte/no-inspect
	$inspect(properties);
</script>

<Panel
	title="Test panel"
	description="This is a test for the panel component"
	date="2026-12-14"
	bind:properties
/>
