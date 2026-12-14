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

		let palette =
			// ['#5F464B','#8E4A49','#7DAA92'];
			['#000F08', '#136F63', '#E0CA3C'];

		p.setup = () => {
			onClick = () => {
				svgRecorder.save(`3s1d_${rule_to_int(RULE, BASE)}`);
			};

			const aspect_ratio = 9 / 11;
			if (p.windowWidth > p.windowHeight) {
				p.createCanvas(aspect_ratio * p.windowHeight, p.windowHeight);
			} else {
				p.createCanvas(p.windowWidth, p.windowWidth / aspect_ratio);
			}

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
			//RULE = int_to_rule(2030455357416, BASE, 27);

			console.log(RULE);

			// console.log(rule);
			//console.log(rule_to_int(RULE, BASE));
			// const num = rule_to_int(RULE,BASE)
			// console.log(num);

			// console.log(int_to_rule(num, BASE, 27));

			const square_size = 40;
			const grid_x = 20;

			const margin = p.floor((p.width - square_size * grid_x) / 2);

			const grid_y = p.floor((p.height - 2 * margin) / square_size);

			// console.log(margin);

			p.translate(margin, margin);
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

					// 			if (curr === 0) {
					// 				fill('#233D4D');
					// 			} else if (curr === 1) {
					// 				fill('#FE7F2D');

					// 			} else if (curr === 2) {
					// 				fill('#FCCA46');
					// 			}

					p.fill(palette[curr % palette.length]);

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
