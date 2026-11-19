---
title: Respiration avec la Polar H10
description: Extraire la fréquence respiratoire et détecter les apnées pendant l'enregistrement.
sidebar:
  order: 9
---

Avec une ceinture Polar H10, HRV Explorer exploite les données brutes de la ceinture pour estimer la respiration sans capteur supplémentaire.

## Deux voies de mesure

- **Mécanique (principale)** : l'accéléromètre 3 axes de la ceinture capte le mouvement thoracique.
- **Électrique (repli)** : la modulation d'amplitude de l'onde R sur l'ECG (EDR) prend le relais lorsque le thorax est immobile mais que la respiration déplace l'axe cardiaque.

L'application bascule automatiquement d'une voie à l'autre selon l'amplitude du mouvement observé.

## Ce qui est calculé

- Fréquence respiratoire en cycles par minute et en hertz.
- Amplitude et qualité du signal.
- Détection d'**apnée ou blocage respiratoire** (amplitude très faible pendant au moins 10 secondes).
- Détection de **soupir** (cycle isolé nettement supérieur à la variabilité de la fenêtre).

## Affichage

La fréquence respiratoire apparaît comme marqueur sur le spectre et dans la carte de synthèse. Si la respiration descend sous 9 cycles par minute (0,15 Hz), un avertissement signale que l'arythmie sinusale respiratoire se déplace dans la bande LF : l'énergie attribuée à LF n'est plus uniquement d'origine baroréflexe.

L'analyse respiratoire détaillée est **optionnelle** et s'active dans les préférences (onglet Avancé, « Afficher les informations sur la respiration »). Elle est désactivée par défaut.

## Persistance

Pour une session enregistrée, les métriques et les courbes du spectre respiratoire sont écrites dans l'en-tête du fichier R-R. Elles sont donc réaffichées après redémarrage, ou sur un autre poste où seul le fichier texte a été copié.

:::note
Un fichier importé sans données ACC/ECG ne contient pas de respiration : aucune valeur n'est inventée, l'application n'affiche simplement pas l'analyse respiratoire.
:::
