---
title: Fichiers récents
description: Retrouver, trier et rouvrir les enregistrements et imports de la barre latérale.
sidebar:
  order: 2
---

La barre latérale liste l'historique des enregistrements et des fichiers importés. Elle se replie et se déploie par le bouton dédié de la barre d'outils ou par raccourci (`⌃⌘S` sur macOS, équivalent indiqué dans le menu Windows).

## Lire une ligne

- **Pastille rouge** : enregistrement réalisé dans l'application.
- **Icône document** : fichier importé.
- Le nom est tronqué s'il dépasse la largeur du volet.

Au survol, une infobulle affiche le nom complet, la **date d'ajout** dans l'application et la **date de création** du fichier sur le disque.

## Trier la liste

Le bouton de tri propose trois critères, chacun dans les deux sens :

- **Nom** (A à Z, Z à A) ;
- **Date d'ajout** (plus récent ou plus ancien d'abord) ;
- **Date de création du fichier** (plus récent ou plus ancien d'abord).

Le critère actif est coché dans le menu et conservé au redémarrage.

## Fermer une référence

La croix au survol, le menu contextuel ou la touche `⌫` retirent le document de la liste. Le fichier reste sur le disque : voir [Supprimer une référence](/import/supprimer-reference/).

Si le document fermé était affiché, la sélection bascule sur un autre document ; si la liste devient vide, l'application repasse en mode direct.

## Persistance

Au redémarrage, l'application restaure la liste des documents, le filtre d'artefacts appliqué à chacun, le critère et le sens de tri, ainsi que le document actif. La sélection multiple, elle, n'est pas conservée.

À la première ouverture d'un document après un relancement, son fichier source est relu — voir [Relecture du fichier source](/import/relecture-fichier-source/).

## Liste vide

Le volet affiche « Aucun fichier ouvert » tant qu'aucun document n'a été importé ou enregistré.

:::tip
Les fichiers de démonstration figurent dans la liste en mode découverte. Ils peuvent être retirés comme les autres ; ils réapparaissent si une licence complète retombe en mode gratuit.
:::
