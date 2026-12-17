---
title: "KRNT en TON — por qué KARNET opera dos cadenas (BNB + jetton en TON)"
description: "KRNT vive en BNB Smart Chain y como jetton en TON para Telegram. Por qué dos cadenas, cómo funcionan el jetton y el pool de STON.fi, y cómo verificar ambos con seguridad."
date: 2026-12-16
category: "Tecnología y educación"
faq:
  - q: "¿Cuál es la dirección oficial del contrato de KRNT?"
    a: |
      En BNB Smart Chain: 0xA0dcd9f952842E2e2e5E5441CC50007d169AcE5B. El maestro del jetton en TON para uso dentro de Telegram es EQCxjVmStoNp6wNIjMFkUDcR29ujLkRvRrTKmsI-f5G8r_M-. Verifica siempre la dirección completa antes de cualquier transacción — la [guía de verificación](/es/token/verify/) muestra cómo.
  - q: "¿Dónde puedo consultar el precio, los titulares y el contrato?"
    a: |
      Los datos de mercado en vivo están en CoinMarketCap DexScan y el registro del contrato está en BscScan; ambos están enlazados desde la [ficha](/es/token/). Este sitio no publica su propio feed de precios, y las cifras de terceros que contradigan la ficha deben tratarse como no verificadas.
---
<p class="lede">KRNT existe en dos redes: como token BEP-20 en BNB Smart Chain — su registro canónico — y como jetton en TON, creado para las superficies de Telegram del ecosistema. Dos cadenas no es duplicación; es la forma en que KARNET cumple las reglas «solo TON» de Telegram para bots y Mini Apps manteniendo un único registro oficial del token. Este artículo explica qué hace cada representación, qué es y qué no es el pool de liquidez en TON, y cómo verificar ambos sin confiar en la captura de pantalla de nadie.</p>

## ¿Por qué TON?

La plataforma comunitaria de KARNET — el bot de KRNT, la Mini App, las misiones y la verificación de holders — vive dentro de Telegram. Las reglas de Telegram para bots limitan los bots y Mini Apps conectados a la blockchain TON: promocionar o liquidar activos de otras cadenas dentro de esas superficies arriesga la eliminación del bot y de la app. Un estudio que construye sobre Telegram tiene dos opciones: abandonar Telegram o representar su token en TON para las superficies de Telegram.

KARNET eligió la segunda. En noviembre de 2026 el jetton KRNT se acuñó en TON con la misma cifra de suministro total que el token de BNB, y la Mini App pasó a TON Connect con prueba de billetera verificada por servidor. La verificación de holders y los saldos dentro de la app ahora leen saldos reales del jetton en cadena. La [tienda de Telegram de BlockBazar](https://blockbazar.com) acepta el jetton KRNT con un 10 % de descuento, liquidado en TON.

## Qué significa «canónico en BNB»

El contrato de BNB Smart Chain — `0xA0dcd9f952842E2e2e5E5441CC50007d169AcE5B` — sigue siendo el registro oficial de KRNT: el suministro total, la tesorería y la ruta pública de mercado vía PancakeSwap se refieren a él. El jetton en TON es una representación para uso en Telegram, no un segundo token con su propia economía. La [ficha de datos del token](/es/token/) enumera ambas direcciones lado a lado para que cualquiera pueda contrastarlas con los exploradores de cada red.

Esta separación refleja la separación de capas del ecosistema: el estudio construye, la tesorería gestiona el capital y KRNT es la capa negociable — [no es una acción](/es/insights/krnt-is-not-equity/), en ninguna de las dos cadenas.

## El pool de STON.fi, con honestidad

Existe un pool de liquidez KRNT/GRAM en STON.fi, el principal exchange descentralizado de TON. Su trabajo hoy es presencia y referencia de precio: hace que KRNT sea descubrible y verificable dentro de las herramientas de TON. Su tamaño debe decirse claramente: al 2026-12-16 el pool contiene unos 40 KRNT y 1 GRAM — alrededor de un dólar de liquidez, sin operaciones todavía. Eso no es un mercado profundo. Un swap contra un pool tan pequeño mueve el precio con violencia, y el precio que muestra un pool así es aritmética, no un veredicto del mercado.

Los pools DEX también conllevan riesgo de contrato inteligente, y diciembre de 2026 lo demostró otra vez: STON.fi pausó pools tras un exploit que drenó varios pools pequeños y luego los reabrió con reemplazos financiados por su tesorería. El pool de KRNT no estuvo entre los drenados, pero la lección es general: antes de cualquier swap, revisa el estado en vivo del pool, lee la cifra de impacto en el precio que muestra la interfaz y verifica la dirección maestra del jetton carácter por carácter. Nuestra [guía de verificación del contrato](/es/token/verify/) recorre la misma disciplina en BNB.

## Cómo verificar KRNT en TON

1. Abre el maestro del jetton en Tonviewer: `EQCxjVmStoNp6wNIjMFkUDcR29ujLkRvRrTKmsI-f5G8r_M-` — compáralo con la [ficha de datos](/es/token/), no con un mensaje que alguien te envió.
2. Revisa el pool: el par KRNT/GRAM de STON.fi se ve en Tonviewer y DexScreener; confirma las cantidades del pool antes de confiar en cualquier precio mostrado.
3. En tu billetera TON, confirma que el token muestra la misma dirección maestra. Una billetera de jetton pertenece a un maestro; un nombre parecido con otro maestro es otro token sin valor.
4. Dentro de Telegram, confía solo en los saldos que muestran el bot y la Mini App oficiales tras la verificación de TON Connect.

## El diseño en un párrafo

BNB Smart Chain es donde viven el registro oficial, la tesorería y el mercado público de KRNT. TON es donde KRNT trabaja dentro de Telegram — verificación, saldos y pagos de la tienda — bajo las reglas del propio Telegram. La circulación controlada gobierna ambos: el [techo externo de ≈33 %](/es/insights/controlled-supply-explained/) es una política sobre cuánto suministro pretende hacer circular el ecosistema, en cualquier cadena. Dos representaciones, un token, una ficha de datos — y cada dirección en ella puede verificarla cualquiera. Ese es el punto.
