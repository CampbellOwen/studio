<script lang="js">
	import { SvgRecorder } from '#lib/art/svg/index.ts';
	import { meta } from './meta.ts';
	import Panel from '#lib/art/ui/panel/Panel.svelte';
	/* eslint-disable @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-unsafe-member-access, @typescript-eslint/no-unsafe-call */
	import { P5Canvas } from 'svelte-p5';

	const sketch = (p) => {
		let random_seed;
		let scale_noise;
		let scale_time;
		let scale_r;
		let svgRecorder;
		p.setup = () => {
			p.createCanvas(p.windowWidth, p.windowHeight);
			random_seed = p.int(p.random() * 1000000);
			p.randomSeed(random_seed);
			p.noiseSeed(random_seed);

			// eslint-disable-next-line @typescript-eslint/no-unsafe-argument
			svgRecorder = new SvgRecorder(p);

			scale_noise = 1000 + p.random() * 500; //750 + (random() * 500);
			scale_time = 20 + p.random() * 100;
			scale_r = 250 + p.random() * 200;
		};

		p.draw = () => {
			//circle(mouseX, mouseY, 20);
			//const scale_noise = 1000;
			//const scale_time = 100;

			const t = p.millis() / scale_time;
			const n = p.noise((p.mouseX + t) / scale_noise, (p.mouseY + t) / scale_noise);
			const n2 = p.noise((p.mouseX / scale_noise) * 10, (p.mouseY / scale_noise) * 10);

			const angle = n * p.TWO_PI;

			//const r = 400 * n2;
			const r = scale_r * n2;

			const a = r * p.cos(angle);
			const o = r * p.sin(angle);

			const first_x = p.mouseX - o;
			const first_y = p.mouseY - a;

			const second_x = p.mouseX + o;
			const second_y = p.mouseY + a;

			//console.log(n);

			//circle(mouseX, mouseY, n * 10);
			//line(mouseX, mouseY, mouseX + (10 * cos(angle)), mouseY + (10 * sin(angle)))
			if (p.mouseIsPressed) p.line(first_x, first_y, second_x, second_y);
		};

		p.keyPressed = () => {
			if (p.key === 's') {
				svgRecorder.save(`moire_${random_seed}.svg`);
			}
		};
	};
</script>

<P5Canvas {sketch} />
<Panel title={meta.title} description={meta.description} date={meta.date.toDateString()} />
