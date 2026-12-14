<script lang="ts">
	import { SvgRecorder } from '#lib/art/svg/index.ts';
	import { meta } from './meta.ts';
	import Panel from '#lib/art/ui/panel/Panel.svelte';
	import { P5Canvas } from 'svelte-p5';
	import p5 from 'p5';

	const sketch = (p: p5) => {
		let svgRecorder: SvgRecorder;
		p.setup = () => {
			p.createCanvas(p.windowWidth, p.windowHeight);
			p.noLoop();

			svgRecorder = new SvgRecorder(p);
		};

		p.draw = () => {
			const num_start_points = 10;
			const margin = 50;
			const perturbation = 50;
			const num_lines = 273;

			//const effective_width = p.width - 2 * margin;
			const effective_height = p.height - 2 * margin;

			const base_dy = effective_height / (num_start_points - 1);

			const start_points = [];
			for (let i = 0; i < num_start_points; i++) {
				const y = margin + i * base_dy + (2 * p.random() - 1) * perturbation;
				const x = margin + p.random() * perturbation;
				start_points.push(p.createVector(x, y));
				// circle(x, y, 10);
			}

			const end_points = [];
			for (let i = 0; i < num_start_points; i++) {
				const y = margin + i * base_dy + (2 * p.random() - 1) * perturbation;
				const x = p.width - margin - p.random() * perturbation;
				end_points.push(p.createVector(x, y));
				// circle(x, y, 10);
			}

			for (let j = 0; j < num_lines; j++) {
				p.beginShape();
				p.noFill();
				for (let i = 0; i < num_start_points; i++) {
					const pt = start_points[i];
					if (i == 0 || i == num_start_points - 1) {
						p.splineVertex(pt.x, pt.y);
					}
					p.splineVertex(pt.x, pt.y);

					const dir = p5.Vector.sub(end_points[i], start_points[i]).normalize();
					dir.mult(2);
					start_points[i].add(dir);
				}
				p.endShape();
			}
		};

		p.keyPressed = () => {
			if (p.key === 's') {
				svgRecorder.save(`moire.svg`);
			}
		};
	};
</script>

<P5Canvas {sketch} />
<Panel title={meta.title} description={meta.description} date={meta.date.toDateString()} />
