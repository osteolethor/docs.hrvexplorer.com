---
title: Importar un archivo R-R
description: Carga una serie de intervalos R-R existente mediante el selector, arrastrando y soltando o desde el sistema.
sidebar:
  order: 1
---

Tres rutas conducen al mismo resultado: un archivo R-R externo se convierte en un documento analizable, añadido a la barra lateral.

## Mediante el selector de archivos

- Botón «Importar un archivo R-R…» en la barra de herramientas o en la barra lateral;
- menú **Archivo › Abrir…** (`⌘O` en macOS, `Ctrl+O` en Windows).

En Android, la importación pasa por el selector de archivos del sistema.

El selector se filtra por archivos de texto (`.txt`).

## Arrastrando y soltando

Arrastra uno o varios archivos sobre cualquier zona de la ventana. Un borde azul confirma la zona de destino; al soltar, se importan todos los archivos válidos y **el último** queda seleccionado.

## Desde el sistema

Un archivo `.txt` asociado a la aplicación puede abrirse haciendo doble clic, con «Abrir con» o depositándolo sobre el icono de la aplicación. El archivo se abre en la ventana existente, sin lanzar una segunda instancia.

## Validación del contenido

Las líneas se leen como números. Se ignoran:

- las líneas no numéricas (comentarios, cabeceras que empiezan por `#`);
- los valores inferiores o iguales a cero.

Si no se encuentra ningún intervalo válido, una alerta lo indica y no se añade nada a la lista.

## Metadatos

Se conserva la fecha de creación del archivo en el disco: alimenta la información emergente de la línea y la ordenación por fecha de creación. El documento también se añade al menú del sistema de documentos recientes.

:::note
El perfil demográfico y los factores de confusión guardados en la cabecera del archivo se releen durante la importación. El formato se describe en [Formato de un archivo R-R](/es/import/format-rr/).
:::
