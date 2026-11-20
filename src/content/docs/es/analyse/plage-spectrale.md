---
title: Intervalo espectral
description: Medir la potencia integrada de una banda de frecuencias arbitraria.
sidebar:
  order: 9
---

Además de las cuatro bandas estándar, el espectro permite seleccionar un **intervalo de frecuencias libre** y leer su potencia integrada.

## Dibujar un intervalo

1. Arrastra el cursor sobre el espectro, a distancia de los cortes de bandas.
2. Durante el gesto, una cápsula muestra el intervalo y la potencia calculada en directo, por ejemplo `0,08 – 0,14 Hz • 412 ms²`.
3. Al soltar, se aplica el intervalo: banda teñida y dos bordes verticales.

Un intervalo de menos de 0,005 Hz se ignora; no destruye una selección existente.

## Reajustar o borrar

- Acerca el cursor a un borde: se convierte en un cursor de redimensionamiento y el borde opuesto permanece fijo.
- Doble clic en el gráfico, o botón **Reset**: la selección desaparece.

## Línea de estado

Cuando hay un intervalo activo, sustituye el título del panel y muestra:

- el intervalo en hercios (`0,08 – 0,14 Hz`);
- la potencia integrada en `ms²`;
- el porcentaje de la potencia total.

El porcentaje se refiere a la potencia de la banda 0,00–0,40 Hz. Por tanto, una selección que se extienda hasta el VHF puede superar el 100 %: el valor sigue siendo la lectura directa, sin limitación silenciosa.

## Persistencia

El intervalo se conserva al cambiar de filtro, de ventana temporal, de perfil o de cortes; la potencia mostrada se recalcula con la nueva relación.

:::tip
Para comprobar la coherencia de la herramienta, selecciona exactamente una banda estándar: la potencia integrada debe ser igual a la potencia de banda mostrada al lado.
:::
