<script lang="ts">
	import type { PanelProps } from './types';
	import MinimizeIcon from '#lib/assets/minimize.svelte';

	const { title, description, properties = $bindable() }: PanelProps = $props();
	const id = $props.id();
	const ids = $derived(
		(properties ?? []).map((p, i) => `${id}-${p.type}-${p.label.replace(' ', '')}-${i}`)
	);

	let minimized = $state(false);
</script>

<dialog open data-minimized={minimized} tabindex="-1">
	<header>
		<h2>{title}</h2>
		<button id="minimize" onclick={() => (minimized = !minimized)}>
			<MinimizeIcon></MinimizeIcon>
		</button>
	</header>
	<div class="content">
		<div>{description}</div>
		{#if (properties?.length ?? 0) > 0}<h3>Controls</h3>
			<ul>
				{#each properties as p, i (p)}
					<li>
						{#if p.type === 'string'}
							<label for={ids[i]}>{p.label}</label>
							<input id={ids[i]} type="text" bind:value={p.value} />
						{:else if p.type === 'numberentry'}
							<label for={ids[i]}>{p.label}</label>
							<input id={ids[i]} type="number" bind:value={p.value} />
						{:else if p.type === 'numberslider'}
							<label for={ids[i]}>{p.label}</label>
							<div class="controlrow">
								<label for={ids[i]}>{p.value}</label>
								<input
									id={ids[i]}
									type="range"
									min={p.min}
									max={p.max}
									bind:value={p.value}
									step={p.step ?? 0.1}
								/>
							</div>
						{:else if p.type === 'button'}
							<button onclick={p.onClick}>{p.label}</button>
						{/if}
					</li>
				{/each}
			</ul>
		{/if}
	</div>
</dialog>

<style>
	h2,
	h3 {
		margin: 0;
	}
	header {
		display: flex;
		flex-direction: row;
		justify-content: space-between;
	}
	dialog {
		display: flex;
		flex-direction: column;
		gap: 8px;
		padding-inline: 16px;
		padding-block: 8px;
		margin: 0;
		position: fixed;
		bottom: 16px;
		left: 16px;
		border-width: 2px;
		opacity: 1;
	}
	dialog[data-minimized='true'] {
		padding: 0;
		border-radius: 999999px;
		border-color: transparent;
		transition: opacity 1s ease;
		opacity: 0.25;
		gap: 0;
		&:hover,
		&:has(#minimize:focus-visible) {
			opacity: 1;
		}
	}
	dialog[data-minimized='true'] > .content {
		display: none;
	}
	dialog[data-minimized='true'] h2 {
		display: none;
	}

	.controlrow {
		display: flex;
		flex-direction: row;
		gap: 8px;
	}
	input {
		flex-grow: 1;
	}
	ul {
		list-style-type: none;
		margin: 0;
		padding: 0;
		display: flex;
		flex-direction: column;
		gap: 8px;
	}
	li {
		display: flex;
		flex-direction: column;
		gap: 4px;
	}

	#minimize {
		border: black solid 1px;
		cursor: pointer;
		width: 24px;
		height: 24px;
		padding: 0px;
		line-height: 16px;
		border-radius: 999999px;
		display: flex;
		justify-content: center;
		align-items: center;
		background-color: transparent;
		&:hover {
			background-color: lightgrey;
		}
		&:hover:active {
			background-color: grey;
		}
	}
</style>
