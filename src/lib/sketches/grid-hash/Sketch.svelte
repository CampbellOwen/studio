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
		const GRID_SIZE = 30;
		const MARGIN = 100;

		p.setup = () => {
			onClick = () => {
				svgRecorder.save(`grid_hash`);
			};

			p.createCanvas(p.windowWidth, p.windowHeight);
			p.noLoop();

			svgRecorder = new SvgRecorder(p);
		};

		p.draw = () => {
			const canvas_size = p.createVector(p.width - MARGIN * 2, p.height - MARGIN * 2);

			const grid_width = p.int(canvas_size.x / GRID_SIZE);
			const grid_height = p.int(canvas_size.y / GRID_SIZE);

			const top_left = p.createVector(
				MARGIN + (canvas_size.x % grid_width) / 2,
				MARGIN + (canvas_size.y % grid_height) / 2
			);

			p.strokeWeight(3);

			for (let y = 0; y < grid_height; y++) {
				for (let x = 0; x < grid_width; x++) {
					const local_top_left = p5.Vector.add(
						top_left,
						p.createVector(GRID_SIZE * x, GRID_SIZE * y)
					);

					//rect(local_top_left.x, local_top_left.y, GRID_SIZE, GRID_SIZE);

					const middle = p5.Vector.add(
						local_top_left,
						p.createVector(GRID_SIZE / 2, GRID_SIZE / 2)
					);
					//circle(middle.x, middle.y, 10);

					p.stroke('#8ecae6');
					let dir = p.noise(x / 100, y / 100) * p.TWO_PI;
					let start = p5.Vector.add(
						middle,
						p.createVector(p.cos(dir) * -GRID_SIZE, p.sin(dir) * -GRID_SIZE)
					);
					let end = p5.Vector.add(
						middle,
						p.createVector(p.cos(dir) * GRID_SIZE, p.sin(dir) * GRID_SIZE)
					);
					p.line(start.x, start.y, end.x, end.y);

					p.stroke('#ffb703');
					dir = p.noise((x * 2) / 100, (y * 2) / 100) * p.TWO_PI;
					start = p5.Vector.add(
						middle,
						p.createVector(p.cos(dir) * -GRID_SIZE, p.sin(dir) * -GRID_SIZE)
					);
					end = p5.Vector.add(
						middle,
						p.createVector(p.cos(dir) * GRID_SIZE, p.sin(dir) * GRID_SIZE)
					);
					p.line(start.x, start.y, end.x, end.y);

					p.stroke('#023047');
					dir = p.noise((x * 3) / 100, (y * 3) / 100) * p.TWO_PI;
					start = p5.Vector.add(
						middle,
						p.createVector(p.cos(dir) * -GRID_SIZE, p.sin(dir) * -GRID_SIZE)
					);
					end = p5.Vector.add(
						middle,
						p.createVector(p.cos(dir) * GRID_SIZE, p.sin(dir) * GRID_SIZE)
					);
					p.line(start.x, start.y, end.x, end.y);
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
