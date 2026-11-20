---
title: Archivos recientes
description: Localiza, ordena y vuelve a abrir las grabaciones e importaciones de la barra lateral.
sidebar:
  order: 2
---

La barra lateral muestra el historial de grabaciones y de archivos importados. Se pliega y se despliega con el botón dedicado de la barra de herramientas o con un atajo (`⌃⌘S` en macOS, equivalente indicado en el menú de Windows).

## Leer una línea

- **Indicador rojo**: grabación realizada en la aplicación.
- **Icono de documento**: archivo importado.
- El nombre se trunca si supera la anchura del panel.

Al pasar el cursor, una información emergente muestra el nombre completo, la **fecha de adición** en la aplicación y la **fecha de creación** del archivo en el disco.

## Ordenar la lista

El botón de ordenación propone tres criterios, cada uno en ambos sentidos:

- **Nombre** (A a Z, Z a A);
- **Fecha de adición** (más reciente o más antigua primero);
- **Fecha de creación del archivo** (más reciente o más antigua primero).

El criterio activo está marcado en el menú y se conserva al reiniciar.

## Cerrar una referencia

La cruz al pasar el cursor, el menú contextual o la tecla `⌫` retiran el documento de la lista. El archivo permanece en el disco: consulta [Eliminar una referencia](/es/import/supprimer-reference/).

Si el documento cerrado era el que se mostraba, la selección pasa a otro documento; si la lista queda vacía, la aplicación vuelve al modo directo.

## Persistencia

Al reiniciar, la aplicación restaura la lista de documentos, el filtro de artefactos aplicado a cada uno, el criterio y el sentido de ordenación, así como el documento activo. La selección múltiple, en cambio, no se conserva.

En la primera apertura de un documento tras un reinicio, se relee su archivo de origen — consulta [Relectura del archivo de origen](/es/import/relecture-fichier-source/).

## Lista vacía

El panel muestra «Ningún archivo abierto» mientras no se haya importado ni guardado ningún documento.

:::tip
Los archivos de demostración figuran en la lista en modo descubrimiento. Pueden retirarse como los demás; vuelven a aparecer si una licencia completa regresa al modo gratuito.
:::
