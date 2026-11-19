---
title: Activer une licence
description: Saisir une clé, gérer ses appareils et comprendre les états de licence.
sidebar:
  order: 7
---

L'achat ne crée pas de compte : vous recevez une **clé de licence par e-mail**. La clé s'active sur trois appareils.

## Activer

Trois chemins mènent à l'activation :

1. coller la clé dans le champ « J'ai une licence » de la page Licence ;
2. cliquer sur le bouton « Activer ma licence » de l'e-mail reçu ;
3. ouvrir un lien `hrvexplorer://activate?key=…`.

L'activation enregistre l'appareil et télécharge un justificatif signé, vérifié localement. La clé et le justificatif sont conservés de façon sécurisée sur la machine.

## Gérer mes appareils

L'écran « Ma licence » affiche le statut, l'e-mail d'achat éventuel, l'indice de clé et la liste des appareils avec leur plateforme et leur dernière activité.

- **Retirer** un appareil libère un emplacement ; il pourra être réactivé plus tard.
- **Bannir** un appareil refuse définitivement toute réactivation.
- **Actualiser** recharge la liste et revalide la licence.
- **Renvoyer ma clé** la réexpédie à l'adresse d'achat.
- **Supprimer la licence de cet appareil** efface les données locales et repasse en mode découverte ; la licence reste active ailleurs.

## Vérification et hors ligne

La licence est revalidée au lancement, au retour au premier plan et au plus une fois par 24 heures. Si le réseau est indisponible, la licence locale reste valide et l'application continue de fonctionner hors ligne.

## États possibles

| État | Conséquence |
| --- | --- |
| Active | Licence complète sur cet appareil |
| Révoquée ou remboursée | Justificatif local effacé, retour en découverte |
| Appareil retiré | Message explicite, retour en découverte |
| Appareil banni | Réactivation refusée définitivement |
| Clé invalide | Clé effacée, message d'erreur |

:::caution
Ne partagez pas votre clé : chaque activation consomme l'un des trois emplacements. Utilisez « Retirer » pour libérer un appareil que vous ne souhaitez plus utiliser.
:::
