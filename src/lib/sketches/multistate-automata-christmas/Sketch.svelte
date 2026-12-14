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
		let RULE: number[];
		let BASE: number;

		p.setup = () => {
			onClick = () => {
				svgRecorder.save(`3s1d_${rule_to_int(RULE, BASE)}`);
			};

			p.createCanvas(p.windowWidth, p.windowHeight);

			svgRecorder = new SvgRecorder(p);
			p.noLoop();
		};
		function rule_length(num_states: number, neighbourhood_size: number): number {
			return p.pow(num_states, neighbourhood_size);
		}

		function generate_rule(num_states: number, neighbourhood_size: number): number[] {
			const length = rule_length(num_states, neighbourhood_size);
			return Array.apply(null, Array(length)).map(() => p.floor(p.random() * num_states));
		}

		function next_state(num_states: number, rule: number[], neighbourhood: number[]) {
			// console.log(neighbourhood);
			const state = neighbourhood.map((state) => state.toString()).reduce((acc, val) => val + acc);
			const index = parseInt(state, num_states);

			return rule[index];
		}

		function rule_to_int(rule: number[], base: number): number {
			return parseInt(
				rule.reduce((str, x) => x.toString() + str, ''),
				base
			);
		}

		p.draw = () => {
			BASE = 3;

			RULE = generate_rule(BASE, 3);

			// console.log(rule);
			console.log(rule_to_int(RULE, BASE));

			const square_size = 30;
			const grid_x = 10;
			const grid_y = 20;
			const margin_x = p.floor((p.width - square_size * grid_x) / 2);

			const margin_y = p.floor((p.height - square_size * grid_y) / 2);

			//floor((height - (2 * margin- 300)) / square_size);

			// console.log(margin);

			p.translate(margin_x, margin_y);
			p.scale(square_size, square_size);

			let curr_state = Array.apply(null, Array(grid_x)).map(() => p.floor(p.random() * BASE));
			let new_state = Array.apply(null, Array(grid_x)).map(() => 0);

			for (let y = 0; y < grid_y; y++) {
				// console.log(curr_state);
				for (let x = 0; x < grid_x; x++) {
					const left_index = x - 1 < 0 ? grid_x - 1 : x - 1;
					const right_index = (x + 1) % grid_x;

					const curr = curr_state[x];

					const neighbourhood = [curr_state[left_index], curr, curr_state[right_index]];

					// console.log(neighbourhood);

					const next = next_state(BASE, RULE, neighbourhood);
					new_state[x] = next;

					// console.log({
					// 	x,
					// 	y,
					// 	left_index,
					// 	right_index,
					// 	neighbourhood,
					// 	next,
					// 	curr
					// });

					if (curr === 0) {
						continue;
					} else if (curr === 1) {
						p.fill('red');
					} else if (curr === 2) {
						p.fill('green');
					}
					p.noStroke();
					p.rect(x, y, 1, 1);
				}

				curr_state = [...new_state];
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
