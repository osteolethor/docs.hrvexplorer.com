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
			// Le français est servi à la racine ; en, es et ru sous /en/, /es/ et /ru/.
			// Ajouter une locale ici crée automatiquement le sélecteur de langue.
			locales: {
				root: { label: 'Français', lang: 'fr' },
				en: { label: 'English', lang: 'en' },
				es: { label: 'Español', lang: 'es' },
				ru: { label: 'Русский', lang: 'ru' },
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
					translations: { en: 'Getting started', es: 'Primeros pasos', ru: 'Начало работы' },
					items: [{ autogenerate: { directory: 'demarrage' } }],
				},
				{
					label: 'Acquisition',
					translations: { en: 'Acquisition', es: 'Adquisición', ru: 'Запись данных' },
					items: [{ autogenerate: { directory: 'acquisition' } }],
				},
				{
					label: 'Import & fichiers',
					translations: { en: 'Import & files', es: 'Importar y archivos', ru: 'Импорт и файлы' },
					items: [{ autogenerate: { directory: 'import' } }],
				},
				{
					label: 'Analyse',
					translations: { en: 'Analysis', es: 'Análisis', ru: 'Анализ' },
					items: [{ autogenerate: { directory: 'analyse' } }],
				},
				{
					label: 'Interprétation',
					translations: { en: 'Interpretation', es: 'Interpretación', ru: 'Интерпретация' },
					items: [{ autogenerate: { directory: 'interpretation' } }],
				},
				{
					label: 'Export & partage',
					translations: { en: 'Export & sharing', es: 'Exportar y compartir', ru: 'Экспорт и обмен' },
					items: [{ autogenerate: { directory: 'export' } }],
				},
				{
					label: 'Référence',
					translations: { en: 'Reference', es: 'Referencia', ru: 'Справочник' },
					items: [{ autogenerate: { directory: 'reference' } }],
				},
				{
					label: 'Méthodologie',
					translations: { en: 'Methodology', es: 'Metodología', ru: 'Методология' },
					items: [{ autogenerate: { directory: 'methodologie' } }],
				},
			],
		}),
		sitemap(),
	],
});
