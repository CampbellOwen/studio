<script lang="ts">
	import { P5Canvas } from 'svelte-p5';
	import p5 from 'p5';
	import { meta } from './meta.ts';
	import Panel from '#lib/art/ui/panel/Panel.svelte';

	const sketch = (p: p5) => {
		p.setup = () => {
			p.createCanvas(p.windowWidth, p.windowHeight);
			p.noLoop();
		};

		p.draw = () => {
			p.strokeWeight(0.1);
			for (let y = 0; y < p.height; y += 25) {
				for (let x = 0; x < p.width; x += 25) {
					p.line(0, y, x, 0);
					p.line(p.height, p.height - y, p.width - x, p.width);
				}
			}
		};
	};
</script>

<P5Canvas {sketch} />
<Panel title={meta.title} description={meta.description} date={meta.date.toLocaleDateString()} />
