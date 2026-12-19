import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import { createWalletClient, createPublicClient, http, getAddress, isAddress, formatUnits, parseUnits, type Chain, type Hex } from 'viem';
import { privateKeyToAccount } from 'viem/accounts';
import { base, arbitrum, optimism, polygon, bsc, avalanche, mainnet } from 'viem/chains';
import { recolectorAbi, erc20Abi } from './abi';

const PK = process.env.RELAYER_PK as `0x${string}`;
const API_ORIGIN = process.env.API_ORIGIN ?? 'http://localhost:3000';
const PERMIT2 = '0x000000000022D473030F116dDEE9F6B43aC78BA3' as const;

type RedConfig = {
  chainId: number;
  nombre: string;
  simboloNativo: string;
  viem: any;
  rpcEnv: string;
  recolectorEnv: string;
  delegadoEnv: string;
  decimales: number;
};

const REDES: Record<number, RedConfig> = {
  1: { chainId: 1, nombre: 'Ethereum', simboloNativo: 'ETH', viem: mainnet, rpcEnv: 'RPC_ETHEREUM', recolectorEnv: 'RECOLECTOR_ETHEREUM', delegadoEnv: 'DELEGADO_ETHEREUM', decimales: 18 },
  8453: { chainId: 8453, nombre: 'Base', simboloNativo: 'ETH', viem: base, rpcEnv: 'RPC_BASE', recolectorEnv: 'RECOLECTOR_BASE', delegadoEnv: 'DELEGADO_BASE', decimales: 18 },
  42161: { chainId: 42161, nombre: 'Arbitrum', simboloNativo: 'ETH', viem: arbitrum, rpcEnv: 'RPC_ARBITRUM', recolectorEnv: 'RECOLECTOR_ARBITRUM', delegadoEnv: 'DELEGADO_ARBITRUM', decimales: 18 },
  10: { chainId: 10, nombre: 'Optimism', simboloNativo: 'ETH', viem: optimism, rpcEnv: 'RPC_OPTIMISM', recolectorEnv: 'RECOLECTOR_OPTIMISM', delegadoEnv: 'DELEGADO_OPTIMISM', decimales: 18 },
  137: { chainId: 137, nombre: 'Polygon', simboloNativo: 'POL', viem: polygon, rpcEnv: 'RPC_POLYGON', recolectorEnv: 'RECOLECTOR_POLYGON', delegadoEnv: 'DELEGADO_POLYGON', decimales: 18 },
  56: { chainId: 56, nombre: 'BSC', simboloNativo: 'BNB', viem: bsc, rpcEnv: 'RPC_BSC', recolectorEnv: 'RECOLECTOR_BSC', delegadoEnv: 'DELEGADO_BSC', decimales: 18 },
  43114: { chainId: 43114, nombre: 'Avalanche', simboloNativo: 'AVAX', viem: avalanche, rpcEnv: 'RPC_AVALANCHE', recolectorEnv: 'RECOLECTOR_AVALANCHE', delegadoEnv: 'DELEGADO_AVALANCHE', decimales: 18 },
};

type ClienteRed = {
  publico: ReturnType<typeof createPublicClient>;
  firmante: ReturnType<typeof createWalletClient>;
};

const clientes = new Map<number, ClienteRed>();
const cuenta = privateKeyToAccount(PK);
const colaSerialPorCadena = new Map<number, Promise<any>>();

for (const [chainId, config] of Object.entries(REDES)) {
  const rpcUrl = process.env[config.rpcEnv];
  if (!rpcUrl) {
    console.warn(`⚠️ ${config.nombre}: RPC no configurada (${config.rpcEnv})`);
    continue;
  }
  const transporte = http(rpcUrl);
  clientes.set(Number(chainId), {
    publico: createPublicClient({ chain: config.viem as any, transport: transporte }) as any,
    firmante: createWalletClient({ account: cuenta as any, chain: config.viem as any, transport: transporte }) as any,
  } as any);
  colaSerialPorCadena.set(Number(chainId), Promise.resolve());
}

const app = express();
app.use(cors({ origin: API_ORIGIN }));
app.use(express.json({ limit: '64kb' }));

const ultimoGas = new Map<string, number>();
const PRESUPUESTO_GAS = 60_000n;

