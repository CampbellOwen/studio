interface SketchMetadata {
	title: string;
}

// See https://svelte.dev/docs/kit/types#app.d.ts
// for information about these interfaces
declare global {
	namespace App {
		// interface Error {}
		// interface Locals {}
		interface PageData {
			meta?: SketchMetadata;
		}
		// interface PageState {}
		// interface Platform {}
	}
}

export {};
