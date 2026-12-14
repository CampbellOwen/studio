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

		p.setup = () => {
			onClick = () => {
				svgRecorder.save(`particles_${random_seed}`);
			};

			p.createCanvas(p.windowWidth, p.windowHeight);
			//background(100);
			p.noLoop();

			random_seed = p.int(p.random() * 1000000);
			p.randomSeed(random_seed);

			svgRecorder = new SvgRecorder(p);
		};

		function blob(center: { x: number; y: number }, radius: number, num_particles: number) {
			for (let i = 0; i < num_particles; i++) {
				let x = p.random() * p.width;
				let y = p.random() * p.height;
				const d = p.sqrt(p.pow(x - center.x, 2) + p.pow(y - center.y, 2));
				if (d > radius) {
					continue;
				}

				// x += sin(random() *y/height)*200
				// y+= sin(random() * x / width) * 200;
				x += p.random() * 50;
				y += p.random() * 50;
				const prob = p.noise(x * 0.009, y * 0.009);
				if (p.random() > prob) {
					const choice = p.random();
					if (choice > 0.95) {
						const ran = p.random() * p.TWO_PI;

						p.line(x, y, x + 10 * p.cos(ran), y + 10 * p.sin(ran));
					} else if (choice > 0.9) {
						const r = (5 + p.random() * 10) / 2;
						const pts = [];
						for (let j = 0; j < 3; j++) {
							const theta = p.random() * p.TWO_PI;
							pts.push({
								x: x + p.cos(theta) * r,
								y: y + p.sin(theta) * r
							});
						}
						p.line(pts[0].x, pts[0].y, pts[1].x, pts[1].y);
						p.line(pts[1].x, pts[1].y, pts[2].x, pts[2].y);
						p.line(pts[2].x, pts[2].y, pts[0].x, pts[0].y);
					} else {
						p.circle(x, y, 1);
					}
				}
			}
		}

		p.draw = () => {
			//circle(mouseX, mouseY, 20);

			p.strokeWeight(1);
			p.stroke('black');

			const NUM_PARTICLES = 500000;
			for (let i = 0; i < 1000; i++) {
				const x = p.random() * p.width;
				const y = p.random() * p.height;

				const choice = p.random();
				if (choice > 0.9) {
					const ran = p.random() * p.TWO_PI;

					p.line(x, y, x + 10 * p.cos(ran), y + 10 * p.sin(ran));
				} else if (choice > 0.85) {
					const r = (5 + p.random() * 10) / 2;
					const pts = [];
					for (let j = 0; j < 3; j++) {
						const theta = p.random() * p.TWO_PI;
						pts.push({
							x: x + p.cos(theta) * r,
							y: y + p.sin(theta) * r
						});
					}
					p.line(pts[0].x, pts[0].y, pts[1].x, pts[1].y);
					p.line(pts[1].x, pts[1].y, pts[2].x, pts[2].y);
					p.line(pts[2].x, pts[2].y, pts[0].x, pts[0].y);
				} else {
					p.circle(x, y, 1);
				}
			}

			// 	const R = 200;

			// 	for (let i = 0; i < NUM_PARTICLES; i++) {
			// 		const r = R * sqrt(random())
			// 		const theta = random() * 2 * PI
			// 		circle(
			// 			width/2 + (r * cos(theta)) + (random()*100*noise(r * 0.05)),
			// 			height/2 + (r*sin(theta)) + (random()*100*noise(theta * 0.05)),
			// 			1);

			// 	}

			blob(p.createVector(p.width / 2, p.height / 2), 200, NUM_PARTICLES);
			blob(p.createVector(p.width / 4, p.height / 4), 50, NUM_PARTICLES);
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