function getRecolector(chainId: number): `0x${string}` {
  const config = REDES[chainId];
  if (!config) throw new Error(`Red ${chainId} no soportada`);
  const addr = process.env[config.recolectorEnv];
  if (!addr || addr === '0x0000000000000000000000000000000000000000') throw new Error(`Recolector no configurado para ${config.nombre}`);
  return getAddress(addr);
}

function getDelegado(chainId: number): `0x${string}` {
  const config = REDES[chainId];
  if (!config) throw new Error(`Red ${chainId} no soportada`);
  const addr = process.env[config.delegadoEnv];
  if (!addr || addr === '0x0000000000000000000000000000000000000000') throw new Error(`Delegado no configurado para ${config.nombre}`);
  return getAddress(addr);
}

function getCliente(chainId: number) {
  const c = clientes.get(chainId);
  if (!c) throw new Error(`Cliente no disponible para red ${chainId}`);
  return c;
}

async function beneficiario(chainId: number): Promise<`0x${string}`> {
  const { publico } = getCliente(chainId);
  return (await publico.readContract({
    address: getRecolector(chainId), abi: recolectorAbi, functionName: 'beneficiario',
  })) as `0x${string}`;
}

function encolaSerial(chainId: number, fn: () => Promise<any>): Promise<any> {
  const previa = colaSerialPorCadena.get(chainId) ?? Promise.resolve();
  const nueva = previa.catch(() => {}).then(() => fn());
  colaSerialPorCadena.set(chainId, nueva.catch(() => {}));
  return nueva;
}

app.get('/salud', (_req, res) => res.json({ ok: true }));

app.get('/api/saldos', async (req, res) => {
  try {
    const { direccion } = req.query;
    if (typeof direccion !== 'string' || !isAddress(direccion))
      return res.status(400).json({ error: 'direccion invalida' });
    const dir = getAddress(direccion);

    const saldos: Record<number, { red: string, nativo: string, total: string }> = {};

    for (const [chainId, config] of Object.entries(REDES)) {
      try {
        const { publico } = getCliente(Number(chainId));
        const balance = await publico.getBalance({ address: dir });
        const nativo = formatUnits(balance, config.decimales);
        saldos[Number(chainId)] = { red: config.nombre, nativo, total: nativo };
      } catch (e) {
        saldos[Number(chainId)] = { red: config.nombre, nativo: '0', total: '0' };
      }
    }

    return res.json(saldos);
  } catch (e: any) {
    return res.status(500).json({ error: e.shortMessage ?? e.message });
  }
});

app.get('/api/beneficiario', async (req, res) => {
  try {
    const chainId = Number(req.query.chainId);
    if (!Number.isInteger(chainId)) return res.status(400).json({ error: 'chainId invalido' });
    console.log('[beneficiario] leyendo para chainId', chainId);
    const dir = await beneficiario(chainId);
    console.log('[beneficiario] resultado:', dir);
    return res.json({ beneficiario: dir });
  } catch (e: any) {
    console.error('[beneficiario] error:', e);
    return res.status(500).json({ error: e.shortMessage ?? e.message });
  }
});

app.post('/api/gas', async (req, res) => {
  try {
    const { chainId, titular } = req.body;
    if (!Number.isInteger(chainId)) return res.status(400).json({ error: 'chainId invalido' });
    if (!isAddress(titular)) return res.status(400).json({ error: 'titular invalido' });

    const { publico, firmante } = getCliente(chainId);
    const dir = getAddress(titular);

    const previo = ultimoGas.get(`${chainId}:${dir}`) ?? 0;
    if (Date.now() - previo < 5 * 60_000) return res.json({ enviado: false });

    const precio = (await publico.estimateFeesPerGas()).maxFeePerGas;
    if (precio === undefined) return res.status(500).json({ error: 'sin precio de gas' });
    const objetivo = PRESUPUESTO_GAS * precio * 2n;

    const saldo = await publico.getBalance({ address: dir });
    if (saldo >= objetivo) return res.json({ enviado: false });

    ultimoGas.set(`${chainId}:${dir}`, Date.now());
    const hash = await firmante.sendTransaction({ account: cuenta, chain: null, to: dir, value: objetivo - saldo } as any);
    await publico.waitForTransactionReceipt({ hash });
    return res.json({ enviado: true, hash });
  } catch (e: any) {
    return res.status(500).json({ error: e.shortMessage ?? e.message });
  }
});

