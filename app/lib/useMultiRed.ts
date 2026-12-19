import { useState, useEffect } from 'react';
import { REDES } from './redes';

export type Saldos = Record<number, { red: string; nativo: string; total: string }>;

export function useMultiRed(direccion: string | undefined) {
  const [saldos, setSaldos] = useState<Saldos>({});
  const [cargando, setCargando] = useState(false);
  const [chainActual, setChainActual] = useState<number>(8453); // Base por defecto

  useEffect(() => {
    if (!direccion) return;

    const cargar = async () => {
      setCargando(true);
      try {
        const res = await fetch(`${process.env.NEXT_PUBLIC_API}/api/saldos?direccion=${direccion}`);
        if (!res.ok) return;
        const datos = (await res.json()) as Saldos;
        setSaldos(datos);

        // Encontrar la red con más saldo
        let maxSaldo = 0n;
        let mejorRed = 8453;
        for (const [chainId, info] of Object.entries(datos)) {
          const amount = BigInt(Math.floor(parseFloat(info.nativo) * 1e18));
          if (amount > maxSaldo) {
            maxSaldo = amount;
            mejorRed = Number(chainId);
          }
        }
        setChainActual(mejorRed);
      } catch (e) {
        console.error('Error cargando saldos:', e);
      } finally {
        setCargando(false);
      }
    };

    cargar();
  }, [direccion]);

  return { saldos, cargando, chainActual, setChainActual, redActual: REDES[chainActual] };
}
