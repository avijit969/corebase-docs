// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

// https://astro.build/config
export default defineConfig({
	integrations: [
		starlight({
			title: 'CoreBase Docs',
			customCss: [
				'./src/styles/custom.css',
			],
			social: [
				{ icon: "github", label: "GitHub", href: "https://github.com/corebase/corebase" },
				{ icon: "twitter", label: "Twitter", href: "https://twitter.com/corebase" },
			],
			sidebar: [
				{
					label: 'Getting Started',
					items: [
						{ label: 'Introduction', slug: 'guides/introduction' },
						{ label: 'Installation', slug: 'guides/installation' },
					],
				},
				{
					label: 'API Reference',
					autogenerate: { directory: 'reference' },
				},
			],
		}),
	],
});
