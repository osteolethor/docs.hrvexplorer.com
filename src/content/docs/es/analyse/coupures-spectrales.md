---
title: Cortes espectrales
description: Ajustar los límites de las bandas VLF, LF, HF y VHF.
sidebar:
  order: 8
---

Tres cortes verticales separan las bandas del espectro: VLF/LF, LF/HF y HF/VHF. Se ajustan con el ratón o al centésimo de hercio.

## Desplazar un corte

Acerca el cursor a una línea de corte: se convierte en un cursor horizontal, la línea se engrosa y una insignia muestra su frecuencia. El arrastre ajusta el límite respetando los límites físicos y una separación mínima de 0,02 Hz entre cortes.

## Ajustes predefinidos

| Ajuste predefinido | VLF/LF | LF/HF | HF/VHF |
| --- | --- | --- | --- |
| Estándar (Task Force 1996) | 0,04 Hz | 0,15 Hz | 0,40 Hz |
| Respiración resonante / lenta | 0,04 Hz | 0,11 Hz | 0,40 Hz |
| Pediátrico / respiración rápida | 0,04 Hz | 0,20 Hz | 0,45 Hz |
| Personalizado | libre | libre | libre |

El botón «Restablecer» devuelve los valores Task Force; está desactivado si ya están activos. Tres selectores numéricos permiten un ajuste preciso a 0,01 Hz.

## Tarjetas de potencia

Cuatro tarjetas —VLF, LF, HF y VHF— muestran el punto de color, el intervalo en hercios, la potencia absoluta en `ms²` y una descripción fisiológica sintética. La **potencia total** se recuerda en negrita debajo de las tarjetas.

Cada modificación de un corte recalcula inmediatamente las potencias de banda.

:::note
Con un ajuste predefinido no estándar, la potencia HF queda fuera de los límites Task Force 0,15–0,40 Hz: el indicador normativo correspondiente muestra entonces «No calibrado».
:::
