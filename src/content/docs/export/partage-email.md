---
title: Envoyer par e-mail
description: Joindre le rapport à un message pré-rempli depuis l'application.
sidebar:
  order: 3
---

Depuis la feuille d'export, « Envoyer par e-mail » compose le PDF puis ouvre le client de messagerie par défaut avec le document en pièce jointe.

Sur Android, cette action passe par le sélecteur de partage du système : choisissez l'application de messagerie à utiliser.

## Message pré-rempli

Avec un nom renseigné :

- **Objet** : `Rapport HRV — {nom} — {date}` ;
- **Corps** : formule de politesse, mention du rapport VFC et de la date de la mesure.

Sans nom :

- **Objet** : `Rapport HRV — {date}` ;
- **Corps** : même structure, sans nom.

La pièce jointe porte le nom `Rapport-HRV-{nom}-{date}.pdf`.

## Si aucune messagerie n'est configurée

Une alerte explique qu'aucun client n'est disponible et propose d'enregistrer le PDF à la place. À la fermeture, l'application bascule automatiquement sur le dialogue d'enregistrement, avec le document déjà composé : le travail n'est jamais perdu.

:::tip
L'envoi ouvre votre logiciel de messagerie habituel : le message reste en brouillon, sous votre contrôle, jusqu'à l'envoi effectif.
:::
