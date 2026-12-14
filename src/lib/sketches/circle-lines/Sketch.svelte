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

		const margin = 30;
		const NUM_CIRCLES = 8;
		const MAX_RADIUS = 300;

		type Circle = { center: { x: number; y: number }; radius: number; t_multiplier: number };
		let circles: Circle[] = [];
		let random_seed: number;

		p.setup = () => {
			onClick = () => {
				svgRecorder.save(`circles_${random_seed}_${p.frameCount}.svg`);
			};

			p.createCanvas(p.windowWidth, p.windowHeight);
			svgRecorder = new SvgRecorder(p);
			p.background(255);

			p.fill('black');
			p.strokeWeight(0.1);

			random_seed = p.int(p.random() * 1000000);
			//random_seed = 906328;
			console.log(random_seed);
			p.randomSeed(random_seed);

			for (let i = 0; i < NUM_CIRCLES; i++) {
				const radius = p.random() * MAX_RADIUS;
				circles.push({
					center: {
						x: p.random() * (p.width - p.max(margin, radius)) + p.max(margin, radius),
						y: p.random() * (p.height - p.max(margin, radius)) + p.max(margin, radius)
					},
					radius: radius,
					t_multiplier: 1 / (p.random() * 100)
				});
			}
		};
		function get_circle_point(circle: Circle, theta: number) {
			return {
				x: p.cos(theta) * circle.radius + circle.center.x,
				y: p.sin(theta) * circle.radius + circle.center.y
			};
		}
		p.draw = () => {
			p.strokeWeight(0.1);
			for (let i = 0; i < circles.length; i++) {
				const next_i = (i + 1) % circles.length;
				const first_point = get_circle_point(
					circles[i],
					circles[i].t_multiplier * p.frameCount * 2 * p.PI
				);
				const second_point = get_circle_point(
					circles[next_i],
					circles[next_i].t_multiplier * p.frameCount * 2 * p.PI
				);
				p.line(first_point.x, first_point.y, second_point.x, second_point.y);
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
