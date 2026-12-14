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
		const WIDTH = 150;
		let HEIGHT: number;
		let RULE: number;

		const margin = 30;

		function next_bit(neighbourhood: number, rule: number) {
			return ((1 << neighbourhood) & rule) > 0 ? 1 : 0;
		}

		function next_state(curr_state: number[], rule: number): number[] {
			let new_state = new Array<number>(curr_state.length);
			for (let i = 0; i < curr_state.length; i++) {
				const mid = curr_state[i];
				const next = curr_state[(i + 1) % curr_state.length];
				const prev = curr_state[i - 1 < 0 ? curr_state.length - 1 : i - 1];
				const neighbourhood = (next << 2) + (mid << 1) + prev;
				const new_bit = next_bit(neighbourhood, rule);
				new_state[i] = new_bit;
			}

			return new_state;
		}

		let random_seed: number;
		let rules: number[];

		p.setup = () => {
			onClick = () => {
				svgRecorder.save(`rule${rules.join('-')}_${random_seed}.svg`);
			};

			const aspect_ratio = 9 / 12;
			p.createCanvas(p.windowHeight * aspect_ratio, p.windowHeight);
			svgRecorder = new SvgRecorder(p);
			//background(255);

			random_seed = p.int(p.random() * 1000000);
			//random_seed = 43201;
			//random_seed = 139994;
			p.randomSeed(random_seed);
			p.noiseSeed(random_seed);

			RULE = p.int(p.random() * 255);
			rules = [RULE];

			const square_size = (p.width - 2 * margin) / WIDTH;
			HEIGHT = (p.height - 2 * margin) / square_size;

			p.translate(margin, margin);
			p.scale(square_size, square_size);
			p.stroke('black');
			//p.strokeWeight(1);
			p.fill('black');
			p.strokeWeight(0.1);

			let state = new Array<number>(WIDTH);
			for (let i = 0; i < WIDTH; i++) {
				state[i] = p.random() > 0.5 ? 1 : 0;
			}

			// console.log(state);
			// state = next_state(state, RULE);
			// console.log(state);

			for (let y = 0; y < HEIGHT; y++) {
				if (p.random() > 0.9) {
					RULE = p.int(p.random() * 255);
					rules.push(RULE);
				}

				for (let x = 0; x < WIDTH; x++) {
					if (state[x] == 1) {
						// if (noise(x / 50, y / 50) > 0.5) {
						// 	fill('red');
						// }
						// else
						let add_grid = false;
						// const other_colour = '#005fa3';
						const other_colour = '#005fa3';
						const noise_val = p.noise(x / 100, y / 100);
						if (noise_val > 0.5) {
							p.noStroke();
							p.fill(other_colour);
							add_grid = true;
						} else {
							p.noStroke();
							p.fill('black');
						}
						// const r = random();
						// if (r > 0.95) {
						// 	fill('red');
						// }
						// else if (r > 0.9) {
						// 	fill('blue');
						// }
						// else {
						// 	fill('black');
						// }

						p.rect(x, y, 1);
						if (add_grid) {
							p.stroke('black');
							p.strokeWeight(0.1);
							// const threshold = noise_val-0.2;

							const threshold = 1 - 1 / (1 + p.exp(-10 * (2 * (noise_val - 0.5) - 0.5)));

							if (p.random() < threshold) {
								p.stroke('black');
							} else {
								p.stroke(other_colour);
							}
							p.line(x, y, x + 1, y);
							if (p.random() < threshold) {
								p.stroke('black');
							} else {
								p.stroke(other_colour);
							}
							p.line(x + 1, y, x + 1, y + 1);

							if (p.random() < threshold) {
								p.stroke('black');
							} else {
								p.stroke(other_colour);
							}
							p.line(x + 1, y + 1, x, y + 1);

							if (p.random() < threshold) {
								p.stroke('black');
							} else {
								p.stroke(other_colour);
							}
							p.line(x, y + 1, x, y);
						}
					}
				}
				state = next_state(state, RULE);
			}

			//save(`rule${RULE}_${random_seed}.svg`);
			p.noLoop();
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
