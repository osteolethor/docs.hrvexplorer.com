---
title: Marcadores
description: Anotar un instante del tacograma y encontrar los marcadores en el informe.
sidebar:
  order: 3
---

Un marcador es una referencia temporal anotada, colocada sobre el tacograma. Documenta un evento —levantarse, cambio de posición, incidencia— sin influir en los cálculos.

## Colocar un marcador

El botón «Añadir un marcador» está activo en seguimiento directo con cinturón conectado y durante una grabación.

- **Durante la adquisición**: un clic en la zona de trazado coloca inmediatamente un marcador **sin etiqueta** en el instante indicado. La etiqueta se añade después con doble clic.
- **Después de una sesión**: el botón activa un modo de colocación; un clic en el tacograma abre el editor de creación. El marcador solo existe tras validar con «Añadir»; «Cancelar» no crea ninguno.

Un gesto a menos de 20 px de un marcador existente se ignora, para evitar duplicados.

## Leer y modificar

La bandera muestra la etiqueta libre, abreviada a 20 caracteres, o la marca temporal `mm:ss` mientras no se haya introducido ningún texto.

- **Doble clic** en un marcador: edición de la etiqueta. Los botones son «Modificar» / «Cancelar».
- **Doble clic en otro lugar**: restablece la ventana de análisis, como antes.

## Mover

En el tacograma de sesión, una pulsación larga (unos 0,4 s) seguida de un arrastre horizontal desplaza el marcador. La bandera se agranda, la regla se engrosa y la marca temporal sigue el gesto. La posición solo se guarda al soltar.

Durante la adquisición, un marcador no se desplaza: solo está disponible la colocación con un clic.

## Eliminar

Clic derecho en un marcador: «Modificar el marcador» o «Eliminar el marcador». La eliminación pide confirmación y solo se ofrece desde ese menú.

## Persistencia

Los marcadores se conservan con el documento: en la cabecera del archivo R-R para las grabaciones, y en el estado del espacio de trabajo. Siguen vinculados al latido correcto aunque cambien la ventana de análisis o el filtro.

## Informe PDF

La hoja de exportación ofrece «Incluir los marcadores en el informe», activada por defecto y desactivada si no hay ningún marcador. El PDF traza entonces las reglas discontinuas, las etiquetas y un punto de leyenda «Marcadores».
