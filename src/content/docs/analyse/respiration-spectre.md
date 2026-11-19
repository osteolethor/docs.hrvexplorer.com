---
title: Spectre respiratoire
description: Afficher l'analyse respiratoire et son influence sur la bande LF.
sidebar:
  order: 10
---

L'analyse respiratoire est **optionnelle**. Elle s'active dans les préférences, onglet Avancé, par la case « Afficher les informations sur la respiration » — décochée par défaut.

## Ce que la case affiche

Une seule case pilote deux éléments de l'onglet Domaine fréquentiel :

1. le **spectre respiratoire**, second panneau sous le spectre de la VRC ;
2. la **carte de synthèse**, dans la colonne de droite, sous la puissance totale.

Décochée, l'onglet ne montre qu'un seul graphe, occupant toute la hauteur, sans mention respiratoire.

La préférence est globale et persistée. Elle ne pilote que l'affichage : la cohérence est calculée et enregistrée dans l'en-tête `# Respiration*` à chaque enregistrement, quelle que soit la case. Cocher plus tard révèle des valeurs déjà calculées.

## Carte de synthèse

| Verdict | Condition |
| --- | --- |
| Aucune influence respiratoire détectable dans la bande LF | Énergie respiratoire en LF < 10 % |
| Influence respiratoire détectée dans la bande LF | Énergie présente et lien > seuil 95 % |
| Énergie respiratoire présente en LF, sans lien linéaire détectable | Énergie présente et lien ≤ seuil 95 % |
| Mesure non concluante | Moins de 4 segments, ou valeurs d'une version antérieure |

Trois chiffres accompagnent le verdict : fréquence respiratoire, énergie respiratoire en LF (%), et lien respiration–RR en LF.

Le seuil de signification n'est pas affiché : le verdict l'encode. Le seuil de 10 % sur l'énergie est une convention d'affichage, et le pourcentage exact reste visible.

Les intitulés sont **descriptifs, jamais évaluatifs** : l'absence d'influence respiratoire n'est ni bonne ni mauvaise, et aucun feu vert ou rouge n'est utilisé.

## Persistance et portabilité

Les courbes du spectre respiratoire sont écrites dans l'en-tête du fichier R-R, en plus des valeurs chiffrées. Après redémarrage — ou sur un autre poste où seul le fichier `RR_*.txt` a été copié — le panneau se réaffiche sans recalcul.

Un fichier sans bloc de courbes (import, ou version antérieure) affiche le résumé chiffré et un message de repli.

:::note
Le spectre respiratoire a sa propre segmentation (64 ou 128 s), différente de celle du spectre de la VRC. Chaque panneau porte sa mention. Le marqueur de fréquence du panneau respiratoire provient de l'analyseur respiratoire, la même source que la carte de synthèse.
:::
