---
title: "¿Qué es BEP-20? El estándar de tokens de BNB Smart Chain explicado"
description: "BEP-20 es el estándar de tokens de BNB Smart Chain — el reglamento que permite que tokens como KRNT funcionen con billeteras, exchanges y aplicaciones DeFi. Cómo funciona y cómo verificar un contrato BEP-20."
date: 2026-12-16
category: "Tecnología y educación"
faq:
  - q: "¿Cuál es la dirección oficial del contrato de KRNT?"
    a: |
      En BNB Smart Chain: 0xA0dcd9f952842E2e2e5E5441CC50007d169AcE5B. El maestro del jetton en TON para uso dentro de Telegram es EQCxjVmStoNp6wNIjMFkUDcR29ujLkRvRrTKmsI-f5G8r_M-. Verifica siempre la dirección completa antes de cualquier transacción — la [guía de verificación](/es/token/verify/) muestra cómo.
  - q: "¿KRNT tiene un impuesto de transferencia y cuántos decimales tiene?"
    a: |
      KRNT tiene 18 decimales, como muestra el contrato en BscScan. Un impuesto de transferencia no está indicado en el White Paper 3.0 ni en krnt.in; lee el comportamiento en vivo del contrato directamente en BscScan y no confíes en garantías de rastreadores de terceros.
---
<p class="lede">BEP-20 es el estándar de tokens de BNB Smart Chain: un reglamento técnico compartido que define cómo se comporta un token — cómo se registran los saldos, cómo funcionan las transferencias y cómo lo leen las billeteras y los exchanges. KRNT es un token BEP-20, y por eso funciona en las billeteras estándar de BNB Smart Chain y en PancakeSwap sin integración personalizada.</p>

## Los estándares son la razón por la que los tokens «simplemente funcionan»

Sin un estándar, cada token necesitaría su propio soporte de billeteras, su propia integración con exchanges y su propia lógica de transferencias. Un estándar de tokens resuelve esto especificando una interfaz común: un conjunto de funciones que todo contrato de token conforme debe implementar. Las billeteras, los exploradores de bloques, los exchanges descentralizados y los rastreadores de portafolios se construyen contra la interfaz una sola vez, y cada token conforme funciona con todos ellos de inmediato.

BEP-20 es la versión de esta idea en BNB Smart Chain, estrechamente modelada sobre el ERC-20 de Ethereum. Si has usado un token ERC-20 en Ethereum, BEP-20 te resultará familiar — los mismos conceptos, corriendo en BNB Smart Chain con sus comisiones más bajas y tiempos de bloque más rápidos.

## Qué hace realmente un contrato BEP-20

Un token BEP-20 es un contrato inteligente — un programa que vive en una dirección específica en BNB Smart Chain. El contrato lleva el registro: una correspondencia entre direcciones de billetera y saldos. Cuando «envías» tokens, le pides al contrato que disminuya tu saldo registrado y aumente el del destinatario. Los tokens nunca salen del contrato; cambian las entradas del registro.

La interfaz estándar incluye funciones como `totalSupply` (cuántos tokens existen), `balanceOf` (cuántos tiene una dirección), `transfer` (mover tokens) y `approve`/`transferFrom` (permitir que otro contrato gaste tokens en tu nombre — el mecanismo que usan los exchanges descentralizados durante los intercambios). También define eventos, como `Transfer`, que los exploradores y rastreadores escuchan para mostrar el historial.

De esto se siguen dos consecuencias. Primera, la identidad de un token es su dirección de contrato, no su nombre ni su logo — cualquiera puede desplegar un contrato que se llame como quiera. Segunda, las aprobaciones merecen respeto: aprobar un contrato malicioso puede permitirle mover tus tokens, y por eso la [verificación del contrato](/es/token/verify/) va antes de cualquier intercambio.

## BEP-20 frente a BEP-2 y ERC-20

BNB Chain históricamente tuvo dos estándares de tokens. BEP-2 pertenecía a la BNB Beacon Chain original y ahora es heredado. BEP-20 es el estándar de BNB Smart Chain, la cadena compatible con EVM donde ocurre la actividad DeFi — PancakeSwap, el modo BNB Smart Chain de la mayoría de las billeteras y KRNT viven allí. ERC-20 es el equivalente de Ethereum; BEP-20 lo refleja deliberadamente para que las herramientas y las habilidades de los desarrolladores se transfieran entre ambos ecosistemas.

Cuando una guía dice «envía KRNT en BNB Smart Chain (BEP-20)», significa: usa la red BNB Smart Chain en tu billetera y el contrato del token `0xA0dcd9f952842E2e2e5E5441CC50007d169AcE5B`. Enviar en la red equivocada es uno de los errores de usuario más comunes — y más evitables — en cripto.

## Leer un token BEP-20 en BscScan

BscScan es el explorador de bloques de BNB Smart Chain y es la verdad de referencia para cualquier token BEP-20. En una página de token puedes leer el suministro total, la distribución de titulares, las transferencias recientes y el contrato en sí. Para KRNT, la página oficial es [bscscan.com/token/0xa0dcd9f952842e2e2e5e5441cc50007d169ace5b](https://bscscan.com/token/0xa0dcd9f952842e2e2e5e5441cc50007d169ace5b). Un hábito útil: antes de confiar en cualquier resumen de token en cualquier sitio web — incluido este — abre su página de BscScan y confirma que el suministro y los titulares coinciden con la afirmación. Nuestro [explicador del suministro controlado](/es/insights/controlled-supply-explained/) muestra cómo funciona esa comprobación para el techo de circulación de KRNT.

## Por qué KRNT es BEP-20

BNB Smart Chain ofrece a KARNET costos de transacción bajos, amplio soporte de billeteras y exchanges, y un entorno EVM al que las herramientas del estudio ya apuntan. BEP-20 específicamente significa que KRNT hereda toda esa superficie de compatibilidad: las billeteras estándar lo muestran, PancakeSwap lo negocia, los exploradores lo indexan y la [ruta oficial de compra](/es/buy/) es un enlace precargado en lugar de una integración personalizada. El estándar hace el trabajo aburrido para que el estudio pueda dedicar su esfuerzo a los productos.

*Fuentes: documentación de BNB Chain sobre el estándar BEP-20; White Paper 3.0 de KARNET para los parámetros de KRNT. Información, no asesoría financiera.*
