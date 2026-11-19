// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
	site: 'https://docs.hrvexplorer.com',
	integrations: [
		starlight({
			title: 'HRV Explorer',
			description:
				'Documentation clinique de HRV Explorer : acquisition, analyse de la variabilité cardiaque, interprétation et export.',
			logo: {
				src: './src/assets/app-icon.png',
				alt: 'HRV Explorer',
			},
			favicon: '/favicon.svg',
			// Site mono-langue : le français est servi à la racine.
			// Ajouter une locale ici créera automatiquement le sélecteur de langue.
			locales: {
				root: { label: 'Français', lang: 'fr' },
			},
			social: [],
			disable404Route: true,
			customCss: ['./src/styles/custom.css'],
			head: [
				{ tag: 'meta', attrs: { name: 'theme-color', content: '#0073b3' } },
				{ tag: 'meta', attrs: { name: 'color-scheme', content: 'light dark' } },
			],
			sidebar: [
				{
					label: 'Démarrage',
					items: [{ autogenerate: { directory: 'demarrage' } }],
				},
				{
					label: 'Acquisition',
					items: [{ autogenerate: { directory: 'acquisition' } }],
				},
				{
					label: 'Import & fichiers',
					items: [{ autogenerate: { directory: 'import' } }],
				},
				{
					label: 'Analyse',
					items: [{ autogenerate: { directory: 'analyse' } }],
				},
				{
					label: 'Interprétation',
					items: [{ autogenerate: { directory: 'interpretation' } }],
				},
				{
					label: 'Export & partage',
					items: [{ autogenerate: { directory: 'export' } }],
				},
				{
					label: 'Référence',
					items: [{ autogenerate: { directory: 'reference' } }],
				},
				{
					label: 'Méthodologie',
					items: [{ autogenerate: { directory: 'methodologie' } }],
				},
			],
		}),
		sitemap(),
	],
});
