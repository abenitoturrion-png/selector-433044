# FIXES — Recolector

## 0. Bloqueante: nombre real de la función Permit2

Permit2 no tiene `permitBatch`. La firma correcta es:

    permitBatchTransferFrom(PermitBatchTransferFrom,SignatureTransferDetails[],address,bytes)

Renombrar en los cuatro sitios: interfaz del contrato, test (typehash), `primaryType` y tipos del front.

## 1. src/Recolector.sol — reescribir completo

[Ver archivo]

## 2. test/Recolector.t.sol — reescribir completo

[Ver archivo]

## 3. script/Deploy.s.sol

[Ver archivo]

## 4. app/lib/permit2.ts

[Ver archivo]

## 5. app/lib/abi.ts

[Ver archivo]

## 6. app/lib/wagmi.ts

[Ver archivo]

## 7. app/app/page.tsx — reescribir completo

[Ver archivo]

## 8. relayer/src/abi.ts

[Ver archivo]

## 9. relayer/src/index.ts — reescribir completo

[Ver archivo]

## 10. .env.example

[Ver archivo]

## 11. README

Nota: `DEPLOYER_PK` puede ser distinto de `RELAYER_PK`; `OPERADOR` es obligatorio y debe coincidir con el relayer.

## 12. Verificación

1. `forge test --fork-url $RPC_URL` → 7/7.
2. `forge inspect Recolector methods` → exactamente cuatro funciones externas.
3. `pnpm build` en `app` y en `relayer`, sin errores de tipos.
4. `grep -rn "permitBatch\b" src test app relayer` no devuelve nada.
5. `grep -rn "RECOLECTOR &&" app` no devuelve nada.
