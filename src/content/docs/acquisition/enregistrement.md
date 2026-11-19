---
title: Enregistrer une session
description: Dérouler un enregistrement R-R complet et retrouver le fichier produit.
sidebar:
  order: 5
---

L'enregistrement sauvegarde les intervalles R-R dans un fichier texte, puis ouvre automatiquement la session dans l'espace d'analyse.

## Démarrer

Le bouton « Démarrer l'enregistrement » n'est actif que si une ceinture est connectée. Un clic lance l'enregistrement avec la durée configurée ; la flèche du bouton ouvre le choix des durées — voir [Durées et mode continu](/acquisition/duree-et-mode-continu/).

Au démarrage, le tampon d'intervalles est réinitialisé et le moniteur direct remplace l'analyse en cours.

## Pendant l'enregistrement

- La barre d'outils affiche une pastille rouge et le temps restant au format `MM:SS` (ou le temps écoulé avec le symbole `∞` en mode continu).
- Le bouton d'arrêt « Arrêter et enregistrer » permet de terminer avant l'échéance.
- Un badge « Acquisition en cours… » apparaît dans la barre de filtre, en orange ou rouge si des anomalies sont détectées.

## Finaliser

À l'expiration ou à l'arrêt anticipé, si au moins deux battements ont été collectés, le fichier est écrit et ouvert dans l'espace d'analyse :

- nom horodaté `RR_AAAA-MM-JJ_HH-MM-SS.txt` ;
- en-tête commenté (`# Clé: Valeur`) avec la date, l'appareil, le profil démographique, les facteurs de confusion et, le cas échéant, les métriques respiratoires ;
- un intervalle arrondi, en millisecondes, par ligne.

Sans aucun intervalle reçu, une alerte signale l'échec et aucun fichier n'est créé.

## Dossier de destination et repli

Le fichier est écrit dans le dossier configuré dans les préférences. Si ce dossier est inaccessible (droits, disque déconnecté), l'application sauvegarde dans le dossier « Téléchargements » et vous prévient.

## Déconnexion pendant l'enregistrement

Si la ceinture se déconnecte en cours de route :

- avec au moins deux battements, la session est finalisée et sauvegardée ;
- en dessous de deux battements, l'enregistrement est annulé avec un message d'erreur.

:::caution
Le fichier produit est un format texte lisible par d'autres outils : en-têtes commençant par `#`, puis un entier par ligne. Ne supprimez pas les lignes d'en-tête si vous réimportez le fichier dans HRV Explorer, elles portent le profil et les facteurs de confusion.
:::
