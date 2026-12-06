---
title: Enviar por correo electrónico
description: Adjuntar el informe a un mensaje pre-rellenado desde la aplicación.
sidebar:
  order: 3
---

Desde la hoja de exportación, «Enviar por correo» compone el PDF y abre el cliente de correo predeterminado con el documento adjunto.

En Android, esta acción pasa por el selector de compartir del sistema: elige la aplicación de correo que quieras usar.

## Mensaje pre-rellenado

Con un nombre indicado:

- **Asunto**: `Informe VFC — {nombre} — {fecha}`;
- **Cuerpo**: fórmula de cortesía, mención del informe VFC y de la fecha de la medición.

Sin nombre:

- **Asunto**: `Informe VFC — {fecha}`;
- **Cuerpo**: misma estructura, sin nombre.

El archivo adjunto lleva el nombre `Informe-VFC-{nombre}-{fecha}.pdf`.

## Si no hay ningún cliente de correo configurado

Un aviso explica que no hay ningún cliente disponible y propone guardar el PDF en su lugar. Al cerrarlo, la aplicación pasa automáticamente al diálogo de guardado, con el documento ya compuesto: el trabajo nunca se pierde.

:::tip
El envío abre tu programa de correo habitual: el mensaje queda como borrador, bajo tu control, hasta el envío efectivo.
:::
