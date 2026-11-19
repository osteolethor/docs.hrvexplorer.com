---
title: Métriques temporelles
description: Lire Mean RR, Mean HR, SDNN, RMSSD et pNN50.
sidebar:
  order: 6
---

Cinq cartes textuelles résument le domaine temporel. Elles se mettent à jour à chaque changement de document, de filtre ou de fenêtre.

| Carte | Contenu | Sous-titre |
| --- | --- | --- |
| **Mean RR** | Intervalle R-R moyen, en ms | Intervalle R-R moyen |
| **Mean HR** | Fréquence cardiaque moyenne, en bpm avec une décimale | Fréquence cardiaque moyenne |
| **SDNN** | Écart-type global des intervalles, en ms | Variabilité globale |
| **RMSSD** | Racine de la moyenne des différences au carré, en ms | Modulation vagale cardiaque |
| **pNN50** | Pourcentage de différences successives > 50 ms | Nombre brut de sauts > 50 ms |

## Lecture

- **Mean RR** et **Mean HR** décrivent le niveau moyen ; ils varient en sens inverse.
- **SDNN** reflète la variabilité globale, toutes origines confondues.
- **RMSSD** et **pNN50** sont les marqueurs court terme du tonus parasympathique.
- Pour pNN50, le sous-titre donne le nombre d'occurrences, pas seulement le pourcentage.

Les cartes sont purement textuelles : aucune courbe de distribution ni percentile individuel n'y figure. La comparaison aux normes se lit dans les [jauges du bilan](/interpretation/).

:::note
Les valeurs affichées dépendent de la fenêtre et du filtre : deux réglages différents produisent deux jeux de métriques. Comparez toujours des mesures préparées de la même façon.
:::
