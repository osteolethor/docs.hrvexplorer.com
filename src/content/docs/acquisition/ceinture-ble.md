---
title: Connecter une ceinture
description: Appairer une ceinture cardio Bluetooth LE et suivre son état de connexion.
sidebar:
  order: 1
---

HRV Explorer utilise le profil Bluetooth standard de fréquence cardiaque (GATT `0x180D`) : toute ceinture qui l'expose peut être utilisée. La Polar H10 est la référence, notamment pour l'extraction de la respiration.

## Ce qui se passe au lancement

Si le Bluetooth de votre appareil est activé, la recherche démarre automatiquement. La barre d'outils indique l'état en continu :

- **Pastille verte** : une ceinture est connectée.
- **Pastille grise** : aucune ceinture connectée.
- **Libellé** : « Recherche de ceintures… », « Connecté à Polar H10… », « Déconnecté » ou « Bluetooth désactivé ».
- **Batterie** : le pourcentage s'affiche dès que la ceinture le transmet ; l'icône passe au rouge sous 20 %.

## Se connecter

1. Humidifiez les électrodes de la ceinture et positionnez-la correctement.
2. Attendez que la ceinture apparaisse dans l'inspecteur, puis cliquez sur « Se connecter ».
3. Vérifiez le passage de la pastille au vert et l'affichage du niveau de batterie.

## Se déconnecter

Survolez la pastille de connexion : elle se transforme en croix. Un clic déconnecte la ceinture. Sur Android, un appui sur la pastille produit le même effet. Si aucune ceinture n'est connectée, le même geste ouvre l'inspecteur.

## Si la liaison est interrompue

Une déconnexion involontaire déclenche une tentative de reconnexion automatique vers la dernière ceinture connue. Si le Bluetooth de votre appareil est coupé, l'application affiche un écran dédié et reprend le scan dès sa réactivation, sans redémarrage.

:::tip
Une ceinture qui n'apparaît pas est presque toujours une ceinture sèche. Humidifiez les électrodes avant de relancer un scan.
:::
