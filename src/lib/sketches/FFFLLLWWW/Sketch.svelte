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

		p.setup = () => {
			onClick = () => {
				svgRecorder.save(`FFFLLLWWW-${RANDOM_SEED}.svg`);
			};

			const aspect_ratio = 9 / 12;
			p.createCanvas(p.windowHeight * aspect_ratio, p.windowHeight);
			//background(100);

			RANDOM_SEED = p.int(p.random() * 1000000);
			//RANDOM_SEED = 988349;
			//RANDOM_SEED = 655947;
			//RANDOM_SEED = 191740;
			//RANDOM_SEED = 276790;
			console.log(RANDOM_SEED);
			p.randomSeed(RANDOM_SEED);
			p.noiseSeed(RANDOM_SEED);

			p.noLoop();

			svgRecorder = new SvgRecorder(p);
		};

		p.draw = () => {
			const NUM_PARTICLES = 10000;
			const NUM_STEPS = 40;
			const STEP_SIZE = 5;
			const NOISE_RES = 500;

			const NUM_CIRCLES = 3;
			const MIN_RADIUS = 50;
			const MAX_RADIUS = 300;

			let particles = [];
			for (let i = 0; i < NUM_PARTICLES; i++) {
				const pos = p.createVector(p.random() * p.width, p.random() * p.height);
				//const pos = createVector(noise((i*2)*100) * width, noise(((i*2)*100) + 5) * height);
				//const pos = createVector(i * (width / NUM_PARTICLES), 30);
				// const w = sqrt(NUM_PARTICLES);
				// const wid = width / w;
				// const pos = createVector((i / w) * wid, (i % w) * wid);
				particles.push({
					pos,
					dir: p.createVector(0, -1)
				});
			}

			let circles = [];
			for (let i = 0; i < NUM_CIRCLES; i++) {
				circles.push({
					pos: p.createVector(p.random() * p.width, p.random() * p.height),
					r: MIN_RADIUS + p.random() * (MAX_RADIUS - MIN_RADIUS),
					angle: p.random() * p.TWO_PI
				});
			}

			circles.sort((a, b) => (a.r < b.r ? 1 : a.r > b.r ? -1 : 0));

			p.strokeWeight(1);

			// noprotect
			for (let i = 0; i < NUM_PARTICLES; i++) {
				const particle = particles[i];
				p.beginShape();
				p.noFill();

				let enteredCircle = false;

				const num_steps = NUM_STEPS - 0.9 * NUM_STEPS * p.noise(i * 0.005);
				for (let step = 0; step < num_steps; step++) {
					p.splineVertex(particle.pos.x, particle.pos.y);

					const noise_val = p.noise(particle.pos.x / NOISE_RES, particle.pos.y / NOISE_RES);
					let angle = noise_val * p.TWO_PI;
					// if (angle > (PI/8) && angle < ((PI / 2)-(PI/8))) {
					// 	angle = PI / 4;
					// } else if (angle < ((1.5 * PI)-(PI/8)) && angle > (PI + (PI/8))) {
					// 	angle = PI * 1.25;
					// }

					//stroke('#337357');
					const orig_angle = angle;
					let in_circle = false;
					for (let circle_i = 0; circle_i < NUM_CIRCLES; circle_i++) {
						const circle = circles[circle_i];
						if (p5.Vector.sub(particle.pos, circle.pos).mag() < circle.r) {
							//if (!enteredCircle) {
							//	p.endShape();
							//}
							//stroke('#7BA895');

							in_circle = true;
							enteredCircle = true;
							const angle_dist = p.min(
								p.abs(orig_angle - circle.angle),
								p.TWO_PI - orig_angle + circle.angle
							);
							const angle_2dist = p.min(
								p.abs(orig_angle - (circle.angle + p.PI)),
								p.TWO_PI - orig_angle + (circle.angle + p.PI)
							);

							if (angle_dist < angle_2dist) {
								angle = circle.angle;
							} else {
								angle = circle.angle + p.PI;
							}
						}
					}

					if (enteredCircle && !in_circle) {
						enteredCircle = false;
						p.endShape();
						p.beginShape();
						p.stroke('black');
					}

					const dxdy = p.createVector(p.cos(angle) * STEP_SIZE, p.sin(angle) * STEP_SIZE);
					particle.pos.add(dxdy);

					if (
						particle.pos.x < 0 ||
						particle.pos.x > p.width ||
						particle.pos.y < 0 ||
						particle.pos.y > p.height
					) {
						break;
					}
					// Russian Roulette
					const val = step / (NUM_STEPS * 5);
					if (p.random() < val) {
						//console.log("KILLED");
						//break;
					}
				}
				p.endShape();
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
