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
		let offscreen_canvas: HTMLCanvasElement;
		const INITIAL_WEIGHT = 3;
		let agents: Agent[] = [];
		let randomAgent: () => Agent;
		let done: boolean;
		let agent_num: number;

		type Agent = {
			alive: boolean;
			width: number;
			pos: p5.Vector;
			dir: number;
			children_dir: number;
			death_likeliness: number;
			spawn_tick: number;
			tick: number;
			path: { x: number; y: number }[];
		};

		// eslint-disable-next-line @typescript-eslint/no-unused-vars
		function mark_circle(x: number, y: number, radius: number) {
			const ctx = offscreen_canvas.getContext('2d');
			if (!ctx) {
				return;
			}

			ctx.beginPath();

			ctx.arc(x, y, radius, 0, p.TWO_PI);

			ctx.fill();

			//ctx.commit();
		}

		function mark_line(x1: number, y1: number, x2: number, y2: number, stroke_width: number) {
			const ctx = offscreen_canvas.getContext('2d');
			if (!ctx) {
				return;
			}

			ctx.lineWidth = stroke_width;

			ctx.beginPath();

			ctx.moveTo(x1, y1);

			ctx.lineTo(x2, y2);

			ctx.stroke();

			//ctx.commit();
		}

		// eslint-disable-next-line @typescript-eslint/no-unused-vars
		function occluded(x: number, y: number, width: number) {
			// const ctx = offscreen_canvas.getContext('2d');

			// const pixels = ctx.getImageData(x-(width/2), y-(width/2), width, width);

			// const data = pixels.data;

			// for (let i = 0; i < data.length; i+= 4) {

			//  if (data[i] < 255) {

			//    return true;

			//  }

			// }

			const ctx = offscreen_canvas.getContext('2d');
			if (!ctx) {
				return;
			}

			const pixels = ctx.getImageData(x, y, 1, 1);

			// console.log(pixels);

			const data = pixels.data;

			// console.log(data);

			if (data[0] < 255) {
				return true;
			}

			return false;
		}

		p.setup = () => {
			onClick = () => {
				svgRecorder.save(`agents`);
			};

			done = false;

			agent_num = 0;

			p.createCanvas(p.windowWidth, p.windowHeight);

			offscreen_canvas = document.createElement('canvas');
			offscreen_canvas.width = p.width;
			offscreen_canvas.height = p.height;

			//new OffscreenCanvas(width, height);

			var body = document.getElementsByTagName('body')[0];
			body.appendChild(offscreen_canvas);

			const ctx = offscreen_canvas.getContext('2d');

			if (!ctx) {
				return;
			}
			ctx.fillStyle = 'rgba(255, 255, 255, 1)';

			ctx.rect(0, 0, p.width, p.height);

			ctx.fill();

			//ctx.commit();

			ctx.fillStyle = 'rgba(0, 0, 0, 1)';

			randomAgent = () => ({
				alive: true,
				width: INITIAL_WEIGHT,
				pos: p.createVector(p.random() * p.width, p.random() * p.height),
				dir: p.random() * p.TWO_PI,
				children_dir: (p.random() > 0.5 ? 1 : -1) * (p.PI / 2) + p.random() * (p.PI / 8),
				death_likeliness: p.random() / 500,
				spawn_tick: 20,
				tick: 0,
				path: []
			});

			agents = [randomAgent(), randomAgent()]; //, randomAgent(), randomAgent()];

			svgRecorder = new SvgRecorder(p);
		};

		p.draw = () => {
			if (done) {
				// noprotect

				for (let i = 0; i < 10; i++) {
					if (agent_num >= agents.length) {
						p.noLoop();

						return;
					}

					const agent = agents[agent_num];

					const path = agent.path;

					p.noFill();

					p.stroke('black ');

					p.strokeWeight(INITIAL_WEIGHT);

					p.beginShape();
					p.vertex(path[0].x, path[0].y);
					p.vertex(path[path.length - 1].x, path[path.length - 1].y);

					// 			for (let p_i = 0; p_i < agent.path.length; p_i++) {

					// 				vertex(path[p_i].x, path[p_i].y);

					// 				if (agent_num === 100) {

					// 					console.log(`${path[p_i].x}, ${path[p_i].y}`);

					// 				}

					// 			}

					p.endShape();

					agent_num++;
				}
			} else {
				p.strokeCap(p.SQUARE);

				let live = false;

				let new_agents = [];

				for (let i = 0; i < agents.length; i++) {
					const agent = agents[i];
					if (agent.alive) {
						live = true;
					} else {
						continue;
					}
					if (agent.path && agent.path.length === 0) {
						agent.path.push({
							x: agent.pos.x,
							y: agent.pos.y
						});
					}

					agent.tick++;

					if (agent.alive) {
						live = true;
					} else {
						continue;
					}

					const offset = p.createVector(p.cos(agent.dir), p.sin(agent.dir));

					offset.normalize();

					offset.mult(agent.width);

					const nextPos = p5.Vector.add(agent.pos, offset);

					if (nextPos.x < 0 || nextPos.x > p.width || nextPos.y < 0 || nextPos.y > p.height) {
						agent.path.push({
							x: agent.pos.x,
							y: agent.pos.y
						});
						agent.alive = false;

						//console.log(`${i} is ded`);
						p.noFill();
						p.stroke('black ');
						p.strokeWeight(INITIAL_WEIGHT);
						p.beginShape();
						p.vertex(agent.path[0].x, agent.path[0].y);
						p.vertex(agent.path[agent.path.length - 1].x, agent.path[agent.path.length - 1].y);
						p.endShape();
						agent.path = [];

						continue;
					}

					if (occluded(nextPos.x, nextPos.y, agent.width)) {
						agent.alive = false;
						agent.path.push({
							x: agent.pos.x,
							y: agent.pos.y
						});

						p.noFill();
						p.stroke('black ');
						p.strokeWeight(INITIAL_WEIGHT);
						p.beginShape();
						p.vertex(agent.path[0].x, agent.path[0].y);
						p.vertex(agent.path[agent.path.length - 1].x, agent.path[agent.path.length - 1].y);
						p.endShape();
						agent.path = [];

						//console.log(`${i} is ded`);

						continue;
					}

					p.strokeWeight(agent.width);

					//line(agent.pos.x, agent.pos.y, nextPos.x, nextPos.y);

					mark_line(agent.pos.x, agent.pos.y, nextPos.x, nextPos.y, agent.width);

					// if (random() < agent.death_likeliness) {

					//  agent.alive = false;

					// }

					if (agent.tick >= agent.spawn_tick) {
						agent.tick = 0;

						let new_agent = randomAgent();

						new_agent.width = agent.width > INITIAL_WEIGHT ? agent.width - 1 : INITIAL_WEIGHT;

						new_agent.dir = agent.dir + agent.children_dir;

						const offset = p.createVector(
							p.cos(new_agent.dir) * (agent.width / 2),
							p.sin(new_agent.dir) * (agent.width / 2)
						);

						new_agent.pos = p.createVector(agent.pos.x, agent.pos.y);

						new_agent.pos.add(offset);

						new_agent.spawn_tick = agent.spawn_tick / 2;

						if (new_agent.width === 1) {
							new_agent.spawn_tick = 1;
						}

						new_agents.push(new_agent);
					}

					agent.pos.add(offset);
				}

				if (new_agents.length > 0) {
					live = true;

					for (let i = 0; i < new_agents.length; i++) {
						agents.push(new_agents[i]);
					}
				}

				if (!live) {
					console.log('done');

					//done = true;

					p.noLoop();
				}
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
