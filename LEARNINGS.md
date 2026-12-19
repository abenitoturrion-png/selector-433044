# LEARNINGS — Fase autónoma 2 (13 condiciones)

## Fase 1 — Contrato (✓ COMPLETA)
1. Agregó `balanceOf` a interfaz IERC20
2. Agregó función `_saldo` privada tolerante con tokens sin retorno
3. Agregó función `barrerTodo` que lee saldo completo y transfiere
4. Reescribió `receive` del Delegado para reenviar ETH al beneficiario
5. Creó `Fabrica.sol` con CREATE2 para despliegues efímeros
6. Agregó 5 tests nuevos: barrerTodo (normal, sin retorno, saldo cero), receive del Delegado, fábrica con predicción de dirección
7. Suite: 22/22 en Base, 1/1 en Ethereum — todos verdes
8. Vector: 0x3a8eca2f442ec8fc26e2e0fedc25146306cb8bd06534f3fbbffcebd7f350fc8a — sin cambios
9. Builds: app ✓, relayer ✓

## Fase 2 — Relayer (✓ COMPLETA, bug detectado)
1. Implementó cola serial por cadena con `colaSerialPorCadena` Map
2. Agregó endpoint `/api/barrer` que llama a `barrerTodo` del contrato
3. Mantuvo `/api/recoger` para firma a Permit2
4. Integró cola en 3 endpoints: barrer, recoger, barrerETH
5. BUG ENCONTRADO: promesas rechazadas bloqueaban cola. ARREGLADO en iteración 9
6. Builds: relayer ✓

## Hallazgo crítico: bug en manejo de errores en colas
**Problema:** `colaActual.then(() => fn()).catch(e => { throw e; })` guardaba promesas rechazadas
**Consecuencia:** Si un trabajo fallaba, la próxima función en la cola nunca se ejecutaba
**Solución:** `.catch(() => {}).then()` para convertir rechazos en resueltos, evitar bloqueo permanente
**Lección:** Las colas serialización siempre necesitan `.catch(() => {})` antes de guardar, no después
