---
title: Jauges normatives
description: Lire la position d'une métrique par rapport à sa cohorte de référence.
sidebar:
  order: 1
---

Le bilan compare quatre métriques à des intervalles de référence issus d'une table consolidée multi-sources :

- **RMSSD** (ms) ;
- **SDNN** (ms) ;
- **fréquence cardiaque moyenne** (bpm) ;
- **puissance HF** (ms²).

## Structure d'une jauge

Chaque jauge présente une barre horizontale en trois zones :

| Zone | Couleur | Signification |
| --- | --- | --- |
| Inférieure | Rouge/orange | Sous la cohorte de référence |
| Normale | Verte | Intervalle interquartile P25–P75 |
| Supérieure | Teintée | Au-dessus de la cohorte |

La zone normale couvre **exactement** l'intervalle interquartile de la cohorte : 50 % centraux de la population de référence de même âge et de même sexe.

Le curseur est une pastille positionnée proportionnellement à la valeur mesurée. Sa couleur suit le statut : verte dans la norme, rouge ou orange hors norme.

## Pied de jauge

Sous la barre figurent la borne inférieure attendue (`< X,X`), l'intervalle normal (`Norme attendue : [A,A – B,B]`) et la borne supérieure (`> Y,Y`).

## Ce que la jauge n'affiche pas

Aucun percentile individuel, aucun z-score, aucune courbe de distribution. Le statut est porté par la couleur de la barre et du curseur, pas par un chiffre de rang.

## Recalcul

Les bornes dépendent du [profil démographique](/interpretation/profil-demographique/) : toute modification de l'âge ou du sexe réactualise immédiatement les quatre jauges.

:::note
Les normes décrivent des populations en bonne condition en **décubitus**, sur cinq minutes. Elles ne constituent pas des seuils d'alerte : une valeur hors zone normale n'est pas une conclusion automatique.
:::
