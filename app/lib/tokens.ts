export type Token = { address: `0x${string}`; symbol: string; decimals: number };

export const PERMIT2 = '0x000000000022D473030F116dDEE9F6B43aC78BA3' as const;
export const RECOLECTOR = (process.env.NEXT_PUBLIC_RECOLECTOR ?? '0x') as `0x${string}`;
export const API = process.env.NEXT_PUBLIC_API ?? 'http://localhost:4000';
