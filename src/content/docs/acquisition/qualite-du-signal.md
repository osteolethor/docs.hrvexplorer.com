---
title: Qualité du signal
description: Repérer les artefacts et les décrochages d'électrodes pendant l'enregistrement.
sidebar:
  order: 8
---

Pendant un enregistrement, l'application évalue la qualité du signal brut dès les premiers battements (à partir de 5 intervalles) et signale les anomalies sans attendre la fin de la session.

## Le badge d'alerte

Dans la barre de filtre supérieure :

- **Aucune anomalie** : pastille rouge et texte « Acquisition en cours… ».
- **Anomalies détectées** : icône triangulaire d'avertissement, orange pour une anomalie modérée, rouge pour une anomalie sévère.
- **Texte** : `X artefact(s) détecté(s) (Y,Y %) • Acquisition en cours…`, avec une variante compacte si la fenêtre est réduite.

## Que faire quand l'alerte apparaît

1. Vérifiez le contact des électrodes et la sangle.
2. Demandez au sujet de rester immobile et de respirer normalement.
3. Si l'alerte persiste, arrêtez et relancez l'enregistrement plutôt que de corriger un signal durablement dégradé.

Un signal propre vaut mieux qu'une correction agressive : les artefacts seront de toute façon traités, et documentés, à l'étape d'analyse.

:::caution
Le contrôle en direct porte sur le signal brut. Il ne préjuge pas de la qualité de la série N-N après correction : un badge vert ne garantit pas une mesure exploitable, un badge orange ne l'invalide pas.
:::
