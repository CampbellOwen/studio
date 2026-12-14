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
		type Agent = { pos: p5.Vector; velocity: p5.Vector; mass: number };
		let agents: Agent[] = [];
		let sun: Agent;

		const NUM_AGENTS = 30;
		const NUM_STEPS = 30;
		const G = 10;
		let random_seed: number;

		const aspect_ratio = 0.7047619;

		p.setup = () => {
			onClick = () => {
				svgRecorder.save(`gravity_${random_seed}.svg`);
			};

			p.createCanvas(p.windowHeight * aspect_ratio, p.windowHeight);
			svgRecorder = new SvgRecorder(p);

			random_seed = p.int(p.random() * 1000000);
			//srandom_seed = 554277;
			console.log(random_seed);
			p.randomSeed(random_seed);

			//background(100);
			for (let i = 0; i < NUM_AGENTS; i++) {
				agents.push({
					pos: p.createVector(p.random() * p.width, p.random() * p.height),
					velocity: p.createVector(p.random() * 10, p.random() * 10),
					mass: 20
				});
			}

			sun = {
				pos: p.createVector(p.width / 2, p.height / 2),
				velocity: p.createVector(0, 0),
				mass: 500
			};

			const red_i = p.int(p.random() * agents.length);

			for (let agent_i = 0; agent_i < agents.length; agent_i++) {
				p.beginShape();
				if (agent_i == red_i) {
					p.stroke('red');
				} else {
					p.stroke('black');
				}
				p.noFill();
				for (let i = 0; i < NUM_STEPS; i++) {
					run_agent(agents[agent_i]);
				}
				p.endShape();
			}

			p.noLoop();
		};
		function run_agent(agent: Agent) {
			p.splineVertex(agent.pos.x, agent.pos.y, 20);
			agent.pos.add(agent.velocity);

			const force_dir = p5.Vector.sub(sun.pos, agent.pos);
			//console.log(force_dir);
			const force = (G * (agent.mass * sun.mass)) / force_dir.mag() ** 2;
			//console.log(force);

			force_dir.normalize().mult(force);

			agent.velocity.add(force_dir);
		}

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
