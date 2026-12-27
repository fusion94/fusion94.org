// @ts-check

import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
	site: 'https://fusion94.org',
	integrations: [
		mdx(),
		// Unlisted standalone pages stay out of the sitemap.
		sitemap({ filter: (page) => !page.includes('/3d-printing-101') }),
	],
	server: {
		allowedHosts: ['fusion94.test'],
	},
});
