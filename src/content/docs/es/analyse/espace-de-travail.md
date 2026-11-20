---
title: Espacio de análisis
description: Entender la disposición del tacograma, de las métricas y de los dos dominios de análisis.
sidebar:
  order: 1
---

El espacio de análisis se organiza en dos niveles.

## Nivel superior

El **tacograma R-R** ocupa todo el ancho. Justo debajo, la fila de las **cinco métricas temporales** aparece en cuanto se carga una sesión.

## Nivel inferior

Una columna de pestañas verticales, a la izquierda, separa dos dominios:

| Pestaña | Contenido |
| --- | --- |
| **Dominio temporal** | Evaluación normativa: indicadores de tres zonas y perfil demográfico |
| **Dominio frecuencial** | Espectro de Welch, cortes de bandas, tarjetas de potencia |

La pestaña activa se resalta; el dominio temporal está seleccionado por defecto.

## Estados de espera

- **Ninguna sesión**: la zona muestra una invitación a iniciar una adquisición.
- **Grabación en curso**: un mensaje indica que la adquisición está en curso y que la evaluación se calculará al final de la sesión.

## Referencias visuales

- Título del gráfico: «Tacograma de los intervalos R-R».
- Eje horizontal: tiempo acumulado; eje vertical: intervalo R-R en milisegundos.
- Leyenda: «Ritmo normal / corregido» y «Puntos y trazado filtrados (atenuados)».
- Espectro: unidad `ms²/Hz`, marcas «PEAK» en los picos LF y HF, descripciones de las bandas.

:::note
Sin una sesión cargada, las pestañas están desactivadas: no se calcula ninguna métrica a partir del simple flujo en tiempo real.
:::
