<script lang="ts">
	import { P5Canvas } from 'svelte-p5';
	import p5 from 'p5';
	import { SvgRecorder } from '#lib/art/svg/index.ts';
	import { meta } from './meta.ts';
	import Panel from '#lib/art/ui/panel/Panel.svelte';
	import type { PanelProperty } from '#lib/art/ui/panel/types.ts';

	let onClick = $state(() => {});
	let properties: PanelProperty[] = $derived([{ label: 'Save svg', type: 'button', onClick }]);

	const sketch = (p: p5) => {
		let svgRecorder: SvgRecorder;
		const CELL_SIZE = 20;

		p.setup = () => {
			onClick = () => {
				svgRecorder.save(`maze`);
			};

			p.createCanvas(p.windowWidth, p.windowHeight);
			p.noLoop();

			svgRecorder = new SvgRecorder(p);
		};

		p.draw = () => {
			const horiz_margin = p.width % CELL_SIZE;
			const vert_margin = p.height % CELL_SIZE;

			for (let y = vert_margin / 2; y < p.height - vert_margin / 2; y += CELL_SIZE) {
				for (let x = horiz_margin / 2; x < p.width - horiz_margin / 2; x += CELL_SIZE) {
					//rect(x,y, CELL_SIZE, CELL_SIZE);

					const choice = p.int(p.random() * 4);

					if (choice == 0) {
						p.line(x, y, x + CELL_SIZE, y);
					} else if (choice == 1) {
						p.line(x + CELL_SIZE, y, x + CELL_SIZE, y + CELL_SIZE);
					} else if (choice == 2) {
						p.line(x, y, x + CELL_SIZE, y + CELL_SIZE);
					} else if (choice == 3) {
						p.line(x + CELL_SIZE, y, x, y + CELL_SIZE);
					}
				}
			}
		};
		p.keyTyped = () => {
			if (p.key === 's') {
				onClick();
			}
		};
	};
</script>

<P5Canvas {sketch} />
<Panel
	title={meta.title}
	description={meta.description}
	date={meta.date.toLocaleDateString()}
	bind:properties
/>
