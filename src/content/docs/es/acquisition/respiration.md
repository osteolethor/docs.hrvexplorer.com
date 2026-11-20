---
title: Respiración con la Polar H10
description: Extraer la frecuencia respiratoria y detectar las apneas durante la grabación.
sidebar:
  order: 9
---

Con una banda Polar H10, HRV Explorer aprovecha los datos en bruto de la banda para estimar la respiración sin ningún sensor adicional.

## Dos vías de medición

- **Mecánica (principal)**: el acelerómetro de 3 ejes de la banda capta el movimiento torácico.
- **Eléctrica (repliegue)**: la modulación de amplitud de la onda R en el ECG (EDR) toma el relevo cuando el tórax está inmóvil pero la respiración desplaza el eje cardíaco.

La aplicación cambia automáticamente de una vía a otra según la amplitud del movimiento observado.

## Qué se calcula

- Frecuencia respiratoria en ciclos por minuto y en hercios.
- Amplitud y calidad de la señal.
- Detección de **apnea o bloqueo respiratorio** (amplitud muy baja durante al menos 10 segundos).
- Detección de **suspiro** (ciclo aislado claramente superior a la variabilidad de la ventana).

## Visualización

La frecuencia respiratoria aparece como marcador en el espectro y en la tarjeta de síntesis. Si la respiración desciende por debajo de 9 ciclos por minuto (0,15 Hz), un aviso señala que la arritmia sinusal respiratoria se desplaza a la banda LF: la energía atribuida a LF ya no es únicamente de origen barorreflejo.

El análisis respiratorio detallado es **opcional** y se activa en las preferencias (pestaña Avanzado, «Mostrar la información sobre la respiración»). Está desactivado de forma predeterminada.

## Persistencia

Para una sesión grabada, las métricas y las curvas del espectro respiratorio se escriben en la cabecera del archivo R-R. Por tanto, se vuelven a mostrar tras reiniciar, o en otro equipo en el que solo se haya copiado el archivo de texto.

:::note
Un archivo importado sin datos ACC/ECG no contiene respiración: no se inventa ningún valor, la aplicación simplemente no muestra el análisis respiratorio.
:::
