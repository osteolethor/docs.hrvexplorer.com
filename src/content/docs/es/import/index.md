---
title: Importar y archivos
description: Importa intervalos R-R existentes, organiza la lista de documentos y localiza los archivos de origen.
sidebar:
  label: Visión general
  order: 0
---

¿Ya dispones de series R-R procedentes de otro programa, de un reloj o de un dispositivo de laboratorio? HRV Explorer las importa, las analiza y las conserva en una lista de documentos, igual que sus propias grabaciones.

## Importar

El formato de entrada es un archivo de texto que contiene **un intervalo R-R en milisegundos por línea**; las líneas de cabecera que empiezan por `#` se aceptan y se releen.

- [Importar un archivo](/es/import/importer-un-fichier/) — selector, arrastrar y soltar, apertura desde el sistema.
- [Formato de un archivo R-R](/es/import/format-rr/) — estructura de los datos y de las cabeceras.

## Organizar

- [Archivos recientes](/es/import/fichiers-recents/) — ordenación, informaciones emergentes, persistencia de la lista.
- [Selección múltiple](/es/import/selection-multiple/) — rangos, selección aditiva, documento activo.
- [Eliminar una referencia](/es/import/supprimer-reference/) — quitar de la lista o papelera.
- [Mostrar en el Finder](/es/import/afficher-dans-le-finder/) — localizar el archivo en el disco.

## Fiabilidad del origen

- [Relectura del archivo de origen](/es/import/relecture-fichier-source/) — qué se relee al iniciar y qué se conserva.

## Lo que permanece en tu dispositivo

Los archivos importados no se copian a un servicio remoto ni se indexan. Se leen localmente, y el resultado del análisis queda vinculado a tu dispositivo.

:::note
Una importación nunca modifica el archivo original: las correcciones de artefactos, los recortes espectrales y los ajustes de análisis residen en la aplicación, no en el archivo de texto.
:::
