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
		let random_seed: number;

		function get_line_intersection(
			p0_x: number,
			p0_y: number,
			p1_x: number,
			p1_y: number,
			p2_x: number,
			p2_y: number,
			p3_x: number,
			p3_y: number
		) {
			let s1_x, s1_y, s2_x, s2_y;
			s1_x = p1_x - p0_x;
			s1_y = p1_y - p0_y;
			s2_x = p3_x - p2_x;
			s2_y = p3_y - p2_y;

			let s, t;
			s = (-s1_y * (p0_x - p2_x) + s1_x * (p0_y - p2_y)) / (-s2_x * s1_y + s1_x * s2_y);
			t = (s2_x * (p0_y - p2_y) - s2_y * (p0_x - p2_x)) / (-s2_x * s1_y + s1_x * s2_y);

			if (s >= 0 && s <= 1 && t >= 0 && t <= 1) {
				// Collision detected
				return p.createVector(p0_x + t * s1_x, p0_y + t * s1_y);
			}

			return undefined;
		}

		p.setup = () => {
			onClick = () => {
				svgRecorder.save(`dots_${random_seed}.svg`);
			};

			p.createCanvas(p.windowWidth, p.windowHeight);

			random_seed = p.int(p.random() * 1000000);
			//random_seed = 621408;
			p.randomSeed(random_seed);
			console.log(random_seed);

			svgRecorder = new SvgRecorder(p);
		};

		p.draw = () => {
			// background('black');
			// stroke('white');
			p.fill('black');

			// translate(width / 10, height / 1.1);
			p.translate(0, p.height);
			p.scale(1, -1);

			let lights = [
				//];
				{
					max_theta: p.PI / 3,
					min_theta: p.PI / 9,
					origin: p.createVector(0, 0),
					color: '#2274A5'
				},
				{
					max_theta: p.TWO_PI - p.PI / 9,
					min_theta: p.TWO_PI - p.PI / 3,
					origin: p.createVector(0, p.height),
					color: '#F75C03'
				},
				{
					max_theta: p.PI + p.PI / 9,
					min_theta: p.PI + p.PI / 3,
					origin: p.createVector(p.width, p.height),
					color: '#F1C40F'
				},
				{
					max_theta: p.PI - p.PI / 3,
					min_theta: p.PI - p.PI / 9,
					origin: p.createVector(p.width, 0),
					color: '#D90368'
				}
			];

			// for (let i = 0; i < 5; i++) {
			// 	lights.push({
			// 		max_theta: random() * TWO_PI,
			// 		min_theta: random() * TWO_PI,
			// 		origin: createVector(random() * width, random() * height)
			// 	});
			// }

			const max_r = 1900;

			//rotate(PI / 8);

			let lines = [];
			// for (let i = 0; i < 5; i++) {
			// 	lines.push({
			// 		start: createVector(
			// 			random() * width,
			// 			random() * height
			// 		),
			// 		end: createVector(random() * width, random() * height)
			// 	});
			// }

			lines.push(
				{
					start: p.createVector(p.width / 2 - 100, p.height / 2 - 100),
					end: p.createVector(p.width / 2 + 100, p.height / 2 - 100)
				},
				{
					start: p.createVector(p.width / 2 + 100, p.height / 2 - 100),
					end: p.createVector(p.width / 2 + 100, p.height / 2 + 100)
				},
				{
					start: p.createVector(p.width / 2 - 100, p.height / 2 + 100),
					end: p.createVector(p.width / 2 + 100, p.height / 2 + 100)
				},
				{
					start: p.createVector(p.width / 2 - 100, p.height / 2 - 100),
					end: p.createVector(p.width / 2 - 100, p.height / 2 + 100)
				}
			);

			//for (let i = 0; i < lines.length; i++) {
			//	let l = lines[i];
			//	//console.log(l);
			//	// line(l.start.x, l.start.y, l.end.x, l.end.y);
			//}

			for (let light_i = 0; light_i < lights.length; light_i++) {
				const { min_theta, max_theta, origin, color: col } = lights[light_i];

				p.beginShape();

				for (let i = 0; i < 20000; i++) {
					const theta = min_theta + p.random() * (max_theta - min_theta);
					const r = 10 + p.sqrt(p.random()) * max_r;

					let pt = p.createVector(p.cos(theta) * r, p.sin(theta) * r);
					pt.add(origin);
					if (pt.x > p.width || pt.x < 0 || pt.y > p.height || pt.y < 0) {
						continue;
					}

					let occluded = false;
					for (let line_i = 0; line_i < lines.length; line_i++) {
						const line = lines[line_i];
						if (
							get_line_intersection(
								origin.x,
								origin.y,
								pt.x,
								pt.y,
								line.start.x,
								line.start.y,
								line.end.x,
								line.end.y
							)
						) {
							occluded = true;
						}
					}

					if (occluded) {
						// stroke('indigo');
						// fill('indigo');
						// circle(pt.x, pt.y, 2);
					}

					if (!occluded) {
						p.stroke(col);
						p.fill(col);
						p.circle(pt.x, pt.y, 2);
					}
				}
				p.endShape();
			}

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
