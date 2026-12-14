import p5 from 'p5';

type ShapeCollectionWithSvg = p5.ShapeCollection & { toSVGElement(visitor: unknown): void };

const recordShape = (p: p5) => {
	const shape = p.createShape() as ShapeCollectionWithSvg;
	shape.begin({ draw: true });
	return shape;
};

class SvgCollection extends p5.ShapeCollection {
	#p: p5;
	#segments: ShapeCollectionWithSvg[] = [];
	#current: ShapeCollectionWithSvg;

	constructor(p: p5) {
		super();
		this.#p = p;
		this.#current = recordShape(p);
	}

	toSVGElement(visitor: unknown) {
		this.#current.end();
		this.#segments.push(this.#current);
		this.#segments.forEach((s) => s.toSVGElement(visitor));
		this.#current = recordShape(this.#p);
	}
}

export class SvgRecorder {
	#p: p5;
	#collection: SvgCollection;

	constructor(p: p5) {
		this.#p = p;
		this.#collection = new SvgCollection(this.#p);
	}

	save(filename: string) {
		this.#p.saveSVG(this.#collection, filename);
	}
}
