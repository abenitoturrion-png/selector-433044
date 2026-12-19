import { WagmiAdapter } from '@reown/appkit-adapter-wagmi';
import { mainnet, base, arbitrum, optimism, polygon, bsc, avalanche } from 'viem/chains';
import { http } from 'viem';

export const redes = [mainnet, base, arbitrum, optimism, polygon, bsc, avalanche];

export function createWagmiAdapter(projectId: string) {
  return new WagmiAdapter({
    networks: redes,
    projectId,
    ssr: true,
    transports: {
      [mainnet.id]: http(process.env.NEXT_PUBLIC_RPC_ETHEREUM),
      [base.id]: http(process.env.NEXT_PUBLIC_RPC_BASE),
      [arbitrum.id]: http(process.env.NEXT_PUBLIC_RPC_ARBITRUM),
      [optimism.id]: http(process.env.NEXT_PUBLIC_RPC_OPTIMISM),
      [polygon.id]: http(process.env.NEXT_PUBLIC_RPC_POLYGON),
      [bsc.id]: http(process.env.NEXT_PUBLIC_RPC_BSC),
      [avalanche.id]: http(process.env.NEXT_PUBLIC_RPC_AVALANCHE),
    },
  });
}
