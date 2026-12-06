---
title: Activar una licencia
description: Introducir una clave, gestionar tus dispositivos y entender los estados de la licencia.
sidebar:
  order: 7
---

La compra no crea ninguna cuenta: recibes una **clave de licencia por correo electrónico**. La clave se activa en tres dispositivos.

## Activar

Hay tres formas de activar la licencia:

1. pegar la clave en el campo «Ya tengo una licencia» de la página Licencia;
2. pulsar el botón «Activar mi licencia» del correo recibido;
3. abrir un enlace `hrvexplorer://activate?key=…`.

La activación registra el dispositivo y descarga un comprobante firmado, verificado localmente. La clave y el comprobante se guardan de forma segura en el dispositivo.

## Gestionar mis dispositivos

La pantalla «Mi licencia» muestra el estado, el correo de compra si lo hay, el índice de la clave y la lista de dispositivos con su plataforma y su última actividad.

- **Quitar** un dispositivo libera una plaza; el dispositivo podrá reactivarse más adelante.
- **Vetar** un dispositivo rechaza definitivamente cualquier reactivación.
- **Actualizar** recarga la lista y vuelve a validar la licencia.
- **Reenviar mi clave** la vuelve a enviar a la dirección de compra.
- **Eliminar la licencia de este dispositivo** borra los datos locales y vuelve al modo descubrimiento; la licencia sigue activa en los demás dispositivos.

## Verificación y uso sin conexión

La licencia se vuelve a validar al iniciar la aplicación, al volver al primer plano y como máximo una vez cada 24 horas. Si la red no está disponible, la licencia local sigue siendo válida y la aplicación continúa funcionando sin conexión.

## Estados posibles

| Estado | Consecuencia |
| --- | --- |
| Activa | Licencia completa en este dispositivo |
| Revocada o reembolsada | Comprobante local borrado, vuelta al modo descubrimiento |
| Dispositivo retirado | Mensaje explícito, vuelta al modo descubrimiento |
| Dispositivo vetado | Reactivación rechazada de forma definitiva |
| Clave no válida | Clave borrada, mensaje de error |

:::caution
No compartas tu clave: cada activación consume una de las tres plazas. Usa «Quitar» para liberar un dispositivo que ya no quieras utilizar.
:::
