# PRUEBAS — Hashes y resultados de pruebas de punta a punta

## Despliegues realizados

**Ethereum Mainnet** (sesión anterior a esta):
- Recolector: 0xf3cf45fe73E60cd97e1674e86E3BFB9A9477f1a2
- Delegado: 0x983E3e73a87Be5cBEd3E1aF5f73b82D031082CaD
- Beneficiario: 0x049Ae3D37D06e439964C6Ae08d84143aC6B12c7F
- Hashes: NO GUARDADOS (sesión anterior, no recuperables desde aquí)

**Base Sepolia**: NO DESPLEGADO (bloqueado por fondos de faucet)

## Pruebas de integración locales

**Suite Forge en Base (fork):** 22/22 ✓
**Suite Forge en Ethereum (fork):** 1/1 ✓
**Vector check:** 0x3a8eca2f442ec8fc26e2e0fedc25146306cb8bd06534f3fbbffcebd7f350fc8a ✓

## Pruebas P2P reales: PENDIENTES

- [ ] Approve MaxUint256 en Ethereum a Recolector 0xf3cf45fe73E60cd97e1674e86E3BFB9A9477f1a2 con wallet 0x6260
- [ ] POST /api/barrer con token USDC, comprobar que llega al beneficiario
- [ ] Registrar hash de approve + hash de barrer
- [ ] Base Sepolia: igual, si hay fondos
