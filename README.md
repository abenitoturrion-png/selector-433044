# Recolector

## Setup

1. `cp .env.example .env` y rellena:
   - `RPC_URL`: endpoint de Base
   - `DEPLOYER_PK`: clave privada que desplegará el contrato
   - `RELAYER_PK`: clave privada del relayer (debe coincidir con `OPERADOR`)
   - `BENEFICIARIO`: dirección que recibirá los tokens
   - `OPERADOR`: dirección del relayer (debe ser la misma que genera `RELAYER_PK`)

2. `forge install foundry-rs/forge-std`

3. `forge test --fork-url $RPC_URL` → debe pasar 7/7 tests

4. `forge script script/Deploy.s.sol --rpc-url $RPC_URL --broadcast --verify`

5. Copia la dirección del contrato a `.env`:
   - `RECOLECTOR`
   - `NEXT_PUBLIC_RECOLECTOR`

6. `pnpm install` en `app/` y `relayer/`

7. `pnpm dev` en cada carpeta

## Notas importantes

- `OPERADOR` **debe coincidir con la dirección generada por `RELAYER_PK`**. Si no, el relayer no podrá llamar al contrato.
- `DEPLOYER_PK` puede ser distinto de `RELAYER_PK`.
- El relayer enviará gas al usuario si es necesario (endpoint `/api/gas`), pero primero.
- El frontend firma con Permit2 sin costo de gas.
- Una vez firmado y enviado al relayer, el relayer simula y ejecuta.

## Verificación

1. `forge test --fork-url $RPC_URL` → 7/7 ✓
2. `forge inspect Recolector methods` → 4 funciones externas
3. `pnpm build` sin errores de tipos
4. `grep -rn "permitBatch\b" src test app relayer` → vacío
5. `grep -rn "RECOLECTOR &&" app` → vacío
