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

			const aspect_ratio = 9 / 11;
			if (p.windowWidth > p.windowHeight) {
				p.createCanvas(aspect_ratio * p.windowHeight, p.windowHeight);
			} else {
				p.createCanvas(p.windowWidth, p.windowWidth / aspect_ratio);
			}

			p.noLoop();

			svgRecorder = new SvgRecorder(p);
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

			const square_size = 50;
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

					p.strokeWeight(0.01);
					p.stroke('black');
					p.noFill();

					const l = -0.2;
					const r = 1.2;

					if (curr === 0) {
						for (let i = 0; i < 10; i++) {
							const r = p.random() * 0.5;
							p.circle(x + p.random(), y + p.random(), r);
						}
					} else if (curr === 1) {
						for (let i = 0; i < 10; i++) {
							const p1 = p.createVector(x + p.random(l, r), y + p.random(l, r));
							const p2 = p.createVector(x + p.random(l, r), y + p.random(l, r));
							p.line(p1.x, p1.y, p2.x, p2.y);
						}
					} else if (curr === 2) {
						for (let i = 0; i < 5; i++) {
							const p1 = p.createVector(x + p.random(), y + p.random());
							const p2 = p.createVector(x + p.random(), y + p.random());
							const p3 = p.createVector(x + p.random(), y + p.random());
							p.line(p1.x, p1.y, p2.x, p2.y);
							p.line(p2.x, p2.y, p3.x, p3.y);
							p.line(p3.x, p3.y, p1.x, p1.y);
						}
					}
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
