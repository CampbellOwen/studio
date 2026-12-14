<script lang="ts">
	import { P5Canvas } from 'svelte-p5';
	import p5 from 'p5';
	import { SvgRecorder } from '#lib/art/svg/index.ts';
	import { meta } from './meta.ts';
	import Panel from '#lib/art/ui/panel/panel.svelte';
	import type { PanelProperty } from '#lib/art/ui/panel/types.ts';

	type Point = {
		x: number;
		y: number;
	};

	class Bezier {
		a: Point;
		b: Point;
		c: Point;
		d: Point;
		len: number;
		length: number;
		arcLengths: number[];

		constructor(a: Point, b: Point, c: Point, d: Point, len: number = 300) {
			this.a = a;
			this.b = b;
			this.c = c;
			this.d = d;
			this.len = len;
			this.arcLengths = new Array<number>(this.len + 1);
			this.arcLengths[0] = 0;

			let ox = this.x(0);
			let oy = this.y(0);
			let clen = 0;
			for (var i = 1; i <= this.len; i += 1) {
				let x = this.x(i * (1 / this.len)),
					y = this.y(i * (1 / this.len));
				let dx = ox - x,
					dy = oy - y;
				clen += Math.sqrt(dx * dx + dy * dy);
				this.arcLengths[i] = clen;
				ox = x;
				oy = y;
			}
			this.length = clen;
		}

		draw(p: p5) {
			p.bezier(this.a.x, this.a.y, this.b.x, this.b.y, this.c.x, this.c.y, this.d.x, this.d.y);
		}

		map(u: number) {
			var targetLength = u * this.arcLengths[this.len];
			var low = 0,
				high = this.len,
				index = 0;
			while (low < high) {
				index = low + (((high - low) / 2) | 0);
				if (this.arcLengths[index] < targetLength) {
					low = index + 1;
				} else {
					high = index;
				}
			}
			if (this.arcLengths[index] > targetLength) {
				index--;
			}

			var lengthBefore = this.arcLengths[index];
			if (lengthBefore === targetLength) {
				return index / this.len;
			} else {
				return (
					(index + (targetLength - lengthBefore) / (this.arcLengths[index + 1] - lengthBefore)) /
					this.len
				);
			}
		}

		mx(u: number) {
			return this.x(this.map(u));
		}

		my(u: number) {
			return this.y(this.map(u));
		}

		x(t: number) {
			return (
				(1 - t) * (1 - t) * (1 - t) * this.a.x +
				3 * ((1 - t) * (1 - t)) * t * this.b.x +
				3 * (1 - t) * (t * t) * this.c.x +
				t * t * t * this.d.x
			);
		}

		y(t: number) {
			return (
				(1 - t) * (1 - t) * (1 - t) * this.a.y +
				3 * ((1 - t) * (1 - t)) * t * this.b.y +
				3 * (1 - t) * (t * t) * this.c.y +
				t * t * t * this.d.y
			);
		}
	}

	let onClick = $state(() => {});
	let properties: PanelProperty[] = $derived([{ label: 'Save svg', type: 'button', onClick }]);

	const sketch = (p: p5) => {
		let seed: number;
		let svgRecorder: SvgRecorder;

		p.setup = () => {
			p.createCanvas(p.windowWidth, p.windowHeight);
			seed = p.int(Math.random() * 999999);
			svgRecorder = new SvgRecorder(p);

			onClick = () => {
				svgRecorder.save(`fern_${seed}.svg`);
			};

			p.randomSeed(seed);
			p.noiseSeed(seed);

			p.frameRate(5);
		};

		p.draw = () => {
			const DEBUG = false;

			const middle = p.createVector(p.width / 2, p.height / 2);

			// const iters = DEBUG ? 1 : Math.random() * 100;
			const iters = 1;

			for (let iter = 0; iter < iters; iter++) {
				const first = DEBUG
					? middle
					: p.createVector(Math.random() * p.width, Math.random() * p.height);

				//const length = ;
				const length = DEBUG ? 600 : Math.floor(p.random() * 600 + 400);

				//const dir = Math.random() * TWO_PI;
				const dir = DEBUG ? 3 * p.QUARTER_PI : Math.random() * p.TWO_PI;
				const end = p.createVector(
					first.x + Math.floor(length * p.cos(dir)),
					first.y + Math.floor(length * p.sin(dir))
				);

				const midpoint = p5.Vector.sub(end, first);
				midpoint.div(2);
				midpoint.add(first);

				const mid_range = length / 2;

				let r = (mid_range / 2) * p.sqrt(p.random());
				let theta = p.random() * p.TWO_PI;
				const control_1 = p.createVector(
					midpoint.x + r * p.cos(theta),
					midpoint.y + r * p.sin(theta)
				);

				//r = R * sqrt(random())
				//theta = random() * 2 * PI

				const end_range = length / 6;

				r = (end_range / 2) * p.sqrt(p.random());
				theta = p.random() * p.TWO_PI;
				const control_2 = p.createVector(end.x + r * p.cos(theta), end.y + r * p.sin(theta));

				if (DEBUG) {
					p.stroke('green');
					p.circle(midpoint.x, midpoint.y, mid_range);
					p.line(first.x, first.y, control_1.x, control_1.y);
					p.circle(control_1.x, control_1.y, 5);

					p.stroke('red');
					p.circle(end.x, end.y, end_range);
					p.line(end.x, end.y, control_2.x, control_2.y);
					p.circle(control_2.x, control_2.y, 5);

					p.stroke('black');
					p.circle(first.x, first.y, 10);
					p.circle(end.x, end.y, 10);
				}

				p.noFill();

				const bcurve = new Bezier(first, control_1, control_2, end);

				//bcurve.draw();

				const bpoint = (t: number) =>
					p.createVector(
						p.bezierPoint(first.x, control_1.x, control_2.x, end.x, t),
						p.bezierPoint(first.y, control_1.y, control_2.y, end.y, t)
					);
				const btan = (t: number) =>
					p.createVector(
						p.bezierTangent(first.x, control_1.x, control_2.x, end.x, t),
						p.bezierTangent(first.y, control_1.y, control_2.y, end.y, t)
					);
				const bperp = (t: number) => {
					const tang = btan(t);
					return p5.Vector.normalize(p.createVector(tang.y, -tang.x));
				};

				const num_points = 50;

				const step = 1.0 / num_points;
				for (let i = 1; i < num_points; i++) {
					const t = step * i;

					const length_mult = 2 * p.sin(t * p.PI);

					const mt = bcurve.map(t);

					const inner_step = step / p.max(1.1, 2 / length_mult);
					const mt_prev = bcurve.map(t - inner_step);
					const mt_next = bcurve.map(t + inner_step);

					const length_min = length / 100;
					const length_max = length / 15;

					const invert = i % 2 === 0 ? 1 : -1;

					const pt = bpoint(mt);
					const tang = btan(mt);

					const next_pt = bpoint(mt_next);
					const next_perp = bperp(mt_next).mult(invert);

					const prev_pt = bpoint(mt_prev);
					const prev_perp = bperp(mt_prev).mult(invert);

					const tip_length = length_min + length_max * length_mult;
					const perp = p.createVector(tang.y, -tang.x);

					perp.normalize().mult(tip_length).mult(invert);

					const tip = p5.Vector.add(pt, perp);
					if (DEBUG) {
						p.circle(tip.x, tip.y, 2);

						//const next_base = p5.Vector.add(pt, p5.Vector.div(p5.Vector.sub(next_pt, pt), 2));
						p.circle(next_pt.x, next_pt.y, 3);

						//const prev_base = p5.Vector.add(pt, p5.Vector.div(p5.Vector.sub(prev_pt, pt), 2));
						p.circle(prev_pt.x, prev_pt.y, 2);
					}

					//line(next_pt.x, next_pt.y, tip.x, tip.y);

					const next_ctrl_1 = p5.Vector.add(next_pt, p5.Vector.mult(next_perp, tip_length));
					const next_ctrl_2 = p.createVector(tip.x, tip.y);

					p.fill('white');
					p.beginShape();
					p.vertex(next_pt.x, next_pt.y);

					p.bezierVertex(next_ctrl_1.x, next_ctrl_1.y);
					p.bezierVertex(next_ctrl_2.x, next_ctrl_2.y);
					p.bezierVertex(tip.x, tip.y);

					const prev_ctrl_1 = p5.Vector.add(prev_pt, p5.Vector.mult(prev_perp, tip_length));
					const prev_ctrl_2 = p.createVector(tip.x, tip.y);

					p.bezierVertex(prev_ctrl_2.x, prev_ctrl_2.y);
					p.bezierVertex(prev_ctrl_1.x, prev_ctrl_1.y);
					p.bezierVertex(prev_pt.x, prev_pt.y);

					p.endShape(p.CLOSE);

					if (DEBUG) {
						p.stroke('blue');
						//line(x1-tx, y1-ty, x1+tx, y1+ty);
						p.stroke('purple');
						p.line(pt.x - perp.x, pt.y - perp.y, pt.x + perp.x, pt.y + perp.y);

						p.stroke('black');
						p.circle(pt.x, pt.y, 5);
					}

					p.stroke('black');
				}

				p.noFill();
				p.bezier(
					first.x,
					first.y,
					control_1.x,
					control_1.y,
					control_2.x,
					control_2.y,
					end.x,
					end.y
				);
			}

			//noLoop();
		};
		p.keyPressed = () => {
			if (p.key === 's') {
				svgRecorder.save(`fern_${seed}.svg`);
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
