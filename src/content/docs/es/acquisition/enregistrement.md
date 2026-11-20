---
title: Grabar una sesión
description: Desarrollar una grabación R-R completa y recuperar el archivo generado.
sidebar:
  order: 5
---

La grabación guarda los intervalos R-R en un archivo de texto y, a continuación, abre automáticamente la sesión en el espacio de análisis.

## Iniciar

El botón «Iniciar la grabación» solo está activo si hay una banda conectada. Un clic inicia la grabación con la duración configurada; la flecha del botón abre la elección de duraciones — consulta [Duraciones y modo continuo](/es/acquisition/duree-et-mode-continu/).

Al iniciar, el búfer de intervalos se reinicia y el monitor directo sustituye al análisis en curso.

## Durante la grabación

- La barra de herramientas muestra un indicador rojo y el tiempo restante en formato `MM:SS` (o el tiempo transcurrido con el símbolo `∞` en modo continuo).
- El botón de parada «Detener y guardar» permite terminar antes del plazo.
- Aparece una insignia «Adquisición en curso…» en la barra de filtro, en naranja o rojo si se detectan anomalías.

## Finalizar

Al expirar el tiempo o al detenerla antes de tiempo, si se han recogido al menos dos latidos, el archivo se escribe y se abre en el espacio de análisis:

- nombre con marca temporal `RR_AAAA-MM-JJ_HH-MM-SS.txt`;
- cabecera comentada (`# Clave: Valor`) con la fecha, el dispositivo, el perfil demográfico, los factores de confusión y, en su caso, las métricas respiratorias;
- un intervalo redondeado, en milisegundos, por línea.

Sin ningún intervalo recibido, una alerta señala el fallo y no se crea ningún archivo.

## Carpeta de destino y repliegue

El archivo se escribe en la carpeta configurada en las preferencias. Si esa carpeta no es accesible (permisos, disco desconectado), la aplicación guarda en la carpeta «Descargas» y te avisa.

## Desconexión durante la grabación

Si la banda se desconecta a mitad de camino:

- con al menos dos latidos, la sesión se finaliza y se guarda;
- por debajo de dos latidos, la grabación se cancela con un mensaje de error.

:::caution
El archivo generado es un formato de texto legible por otras herramientas: cabeceras que empiezan por `#`, y luego un entero por línea. No elimines las líneas de cabecera si vuelves a importar el archivo en HRV Explorer: contienen el perfil y los factores de confusión.
:::
