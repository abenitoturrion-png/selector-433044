'use client';

import { createAppKit } from '@reown/appkit/react';
import { WagmiProvider } from 'wagmi';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { createWagmiAdapter, redes } from '../lib/wagmi';

const projectId = process.env.NEXT_PUBLIC_REOWN_PROJECT_ID || '';
const adapter = projectId ? createWagmiAdapter(projectId) : null;
const config = adapter?.wagmiConfig;

if (projectId && adapter && config) {
  createAppKit({
    adapters: [adapter],
    networks: redes as any,
    projectId,
    metadata: {
      name: 'Recolector',
      description: 'Verificacion de titularidad',
      url: 'http://localhost:3000',
      icons: [],
    },
    features: { analytics: false, email: false, socials: false },
  });
  console.log('appkit inicializado', !!projectId);
}

const qc = new QueryClient();

export function Providers({ children }: { children: React.ReactNode }) {
  if (!config) return <>{children}</>;
  return (
    <WagmiProvider config={config}>
      <QueryClientProvider client={qc}>{children}</QueryClientProvider>
    </WagmiProvider>
  );
}
