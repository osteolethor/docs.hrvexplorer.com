---
title: Interpretación
description: Leer los indicadores normativos, las tarjetas de métricas y los factores de confusión.
sidebar:
  label: Leer los resultados
  order: 0
---

HRV Explorer presenta los resultados desde tres ángulos complementarios: los valores medidos, su posición respecto a las normas demográficas y el contexto declarado de la medición.

- [Indicadores normativos](/es/interpretation/jauges-normatives/) — estructura, zonas y límites.
- [Comparación no disponible](/es/interpretation/comparaison-indisponible/) — indicadores atenuados e insignia «Sin calibrar».
- [Perfil demográfico](/es/interpretation/profil-demographique/) — edad, sexo y cohortes.
- [Factores de confusión](/es/interpretation/facteurs-de-confusion/) — documentar las condiciones de medición.

## Los indicadores normativos

Se comparan cuatro métricas con intervalos de referencia: **RMSSD**, **SDNN**, **frecuencia cardíaca media** y **potencia HF**. Cada indicador muestra tres zonas —inferior, normal y superior— y la zona normal corresponde exactamente al **intervalo intercuartílico P25–P75** de la cohorte de referencia.

El marcador se calcula para el tramo de edad y el sexo indicados en el perfil demográfico; cualquier modificación del perfil recalcula inmediatamente los límites. No se muestra ningún percentil individual: el estado lo transmite el color de la barra y del cursor.

### Una tabla consolidada, no una sola fuente

Los umbrales no proceden de un único estudio, sino de una **tabla consolidada multifuente**:

| Métrica | Fuentes | Cobertura |
| --- | --- | --- |
| RMSSD | Sammito & Böckelmann (2016); Voss et al. (2015) y Dantas et al. (2018) para 60–74 años | 20–74 años, interpolado |
| SDNN | Sammito & Böckelmann (2016); Voss et al. (2015) para 60–74 años | 20–74 años, interpolado |
| Potencia HF | Nunan et al. (2010) para 20–34 años; Dantas et al. (2018) para 35–74 años | 20–74 años |
| FC media | Nunan et al. (2010) y Dantas et al. (2018), vía `meanRR` | por sexo, sin distinción de edad |

Dos matices importantes:

- Los tramos publicados no coinciden con los siete tramos de edad de la aplicación (`18-24` a `75+`). Los percentiles se **interpolan linealmente** y luego se **acotan** en los extremos, sin extrapolación.
- La potencia HF se publica en `ln(ms²)` y **sin distinción de sexo**: se reconvierte mediante exponenciación y se comparte entre ambos sexos. La FC media se deriva del `meanRR` publicado (`FC = 60000 / meanRR`).

### Postura y ventana de medición

Los valores de referencia se establecen en **decúbito supino**, sobre una ventana de **cinco minutos**. La postura no se ajusta en la aplicación: una medición sentado o de pie sigue siendo analizable, pero la comparación con las normas solo es plenamente válida en decúbito supino.

### Cuando la comparación no está calibrada

La potencia HF solo es comparable si se calcula con los límites estándar de la Task Force (0,15–0,40 Hz). Con un preajuste de bandas distinto, el indicador sigue mostrándose pero **atenuado**, con la insignia «Sin calibrar»: no se reclama ningún rango de referencia. El detalle se describe en [Comparación no disponible](/es/interpretation/comparaison-indisponible/).

## Las tarjetas de métricas

La línea temporal muestra cinco tarjetas puramente textuales: **Mean RR**, **Mean HR**, **SDNN**, **RMSSD** y **pNN50**. No figuran en ellas ninguna curva de distribución ni ningún percentil: la evaluación normativa se lee únicamente en los indicadores de la evaluación y en la exportación.

## Los factores de confusión

Cinco casillas de verificación, tomadas de las recomendaciones de Laborde et al. (2017), documentan las condiciones de medición:

1. Reposo previo ≥ 5 min
2. Cafeína o comida < 2 h
3. Alcohol < 24 h
4. Tabaquismo habitual
5. Entrenamiento reciente < 24 h

Estas casillas son **puramente informativas**: no influyen en ningún cálculo y no se transmiten al motor de análisis. Se trasladan tal cual al informe PDF para documentar el contexto de la evaluación.

:::note
Una evaluación de la VFC se interpreta como tendencia, a partir de mediciones repetidas en condiciones comparables, no a partir de un valor aislado.
:::
