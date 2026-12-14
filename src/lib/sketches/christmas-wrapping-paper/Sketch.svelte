<script lang="ts">
	import { P5Canvas } from 'svelte-p5';
	import p5 from 'p5';
	import { meta } from './meta.ts';
	import Panel from '#lib/art/ui/panel/Panel.svelte';

	const sketch = (p: p5) => {
		const palette = ['red', 'green'];

		function other_diagonals(
			x: number,
			y: number,
			width: number,
			height: number,
			num_lines: number
		) {
			const d_i = 1 / num_lines;
			let counter = 0;
			for (let i = 0; i < 1.0; i += d_i) {
				p.stroke(palette[counter % palette.length]);
				counter++;
				//line(x, y+(i * height), x+(i * width), y);
				p.line(x, height + y - i * height, x + i * width, y + height);
			}

			counter++;
			for (let i = 0; i < 1.0; i += d_i) {
				p.stroke(palette[counter % palette.length]);
				counter++;

				//line(x+(i * width), y+height, x+width, y+(i * height));
				p.line(x + i * width, y, x + width, y + height - i * height);
			}
		}

		function diagonals(x: number, y: number, width: number, height: number, num_lines: number) {
			const d_i = 1 / num_lines;
			let counter = 0;
			for (let i = 0; i < 1.0; i += d_i) {
				p.stroke(palette[counter % palette.length]);
				counter++;
				p.line(x, y + i * height, x + i * width, y);
			}

			for (let i = 0; i < 1.0; i += d_i) {
				p.stroke(palette[counter % palette.length]);
				counter++;

				p.line(x + i * width, y + height, x + width, y + i * height);
			}
		}
		p.setup = () => {
			p.createCanvas(p.windowWidth, p.windowHeight);
			p.noLoop();
		};

		p.draw = () => {
			p.strokeWeight(5);
			const grid_size = 100;
			const funcs = [diagonals, other_diagonals];
			for (let x = 0; x < p.width; x += grid_size) {
				for (let y = 0; y < p.height; y += grid_size) {
					const func = funcs[p.floor(p.random() * funcs.length)];
					func(x, y, grid_size, grid_size, 9);
				}
			}
		};
	};
</script>

<P5Canvas {sketch} />
<Panel title={meta.title} description={meta.description} date={meta.date.toLocaleDateString()} />
