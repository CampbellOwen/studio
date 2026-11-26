// p5 accesses `document` at import time, so this page must render client-side only.
export const ssr = false;

export const _meta: App.PageData['meta'] = { title: 'Fern' };

export const load = () => {
	return {
		meta: _meta
	};
};
