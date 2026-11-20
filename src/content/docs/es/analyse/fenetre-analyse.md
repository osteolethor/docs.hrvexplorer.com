---
title: Ventana de análisis
description: Restringir los cálculos a una porción estable del tacograma.
sidebar:
  order: 4
---

Por defecto, el análisis abarca la serie completa. Arrastrar sobre el tacograma dibuja una **ventana temporal**: todos los cálculos —temporal, espectral, normativo y control de calidad— se recalculan entonces sobre la subserie cubierta.

## Dibujar una ventana

1. Haz clic en la zona de trazado y arrastra horizontalmente.
2. Durante el gesto, una insignia centrada muestra la **duración** seleccionada, los límites `mm:ss – mm:ss` y el número de latidos.
3. Al soltar, se aplica la ventana: tinte a toda altura y dos bordes verticales.

Una selección que cubre menos de dos latidos se ignora: no destruye una ventana ya establecida.

## Reajustar los bordes

Acerca el cursor a un borde (menos de 10 px): se convierte en un cursor de redimensionamiento. El arrastre desplaza ese borde y el otro permanece fijo.

## Volver a la serie completa

- Doble clic en el tacograma;
- botón **Reset** en la línea de estado situada encima del gráfico.

La línea de estado recuerda el rango, el número de latidos y la duración de la ventana activa.

## Qué se recalcula

Las cinco tarjetas temporales, el espectro, los indicadores normativos y el control de calidad siguen la ventana. El tacograma, en cambio, conserva la serie completa como contexto atenuado.

:::tip
Para obtener una evaluación comparable con las normas, apunta a una ventana de **cinco minutos** en una porción estable, sin artefactos importantes ni transiciones posturales.
:::
