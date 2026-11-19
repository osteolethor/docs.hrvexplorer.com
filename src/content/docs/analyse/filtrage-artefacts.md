---
title: Correction des artefacts
description: Choisir l'intensité du filtre appliqué aux battements aberrants.
sidebar:
  order: 5
---

Le sélecteur de la barre supérieure règle l'intensité de correction des battements anormaux. Cinq niveaux sont proposés, avec des seuils d'autant plus stricts que la correction est forte.

| Niveau | Seuil de correction |
| --- | --- |
| Aucun | Aucun battement interpolé, signal brut conservé |
| Faible | 0,35 s |
| Moyen | 0,25 s |
| Fort | 0,15 s |
| Très fort | 0,05 s |

Le recalcul est immédiat : chronogramme, métriques temporelles, spectre et jauges se mettent à jour dès le changement de niveau.

## Badge d'état

- **Filtre « Aucun »** : badge vert si le signal est propre, orange ou rouge en présence d'anomalies, avec le nombre d'artefacts et leur pourcentage.
- **Filtre actif** : badge vert avec coche, indiquant le nombre d'artefacts corrigés et leur pourcentage.

## Mémorisation

Le niveau choisi est mémorisé par document. Il ne figure pas dans l'en-tête du fichier R-R : il est conservé lors de la [relecture du fichier source](/import/relecture-fichier-source/).

## Pendant l'acquisition

Le sélecteur est grisé en mode direct et pendant un enregistrement : la correction s'ajuste après coup, sur la session analysée.

:::caution
Une correction trop agressive régularise artificiellement le signal et peut surestimer la variabilité vagale. Comparez plusieurs intensités avant de retenir un réglage.
:::

:::note
Un sixième niveau « Automatique » existe dans le moteur mais n'est pas exposé : son comportement n'est pas jugé suffisamment fidèle à la publication de référence. Tout document hérité de ce niveau retombe sur « Aucun ».
:::
