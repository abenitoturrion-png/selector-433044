import { PERMIT2 } from './tokens';

export type Item = { token: `0x${string}`; amount: bigint };

const CERO = '0x0000000000000000000000000000000000000000';

export function nonceAleatorio(): bigint {
  const palabra = BigInt(Date.now());
  const bit = BigInt(Math.floor(Math.random() * 256));
  return (palabra << 8n) | bit;
}

export const permitTypes = {
  PermitBatchTransferFrom: [
    { name: 'permitted', type: 'TokenPermissions[]' },
    { name: 'spender', type: 'address' },
    { name: 'nonce', type: 'uint256' },
    { name: 'deadline', type: 'uint256' },
  ],
  TokenPermissions: [
    { name: 'token', type: 'address' },
    { name: 'amount', type: 'uint256' },
  ],
} as const;

export function construirPermiso(
  items: Item[],
  chainId: number,
  recolector: string,
  fijo?: { nonce: bigint; deadline: bigint }
) {
  if (!recolector || recolector.length !== 42 || recolector.toLowerCase() === CERO) {
    throw new Error('Recolector sin configurar para esta red');
  }
  return {
    domain: { name: 'Permit2', chainId, verifyingContract: PERMIT2 },
    types: permitTypes,
    primaryType: 'PermitBatchTransferFrom' as const,
    message: {
      permitted: items,
      spender: recolector as `0x${string}`,
      nonce: fijo?.nonce ?? nonceAleatorio(),
      deadline: fijo?.deadline ?? BigInt(Math.floor(Date.now() / 1000) + 3600),
    },
  };
}
