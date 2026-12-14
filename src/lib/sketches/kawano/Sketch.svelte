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
		let RANDOM_SEED: number;
		let MARGIN: p5.Vector;
		let BLOCK_SIZE: number;
		let ASPECT_RATIO: number;
		let PALETTE: string[];
		let DIM: p5.Vector;

		p.setup = () => {
			onClick = () => {
				svgRecorder.save(`kawano_${RANDOM_SEED}.svg`);
			};
			MARGIN = p.createVector(10, 10);
			BLOCK_SIZE = 15;
			ASPECT_RATIO = 9 / 11;
			PALETTE = ['black', 'rgb(2,34,148)', 'rgb(152,38,37)', 'rgb(209,185,61)'];

			RANDOM_SEED = p.int(p.random() * 1000000);
			p.randomSeed(RANDOM_SEED);

			p.createCanvas(p.windowHeight * ASPECT_RATIO, p.windowHeight);

			DIM = p.createVector(
				p.int((p.width - 2 * MARGIN.x) / BLOCK_SIZE),
				p.int((p.height - 2 * MARGIN.y) / BLOCK_SIZE)
			);

			const true_dim = p5.Vector.mult(DIM, BLOCK_SIZE);
			const diff = p5.Vector.sub(p.createVector(p.width, p.height), true_dim);
			diff.mult(0.5);

			MARGIN = diff;

			p.noLoop();
			svgRecorder = new SvgRecorder(p);
		};
		function recursive_rect(
			colour: string,
			min_pos: p5.Vector,
			max_pos: p5.Vector,
			max_width: p5.Vector
		) {
			if (max_width.x < 1 || max_width.y < 1) {
				return;
			}

			const pos_range = p5.Vector.sub(max_pos, min_pos);
			//console.log(pos_range.x + ' ' + pos_range.y );
			const pos = p5.Vector.add(
				min_pos,
				p5.Vector.mult(p.createVector(p.random(), p.random()), pos_range)
			);
			//console.log(`pos: ${pos.x}, ${pos.y}`);
			const dxdy = p.createVector(
				p.min(DIM.x - pos.x, p.int(p.random(0.1, 0.9) * max_width.x)),
				p.min(DIM.y - pos.y, p.int(p.random(0.1, 0.9) * max_width.y))
			);
			//console.log(`dxdy: ${dxdy.x}, ${dxdy.y}`);
			p.fill(colour);
			p.rect(p.int(pos.x), p.int(pos.y), p.int(dxdy.x), p.int(dxdy.y));

			recursive_rect(
				colour,
				p5.Vector.sub(pos, p5.Vector.mult(dxdy, 0.25)),
				p5.Vector.add(p5.Vector.add(pos, dxdy), p5.Vector.mult(dxdy, 0.25)),
				p5.Vector.mult(dxdy, 1.25)
			);
		}

		p.draw = () => {
			p.translate(MARGIN.x, MARGIN.y);
			p.scale(BLOCK_SIZE);

			p.noStroke();
			for (let i = 0; i < 100; i++) {
				recursive_rect(
					PALETTE[p.int(p.random() * PALETTE.length)],
					p.createVector(0, 0),
					p.createVector(DIM.x - DIM.x / 8, DIM.y - DIM.y / 8),
					p.createVector(DIM.x / 4, DIM.y / 4)
				);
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
