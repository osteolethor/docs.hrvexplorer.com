---
title: Formato de un archivo R-R
description: Estructura del archivo de texto leído y escrito por HRV Explorer.
sidebar:
  order: 7
---

HRV Explorer lee y escribe un formato de texto simple, legible por otras herramientas.

## Líneas de datos

Un intervalo R-R en **milisegundos**, uno por línea:

```
842
851
838
```

- Los valores se leen como números enteros o decimales.
- Los valores inferiores o iguales a cero se ignoran.
- Las líneas no numéricas se ignoran.

## Líneas de cabecera

Las líneas que empiezan por `#` contienen metadatos, con el formato `# Clave: Valor`:

| Clave | Contenido |
| --- | --- |
| `# Date` | Fecha de la grabación (ISO 8601) |
| `# Device` | Banda utilizada |
| `# DemographicAgeBracket`, `# DemographicAge`, `# DemographicSex` | Perfil demográfico |
| `# ConfoundingPriorRest`, `# ConfoundingCaffeineOrMeal`, `# ConfoundingAlcohol`, `# ConfoundingSmoking`, `# ConfoundingRecentTraining` | Factores de confusión |
| `# Respiration*` | Métricas y curvas del espectro respiratorio |
| `# Marker:` | Marcador situado en el tacograma (`tiempo;;etiqueta`) |

Las líneas de cabecera se **ignoran al leer los intervalos**, pero se releen para restaurar el perfil, los factores de confusión, la respiración y los marcadores.

## Escritura

Al guardar, los intervalos se redondean al entero más próximo antes de escribirse. Si el perfil o los factores de confusión cambian después, la cabecera del archivo se reescribe en el disco; la fecha y el dispositivo de origen se conservan.

Los archivos **importados** nunca se reescriben.

:::tip
Un archivo de otro programa puede importarse tal cual si contiene un intervalo por línea. Añade un `#` delante de las posibles líneas de comentario exóticas para garantizar una lectura limpia.
:::
