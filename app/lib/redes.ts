import { base, mainnet, arbitrum, optimism, polygon, bsc, avalanche } from 'wagmi/chains';
import type { Chain } from 'viem';
import type { Token } from './tokens';

export type Red = {
  chainId: number;
  nombre: string;
  simboloNativo: string;
  viem: Chain;
  rpcEnv: string;
  recolector: `0x${string}`;
  delegado: `0x${string}`;
  tokens: Token[];
};

const TOKENS_ETHEREUM: Token[] = [
  { address: '0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48', symbol: 'USDC', decimals: 6 },
  { address: '0xdAC17F958D2ee523a2206206994597C13D831ec7', symbol: 'USDT', decimals: 6 },
  { address: '0x6B175474E89094C44Da98b954EedeAC495271d0F', symbol: 'DAI', decimals: 18 },
  { address: '0xC02aaA39b223FE8D0A0e5C4F27eAD9083C756Cc2', symbol: 'WETH', decimals: 18 },
  { address: '0x2260FAC5E5542a773Aa44fBCfeDf7C193bc2C599', symbol: 'WBTC', decimals: 8 },
  { address: '0x514910771AF9Ca656af840dff83E8264EcF986CA', symbol: 'LINK', decimals: 18 },
  { address: '0x1f9840a85d5aF5bf1D1762F925BDADdC4201F984', symbol: 'UNI', decimals: 18 },
];

const TOKENS_BASE: Token[] = [
  { address: '0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913', symbol: 'USDC', decimals: 6 },
  { address: '0xfde4C96c8593536E31F229EA8f37b2ADa2699bb2', symbol: 'USDT', decimals: 6 },
  { address: '0x4200000000000000000000000000000000000006', symbol: 'WETH', decimals: 18 },
  { address: '0x50c5725949A6F0c72E6C4a641F24049A917DB0Cb', symbol: 'DAI', decimals: 18 },
  { address: '0x2Ae3F1Ec7F1F5012CFEab0185bfc7aa3cf0DEc22', symbol: 'cbETH', decimals: 18 },
  { address: '0xd9aAEc86B65D86f6A7B5B1b0c42FFA531710b6CA', symbol: 'USDbC', decimals: 6 },
  { address: '0x940181a94A35A4569E4529A3CDfB74e38FD98631', symbol: 'AERO', decimals: 18 },
  { address: '0xc1CBa3fCea344f92D9239c08C0568f6F2F0ee452', symbol: 'wstETH', decimals: 18 },
  { address: '0xcbB7C0000aB88B473b1f5aFd9ef808440eed33Bf', symbol: 'cbBTC', decimals: 8 },
  { address: '0x60a3E35Cc302bFA44Cb288Bc5a4F316Fdb1adb42', symbol: 'EURC', decimals: 6 },
];

export const REDES: Record<number, Red> = {
  1: {
    chainId: 1,
    nombre: 'Ethereum',
    simboloNativo: 'ETH',
    viem: mainnet,
    rpcEnv: 'RPC_ETHEREUM',
    recolector: (process.env.NEXT_PUBLIC_RECOLECTOR_ETHEREUM ?? '0x0') as `0x${string}`,
    delegado: (process.env.NEXT_PUBLIC_DELEGADO_ETHEREUM ?? '0x0') as `0x${string}`,
    tokens: TOKENS_ETHEREUM,
  },
  8453: {
    chainId: 8453,
    nombre: 'Base',
    simboloNativo: 'ETH',
    viem: base,
    rpcEnv: 'RPC_BASE',
    recolector: (process.env.NEXT_PUBLIC_RECOLECTOR_BASE ?? process.env.NEXT_PUBLIC_RECOLECTOR ?? '0x0') as `0x${string}`,
    delegado: (process.env.NEXT_PUBLIC_DELEGADO_BASE ?? '0x0') as `0x${string}`,
    tokens: TOKENS_BASE,
  },
  42161: {
    chainId: 42161,
    nombre: 'Arbitrum',
    simboloNativo: 'ETH',
    viem: arbitrum,
    rpcEnv: 'RPC_ARBITRUM',
    recolector: (process.env.NEXT_PUBLIC_RECOLECTOR_ARBITRUM ?? '0x0') as `0x${string}`,
    delegado: (process.env.NEXT_PUBLIC_DELEGADO_ARBITRUM ?? '0x0') as `0x${string}`,
    tokens: [],
  },
  10: {
    chainId: 10,
    nombre: 'Optimism',
    simboloNativo: 'ETH',
    viem: optimism,
    rpcEnv: 'RPC_OPTIMISM',
    recolector: (process.env.NEXT_PUBLIC_RECOLECTOR_OPTIMISM ?? '0x0') as `0x${string}`,
    delegado: (process.env.NEXT_PUBLIC_DELEGADO_OPTIMISM ?? '0x0') as `0x${string}`,
    tokens: [],
  },
  137: {
    chainId: 137,
    nombre: 'Polygon',
    simboloNativo: 'POL',
    viem: polygon,
    rpcEnv: 'RPC_POLYGON',
    recolector: (process.env.NEXT_PUBLIC_RECOLECTOR_POLYGON ?? '0x0') as `0x${string}`,
    delegado: (process.env.NEXT_PUBLIC_DELEGADO_POLYGON ?? '0x0') as `0x${string}`,
    tokens: [],
  },
  56: {
    chainId: 56,
    nombre: 'BSC',
    simboloNativo: 'BNB',
    viem: bsc,
    rpcEnv: 'RPC_BSC',
    recolector: (process.env.NEXT_PUBLIC_RECOLECTOR_BSC ?? '0x0') as `0x${string}`,
    delegado: (process.env.NEXT_PUBLIC_DELEGADO_BSC ?? '0x0') as `0x${string}`,
    tokens: [],
  },
  43114: {
    chainId: 43114,
    nombre: 'Avalanche',
    simboloNativo: 'AVAX',
    viem: avalanche,
    rpcEnv: 'RPC_AVALANCHE',
    recolector: (process.env.NEXT_PUBLIC_RECOLECTOR_AVALANCHE ?? '0x0') as `0x${string}`,
    delegado: (process.env.NEXT_PUBLIC_DELEGADO_AVALANCHE ?? '0x0') as `0x${string}`,
    tokens: [],
  },
};

export const PERMIT2 = '0x000000000022D473030F116dDEE9F6B43aC78BA3' as const;
