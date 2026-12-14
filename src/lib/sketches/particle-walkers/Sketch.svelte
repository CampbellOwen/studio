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
		let debug = false;

		p.setup = () => {
			onClick = () => {
				svgRecorder.save(`walkers_${random_seed}`);
			};

			p.createCanvas(p.windowWidth, p.windowHeight);
			random_seed = p.int(p.random() * 1000000);
			p.randomSeed(random_seed);
			//console.log(random_seed);

			p.background('white');
			p.noLoop();

			svgRecorder = new SvgRecorder(p);
		};

		// svelte-ignore perf_avoid_nested_class
		class Agent {
			pos: p5.Vector;
			history: p5.Vector[];
			heading: number;
			step_size: number;
			chaos: number;
			constructor(origin: p5.Vector, heading: number, step_size: number, chaos: number) {
				this.pos = origin;
				this.history = [this.pos];
				if (heading) {
					this.heading = heading;
				} else {
					this.heading = p.random() * p.TWO_PI;
				}
				this.chaos = chaos;
				this.step_size = step_size;
			}

			step() {
				const deviance = p.map(this.chaos, 0, 1.0, 0, p.PI);
				const angle = this.heading + (p.random() - 0.5) * deviance;
				this.heading = angle;
				this.pos = p5.Vector.add(
					this.pos,
					p.createVector(this.step_size * p.cos(this.heading), this.step_size * p.sin(this.heading))
				);
				this.history.push(this.pos);
			}
		}

		p.draw = () => {
			for (let j = 0; j < 50; j++) {
				const agent = new Agent(
					p.createVector(p.random() * p.width, p.random() * p.height),
					p.random() * p.TWO_PI,
					20,
					p.map(p.random(), 0, 1, 0, 0.3)
				);
				for (let i = 0; i < 50; i++) {
					agent.step();
				}

				for (let i = 1; i < agent.history.length; i++) {
					if (debug) {
						p.circle(agent.history[i - 1].x, agent.history[i - 1].y, 5);
					}
					if (i < agent.history.length - 1) {
						p.push();
						const dx = agent.history[i + 1].x - agent.history[i - 1].x;
						const dy = agent.history[i + 1].y - agent.history[i - 1].y;
						let n = p.createVector(-dy, dx);
						n.normalize();

						if (debug) {
							p.stroke('red');
							p.line(
								agent.history[i].x,
								agent.history[i].y,
								agent.history[i].x + n.x * 10,
								agent.history[i].y + n.y * 10
							);
						}

						n = p.createVector(dy, -dx);
						n.normalize();

						if (debug) {
							p.stroke('blue');
							p.line(
								agent.history[i].x,
								agent.history[i].y,
								agent.history[i].x + n.x * 10,
								agent.history[i].y + n.y * 10
							);
						}
						p.pop();
					}
					if (debug) {
						p.line(
							agent.history[i - 1].x,
							agent.history[i - 1].y,
							agent.history[i].x,
							agent.history[i].y
						);
					}

					for (let k = 0; k < 100; k++) {
						///const choice = p.random();
						const pt = p5.Vector.add(
							agent.history[i],
							p.createVector((p.random() - 0.5) * 100, (p.random() - 0.5) * 100)
						);
						p.push();
						p.stroke('black');
						p.circle(pt.x, pt.y, 1);
						p.pop();
					}
				}

				p.stroke('white');
				p.beginShape();
				for (let i = 1; i < agent.history.length; i++) {
					p.splineVertex(agent.history[i].x, agent.history[i].y);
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
