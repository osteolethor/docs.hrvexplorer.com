---
title: Perfil demográfico
description: Indicar la edad y el sexo para ajustar las normas de referencia.
sidebar:
  order: 3
---

El panel Perfil demográfico, en la columna derecha de la evaluación, determina la cohorte con la que se compara la medición.

## Ajustes

- **Edad**: siete tramos — `18-24`, `25-34`, `35-44`, `45-54`, `55-64`, `65-74`, `75+`.
- **Sexo**: Femenino o Masculino.

Cualquier modificación actualiza inmediatamente los límites y los estados de los cuatro indicadores.

## Elección de cohortes

Los tramos publicados no coinciden con los de la aplicación: los percentiles se interpolan entre los tramos de origen y luego se acotan en los extremos, sin extrapolación. El detalle de las fuentes figura en [Interpretación](/es/interpretation/#una-tabla-consolidada-no-una-sola-fuente).

## Guardado

El perfil se escribe en la cabecera del archivo R-R al guardar y se relee al importar. Un documento importado sin cabecera demográfica utiliza el perfil actual de la aplicación.

:::caution
El perfil no cambia la medición: cambia la referencia. Un error de edad o de sexo no falsea las métricas, pero desplaza los límites de los indicadores.
:::

:::note
La aplicación no ofrece ningún editor de umbrales personalizados: los límites proceden exclusivamente de la tabla consolidada.
:::