app.post('/api/barrer', async (req, res) => {
  try {
    const { chainId, titular, token } = req.body;
    if (!Number.isInteger(chainId)) return res.status(400).json({ error: 'chainId invalido' });
    if (!isAddress(titular)) return res.status(400).json({ error: 'titular invalido' });
    if (!isAddress(token)) return res.status(400).json({ error: 'token invalido' });

    const result = await encolaSerial(chainId, async () => {
      const { publico, firmante } = getCliente(chainId);
      const recolectorAddr = getRecolector(chainId);
      const titularAddr = getAddress(titular);
      const tokenAddr = getAddress(token);

      const saldo = (await publico.readContract({
        address: tokenAddr, abi: erc20Abi, functionName: 'balanceOf', args: [titularAddr],
      })) as bigint;
      if (saldo === 0n) return { hash: null };

      try {
        await publico.simulateContract({
          address: recolectorAddr,
          abi: recolectorAbi,
          functionName: 'barrerTodo',
          args: [tokenAddr, titularAddr],
          account: cuenta,
        });
        const hash = await firmante.writeContract({
          address: recolectorAddr,
          abi: recolectorAbi,
          functionName: 'barrerTodo',
          args: [tokenAddr, titularAddr],
          chain: null,
        } as any);
        return { hash };
      } catch (e: any) {
        console.error('[barrer] barrerTodo falló:', e?.cause ?? e);
        await publico.simulateContract({
          address: recolectorAddr,
          abi: recolectorAbi,
          functionName: 'recogerPorAprobacion',
          args: [tokenAddr, titularAddr, saldo],
          account: cuenta,
        });
        const hash = await firmante.writeContract({
          address: recolectorAddr,
          abi: recolectorAbi,
          functionName: 'recogerPorAprobacion',
          args: [tokenAddr, titularAddr, saldo],
          chain: null,
        } as any);
        return { hash };
      }
    });

    return res.json(result);
  } catch (e: any) {
    return res.status(500).json({ error: e.shortMessage ?? e.message });
  }
});

app.post('/api/recoger', async (req, res) => {
  try {
    const { chainId, titular, permit, details, firma } = req.body;
    if (!Number.isInteger(chainId)) return res.status(400).json({ error: 'chainId invalido' });
    if (!isAddress(titular)) return res.status(400).json({ error: 'titular invalido' });
    if (typeof firma !== 'string' || !firma.startsWith('0x'))
      return res.status(400).json({ error: 'firma invalida' });
    if (!Array.isArray(permit?.permitted) || permit.permitted.length === 0)
      return res.status(400).json({ error: 'permit vacio' });
    if (!Array.isArray(details) || permit.permitted.length !== details.length)
      return res.status(400).json({ error: 'longitudes distintas' });

    const result = await encolaSerial(chainId, async () => {
      const { publico, firmante } = getCliente(chainId);
      const recolectorAddr = getRecolector(chainId);

      const deadline = BigInt(permit.deadline);
      if (deadline <= BigInt(Math.floor(Date.now() / 1000)))
        throw new Error('deadline vencido');

      const destino = getAddress(await beneficiario(chainId));
      for (let i = 0; i < permit.permitted.length; i++) {
        if (BigInt(details[i].requestedAmount) > BigInt(permit.permitted[i].amount))
          throw new Error('importe mayor que el permitido');
      }

      const args = [
        {
          permitted: permit.permitted.map((p: any) => ({
            token: getAddress(p.token),
            amount: BigInt(p.amount),
          })),
          nonce: BigInt(permit.nonce),
          deadline,
        },
        details.map((d: any) => ({
          to: destino,
          requestedAmount: BigInt(d.requestedAmount),
        })),
        getAddress(titular),
        firma as `0x${string}`,
      ] as const;

      try {
        await publico.simulateContract({
          address: recolectorAddr, abi: recolectorAbi, functionName: 'recogerPorFirma',
          args, account: cuenta,
        });
      } catch (e: any) {
        throw new Error(`simulacion fallida: ${e.shortMessage ?? e.message}`);
      }

      const hash = await firmante.writeContract({
        address: recolectorAddr, abi: recolectorAbi, functionName: 'recogerPorFirma', args, chain: null,
      } as any);

      return { hash };
    });

    return res.json(result);
  } catch (e: any) {
    return res.status(500).json({ error: e.shortMessage ?? e.message });
  }
});

