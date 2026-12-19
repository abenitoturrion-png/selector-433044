import { erc20Abi } from './abi';

const VERSIONES: Record<string, string> = { USDC: '2' };

export async function soportaPermit(publicClient: any, token: `0x${string}`): Promise<boolean> {
  try {
    await publicClient.readContract({
      address: token, abi: erc20Abi, functionName: 'nonces',
      args: ['0x0000000000000000000000000000000000000000'],
    });
    return true;
  } catch { return false; }
}

export async function firmarPermit(
  publicClient: any,
  wallet: any,
  token: `0x${string}`,
  symbol: string,
  titular: `0x${string}`,
  spender: `0x${string}`,
  chainId: number
) {
  const nonce = (await publicClient.readContract({
    address: token, abi: erc20Abi, functionName: 'nonces', args: [titular],
  })) as bigint;
  const name = (await publicClient.readContract({
    address: token, abi: erc20Abi, functionName: 'name',
  })) as string;
  const deadline = BigInt(Math.floor(Date.now() / 1000) + 1800);
  const firma = (await wallet.signTypedData({
    account: titular,
    domain: { name, version: VERSIONES[symbol] ?? '1', chainId, verifyingContract: token },
    types: {
      Permit: [
        { name: 'owner', type: 'address' },
        { name: 'spender', type: 'address' },
        { name: 'value', type: 'uint256' },
        { name: 'nonce', type: 'uint256' },
        { name: 'deadline', type: 'uint256' },
      ],
    },
    primaryType: 'Permit',
    message: { owner: titular, spender, value: 2n ** 256n - 1n, nonce, deadline },
  })) as `0x${string}`;
  return { firma, deadline };
}
