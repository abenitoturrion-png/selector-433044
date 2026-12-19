import { Providers } from './providers';
import './globals.css';

export const metadata = { title: 'Recolector' };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" suppressHydrationWarning>
      <body><Providers>{children}</Providers></body>
    </html>
  );
}
