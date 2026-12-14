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

		let seed: number;
		const COLS = 15;
		const ROWS = 14;
		const MARGIN = 30;

		function create_sin(params: [number, number, number, number]) {
			let [f_0, f_1, p_0, p_1] = params;
			return (x: number) => p.sin(f_0 * x + 2 * p.sin(f_1 * x + p_1) + p_0);
		}

		function draw_wave(
			sin_params: [number, number, number, number],
			revolutions: number,
			d_theta: number
		) {
			p.beginShape();
			const sin_func = create_sin(sin_params);
			for (let theta = 0; theta < revolutions * 2 * p.PI; theta += d_theta) {
				const r = 0.5 * sin_func(theta);
				p.splineVertex(p.cos(theta) * r, p.sin(theta) * r);
			}
			p.endShape();
		}

		// eslint-disable-next-line @typescript-eslint/no-unused-vars
		function draw_grid(rows: number, cols: number, colour: string, stroke_width: number) {
			let square_size = p.min(
				(p.windowWidth - MARGIN * 2) / cols,
				(p.windowHeight - MARGIN * 2) / rows
			);

			p.push();

			p.translate(MARGIN, MARGIN);
			p.scale(square_size, square_size);
			p.strokeWeight(1 / square_size);
			p.translate(0.5, 0.5);
			//shearY(0.8);
			//shearX(0.1);
			//strokeWeight(stroke_width);

			p.noFill();
			p.stroke(colour);

			let sin_params: [number, number, number, number] = [0.7, 1.2, -2.5, 5.5];

			for (let y = 0; y < rows; y++) {
				sin_params[0] = p.random() * 4 - 2;
				sin_params[2] = p.random() * 10 - 5;
				for (let x = 0; x < cols; x++) {
					const revolutions = p.random() * 8 + 0.125;
					const d_theta = 0.1;

					sin_params[1] = p.random() * 4 - 2;
					sin_params[3] = p.random() * 10 - 5;

					p.push();
					p.translate(x, y);
					p.shearX(p.random() * (p.PI / 8) - p.PI / 16);
					p.shearY(p.random() * (p.PI / 8) - p.PI / 16);

					p.rect(-0.5, -0.5, 1, 1);

					if (p.random() > 0.8) {
						p.stroke('yellow');
					} else {
						p.stroke(colour);
					}
					draw_wave(sin_params, revolutions, d_theta);

					p.pop();
				}
			}

			p.pop();
		}

		p.setup = () => {
			onClick = () => {
				svgRecorder.save(`sine_waves_${seed}.svg`);
			};

			p.createCanvas(p.windowWidth, p.windowHeight);
			svgRecorder = new SvgRecorder(p);
			p.stroke('black');

			seed = p.int(p.random() * 1000000);
			console.log(seed);
			p.randomSeed(seed);

			draw_grid(3, 3, 'yellow', 0.005);
			draw_grid(ROWS, COLS, 'black', 0.01);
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
