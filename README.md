# docs.hrvexplorer.com

Documentation clinique de **HRV Explorer**, publiée sur https://docs.hrvexplorer.com.

Le site est un projet [Astro](https://astro.build) + [Starlight](https://starlight.astro.build), sous-domaine du site vitrine [hrvexplorer.com](../hrvexplorer.com).

## Structure

```
.
├── public/               # favicon, robots.txt
├── src/
│   ├── assets/           # icône de l'application
│   ├── content/docs/     # une page = un fichier .md ou .mdx (FR à la racine)
│   ├── content/docs/en/  # traduction anglaise, même arborescence
│   ├── styles/custom.css # identité visuelle (accent, typographie)
│   └── content.config.ts
└── astro.config.mjs      # navigation, logo, i18n, sitemap
```

Chaque répertoire de `src/content/docs/` correspond à un chapitre de la barre latérale : `demarrage`, `acquisition`, `import`, `analyse`, `interpretation`, `export`, `reference`, `methodologie`.

## Langues

Le site est bilingue : le français est servi à la racine, l'anglais sous `/en/`. Chaque traduction reprend l'arborescence et les noms de fichiers du français dans `src/content/docs/en/`.

Pour ajouter l'espagnol ou le russe, déclarer la locale dans `locales` (dans `astro.config.mjs`), puis créer le répertoire correspondant (`src/content/docs/es/`, `src/content/docs/ru/`). Starlight génère alors le sélecteur de langue. Les liens internes des pages traduites doivent porter le préfixe de la locale (`/en/analyse/`, etc.).

## Commandes

| Commande               | Action                                    |
| :--------------------- | :---------------------------------------- |
| `npm install`          | Installe les dépendances                  |
| `npm run dev`          | Serveur local sur `localhost:4321`        |
| `npm run build`        | Build de production dans `./dist/`        |
| `npm run preview`      | Prévisualise le build                     |
| `npm run deploy`       | Déploie `dist/` (Infomaniak, via `astro-deploy`) |

## Déploiement

Le déploiement FTP est décrit dans `.deploy.json` (fichier local, non versionné) :

- hôte : `sv6fab.ftp.infomaniak.com`
- cible : `sites/docs.hrvexplorer.com/`

Le domaine doit être configuré côté Infomaniak comme sous-domaine de `hrvexplorer.com` pointant vers ce répertoire.
