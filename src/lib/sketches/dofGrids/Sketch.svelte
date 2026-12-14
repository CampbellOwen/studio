<script lang="js">
	/* eslint-disable @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-unsafe-member-access, @typescript-eslint/no-unsafe-call */
	import { P5Canvas } from 'svelte-p5';
	import Panel from '#lib/art/ui/panel/panel.svelte';
	import { meta } from './meta';
	let onRender = $state(() => {});
	let onSave = $state(() => {});

	let e = $state({ type: 'numberslider', min: 0.0, max: 5.0, value: 1.2, label: 'e' });
	let m = $state({ type: 'numberslider', min: 0.0, max: 5.0, value: 0.6, label: 'm' });

	let properties = $derived([
		m,
		e,
		{ type: 'button', label: 'Render', onClick: onRender },
		{ type: 'button', label: 'Save image', onClick: onSave }
	]);

	function createGrid(cols, rows, spacing) {
		let grid = {
			nodes: [],
			edges: [],
			w: cols,
			h: rows,
			spacing: spacing
		};

		for (let row = 0; row < rows; row++) {
			const y = row * spacing;
			for (let col = 0; col < cols; col++) {
				const x = col * spacing;
				grid.nodes.push({
					pos: { x: x, y: y, z: 0 },
					velocity: { x: 0, y: 0 },
					accel: { x: 0, y: 0 }
				});
				const curr_index = grid.nodes.length - 1;
				if (row > 0) {
					const above = curr_index - cols;
					grid.edges.push({ from: above, to: curr_index });
				}
				if (col > 0) {
					grid.edges.push({ from: curr_index - 1, to: curr_index });
				}
			}
		}

		return grid;
	}

	const sketch = (p) => {
		function randSphere(radius) {
			var u = p.random();
			var v = p.random();
			var theta = u * 2.0 * p.PI;
			var phi = p.acos(2.0 * v - 1.0);
			var r = Math.cbrt(p.random() * radius);
			var sinTheta = p.sin(theta);
			var cosTheta = p.cos(theta);
			var sinPhi = p.sin(phi);
			var cosPhi = p.cos(phi);
			var x = r * sinPhi * cosTheta;
			var y = r * sinPhi * sinTheta;
			var z = r * cosPhi;
			return { x: x, y: y, z: z };
		}
		let grid = null;
		let offset_x = 0;
		let offset_y = 0;
		let offset_z = 0;

		p.setup = () => {
			p.createCanvas(750, p.windowHeight);
			p.frameRate(30);

			onSave = () => {
				p.saveCanvas('gridswdof.png');
			};

			grid = createGrid(7, 12, 50);
			console.log(grid);
			offset_x = p.width / 2 - ((grid.w - 1) * grid.spacing) / 2;
			offset_y = p.height / 2 - ((grid.h - 1) * grid.spacing) / 2;

			p.background('black');
			p.stroke('white');
			p.strokeWeight(8);

			let d_perturb = 400 / grid.h; // % of spacing

			grid.nodes.forEach((node, i) => {
				const row = p.floor(i / grid.h);
				const perturb = (row + 1) * d_perturb;
				const perturb_amount = 20; //grid.spacing * (perturb / 100);

				console.log(`i: ${i}, row: ${row}, perturb: ${perturb}, perturb_amount: ${perturb_amount}`);

				node.pos.x += p.random(2 * perturb_amount) - perturb_amount;
				node.pos.y += p.random(2 * perturb_amount) - perturb_amount;
				node.pos.z += p.random(2 * perturb_amount) - perturb_amount;
				// node.accel.x += (random(8) - 4) / 500;
				// node.accel.y += (random(8) - 4) / 500;
				// node.velocity.x += node.accel.x;
				// node.velocity.y += node.accel.y;
				// node.pos.x += node.velocity.x;
				// node.pos.y += node.velocity.y;

				//point(offset_x + node.pos.x, offset_y + node.pos.y);
				grid.nodes[i] = node;
			});

			onRender();
		};

		p.draw = () => {};
		onRender = () => {
			p.background('black');

			p.strokeWeight(2);
			p.stroke('rgba(255, 255, 255, 0.05)');

			grid.edges.forEach((edge, j) => {
				const from = grid.nodes[edge.from];
				const to = grid.nodes[edge.to];

				const len = p.sqrt((from.pos.x - to.pos.x) ** 2 + (from.pos.y - to.pos.y) ** 2);

				//console.log(`from: ${from}, to: ${to}`);
				for (let i = 0; i < len * 50; i++) {
					const t = p.random();

					const pt = {
						x: p.lerp(offset_x + from.pos.x, offset_x + to.pos.x, t),
						y: p.lerp(offset_y + from.pos.y, offset_y + to.pos.y, t),
						z: p.lerp(offset_z + from.pos.z, offset_z + to.pos.z, t)
					};

					const center = { x: p.width / 2, y: p.height / 2, z: 0 };
					const dist =
						p.sqrt((pt.x - center.x) ** 2 + (pt.y - center.y) ** 2 + (pt.z - center.z) ** 2) / 2;
					//const dist = pt.z - center.z;

					const f = 0.01;
					// const m = 0.1;
					// const e = 2;

					const r = m.value * p.pow(p.abs(f - dist), e.value);

					let offset = randSphere(r);

					if (i == 0 && j == 0) {
						console.log(`point:\n\tx: ${pt.x}\n\ty: ${pt.y}`);
						console.log(`dist: ${dist}, r: ${r}, offset: `, offset);
					}
					//console.log(offset)

					p.point(pt.x + offset.x, pt.y + offset.y);
				}

				// line(offset_x + from.pos.x, offset_y + from.pos.y, offset_x + to.pos.x, offset_y + to.pos.y);
			});
		};
	};
</script>

<Panel
	title={meta.title}
	description={meta.description}
	date={meta.date.toLocaleDateString()}
	bind:properties
/>
<P5Canvas {sketch} />
