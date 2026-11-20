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
│   ├── content/docs/{en,es,ru}/ # traductions, même arborescence
│   ├── styles/custom.css # identité visuelle (accent, typographie)
│   └── content.config.ts
└── astro.config.mjs      # navigation, logo, i18n, sitemap
```

Chaque répertoire de `src/content/docs/` correspond à un chapitre de la barre latérale : `demarrage`, `acquisition`, `import`, `analyse`, `interpretation`, `export`, `reference`, `methodologie`.

## Langues

Le site est quadrilingue : français à la racine, anglais sous `/en/`, espagnol sous `/es/` et russe sous `/ru/`. Chaque traduction reprend l'arborescence et les noms de fichiers du français.

Pour ajouter une langue, déclarer la locale dans `locales` (dans `astro.config.mjs`), ajouter ses libellés dans `translations` pour chaque chapitre de la barre latérale, puis créer le répertoire correspondant dans `src/content/docs/`. Starlight génère le sélecteur de langue. Les liens internes des pages traduites doivent porter le préfixe de la locale (`/en/analyse/`, `/es/analyse/`, etc.).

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
