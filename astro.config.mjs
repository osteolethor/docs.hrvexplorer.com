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
				'Documentation de HRV Explorer : acquisition, analyse de la variabilité cardiaque, interprétation et export.',
			logo: {
				src: './src/assets/app-icon.png',
				alt: 'HRV Explorer',
			},
			favicon: '/favicon.svg',
			// Le français est servi à la racine, l'anglais sous /en/.
			// Ajouter une locale ici crée automatiquement le sélecteur de langue.
			locales: {
				root: { label: 'Français', lang: 'fr' },
				en: { label: 'English', lang: 'en' },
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
					translations: { en: 'Getting started' },
					items: [{ autogenerate: { directory: 'demarrage' } }],
				},
				{
					label: 'Acquisition',
					translations: { en: 'Acquisition' },
					items: [{ autogenerate: { directory: 'acquisition' } }],
				},
				{
					label: 'Import & fichiers',
					translations: { en: 'Import & files' },
					items: [{ autogenerate: { directory: 'import' } }],
				},
				{
					label: 'Analyse',
					translations: { en: 'Analysis' },
					items: [{ autogenerate: { directory: 'analyse' } }],
				},
				{
					label: 'Interprétation',
					translations: { en: 'Interpretation' },
					items: [{ autogenerate: { directory: 'interpretation' } }],
				},
				{
					label: 'Export & partage',
					translations: { en: 'Export & sharing' },
					items: [{ autogenerate: { directory: 'export' } }],
				},
				{
					label: 'Référence',
					translations: { en: 'Reference' },
					items: [{ autogenerate: { directory: 'reference' } }],
				},
				{
					label: 'Méthodologie',
					translations: { en: 'Methodology' },
					items: [{ autogenerate: { directory: 'methodologie' } }],
				},
			],
		}),
		sitemap(),
	],
});
