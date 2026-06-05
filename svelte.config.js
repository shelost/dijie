import adapter from '@sveltejs/adapter-vercel';
import { vitePreprocess } from '@sveltejs/vite-plugin-svelte';

/** @type {import('@sveltejs/kit').Config} */
const config = {
	preprocess: vitePreprocess(),
	kit: {
		// Pin the runtime so the adapter doesn't try to infer it from the
		// build container's Node version (which can be unsupported).
		adapter: adapter({ runtime: 'nodejs22.x' })
	}
};

export default config;
