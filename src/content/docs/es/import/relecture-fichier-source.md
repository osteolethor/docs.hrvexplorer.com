---
title: Relectura del archivo de origen
description: Entiende qué se relee desde el disco en la primera apertura tras un reinicio.
sidebar:
  order: 6
---

El archivo R-R sigue siendo la referencia. En la primera apertura de un documento tras un reinicio, la aplicación lo relee desde el disco y vuelve a aplicar lo que contiene.

## Qué se relee

- la **serie de intervalos**;
- los **metadatos de cabecera**: respiración, perfil demográfico, factores de confusión.

## Qué se conserva del estado persistido

- el **nivel de filtro de artefactos**;
- los **recortes espectrales**;
- la identidad del documento: nombre, origen, fechas de clasificación, ruta de acceso.

Estos ajustes no figuran en la cabecera del archivo: el archivo solo es determinante en aquello que porta explícitamente. Una cabecera ausente no sustituye, por tanto, a un valor persistido.

## Archivo no encontrado o ilegible

Si el archivo se ha movido, se ha eliminado o ya no contiene ningún intervalo válido, el documento se **retira de la lista** y una alerta «Archivo no encontrado» lo indica.

## Alcance

La relectura tiene lugar **una sola vez por documento y por ejecución**. Un archivo importado o guardado durante la sesión actual no se relee: su contenido ya procede del disco.

:::note
La ventana de análisis seleccionada no se conserva. Si la relectura modifica los intervalos, el análisis parte de nuevo de la serie completa.
:::