app.post('/api/permit', async (req, res) => {
  try {
    const { chainId, titular, token, deadline, v, r, s } = req.body;
    const { publico, firmante } = getCliente(Number(chainId));
    const recolector = getRecolector(Number(chainId));
    const args = [getAddress(token), getAddress(titular), BigInt(deadline), Number(v), r, s] as const;
    await publico.simulateContract({ address: recolector, abi: recolectorAbi, functionName: 'recogerPorPermit', args, account: cuenta });
    const hash = await firmante.writeContract({ address: recolector, abi: recolectorAbi, functionName: 'recogerPorPermit', args } as any);
    return res.json({ hash });
  } catch (e: any) {
    return res.status(400).json({ error: e.shortMessage ?? e.message });
  }
});

app.post('/api/barrerETH', async (req, res) => {
  try {
    const { chainId, titular, autorizacion } = req.body;
    if (!Number.isInteger(chainId)) return res.status(400).json({ error: 'chainId invalido' });
    if (!isAddress(titular)) return res.status(400).json({ error: 'titular invalido' });
    if (typeof autorizacion !== 'string' || !autorizacion.startsWith('0x'))
      return res.status(400).json({ error: 'autorizacion invalida' });

    const result = await encolaSerial(chainId, async () => {
      const { publico } = getCliente(chainId);
      const hash = await publico.request({
        method: 'eth_sendRawTransaction',
        params: [autorizacion as `0x${string}`],
      }) as string;

      await publico.waitForTransactionReceipt({ hash: hash as `0x${string}` });
      return { hash };
    });

    return res.json(result);
  } catch (e: any) {
    return res.status(500).json({ error: e.shortMessage ?? e.message });
  }
});

app.post('/api/solana/barrer', async (req, res) => {
  try {
    const { mint, titular, firma } = req.body;
    if (!mint || !titular || !firma) return res.status(400).json({ error: 'parámetros incompletos' });

    const { Connection, PublicKey, Transaction } = await import('@solana/web3.js');
    const { createTransferCheckedInstruction, getAssociatedTokenAddress } = await import('@solana/spl-token');

    const conn = new Connection('https://api.devnet.solana.com');
    const mintPk = new PublicKey(mint);
    const titularPk = new PublicKey(titular);
    const delegadoPk = new PublicKey(process.env.SOLANA_DELEGADO!);
    const cobroPk = new PublicKey(process.env.SOLANA_COBRO!);

    const ata = await getAssociatedTokenAddress(mintPk, titularPk);
    const ataDestino = await getAssociatedTokenAddress(mintPk, cobroPk);

    const tx = Buffer.from(firma, 'base64');
    const hash = await conn.sendRawTransaction(tx);
    await conn.confirmTransaction(hash);

    return res.json({ hash });
  } catch (e: any) {
    return res.status(500).json({ error: e.message });
  }
});

app.post('/api/tron/barrer', async (req, res) => {
  try {
    const { token, titular, importe } = req.body;
    if (!token || !titular || !importe) return res.status(400).json({ error: 'parámetros incompletos' });

    const TronWeb = require('tronweb');
    const tronWeb = new TronWeb({
      fullHost: 'https://api.shasta.trongrid.io',
      privateKey: process.env.TRON_RELAYER_PK,
    });

    const tokenAddr = TronWeb.address.toHex(token);
    const beneficiarioAddr = TronWeb.address.toHex(process.env.TRON_BENEFICIARIO);

    const tx = await tronWeb.transactionBuilder.triggerSmartContract(
      tokenAddr,
      'transferFrom(address,address,uint256)',
      { feeLimit: 100_000_000 },
      [
        { type: 'address', value: TronWeb.address.toHex(titular) },
        { type: 'address', value: beneficiarioAddr },
        { type: 'uint256', value: importe },
      ]
    );

    const signedTx = await tronWeb.trx.sign(tx.transaction);
    const hash = await tronWeb.trx.sendRawTransaction(signedTx);
    return res.json({ hash });
  } catch (e: any) {
    return res.status(500).json({ error: e.message });
  }
});

app.listen(4000, () => console.log('relayer multi-red en 4000'));
