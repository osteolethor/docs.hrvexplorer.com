---
title: Indicadores normativos
description: Leer la posición de una métrica respecto a su cohorte de referencia.
sidebar:
  order: 1
---

La evaluación compara cuatro métricas con intervalos de referencia procedentes de una tabla consolidada multifuente:

- **RMSSD** (ms);
- **SDNN** (ms);
- **frecuencia cardíaca media** (bpm);
- **potencia HF** (ms²).

## Estructura de un indicador

Cada indicador presenta una barra horizontal en tres zonas:

| Zona | Color | Significado |
| --- | --- | --- |
| Inferior | Rojo/naranja | Por debajo de la cohorte de referencia |
| Normal | Verde | Intervalo intercuartílico P25–P75 |
| Superior | Coloreada | Por encima de la cohorte |

La zona normal cubre **exactamente** el intervalo intercuartílico de la cohorte: el 50 % central de la población de referencia de la misma edad y el mismo sexo.

El cursor es un punto situado proporcionalmente al valor medido. Su color sigue el estado: verde dentro de la norma, rojo o naranja fuera de ella.

## Pie del indicador

Bajo la barra figuran el límite inferior esperado (`< X,X`), el intervalo normal (`Norma esperada: [A,A – B,B]`) y el límite superior (`> Y,Y`).

## Lo que el indicador no muestra

Ningún percentil individual, ningún z-score, ninguna curva de distribución. El estado lo transmite el color de la barra y del cursor, no una cifra de rango.

## Recálculo

Los límites dependen del [perfil demográfico](/es/interpretation/profil-demographique/): cualquier modificación de la edad o del sexo actualiza inmediatamente los cuatro indicadores.

:::note
Las normas describen poblaciones en buenas condiciones en **decúbito supino**, durante cinco minutos. No constituyen umbrales de alerta: un valor fuera de la zona normal no es una conclusión automática.
:::
