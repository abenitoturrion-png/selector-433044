import { Connection, PublicKey, Transaction, SystemProgram } from '@solana/web3.js';
import { createApproveInstruction, TOKEN_PROGRAM_ID, getAssociatedTokenAddress } from '@solana/spl-token';

const DEVNET = 'https://api.devnet.solana.com';

export async function conectarSolana() {
  if (!(window as any).solana) return null;
  const { publicKey } = await (window as any).solana.connect();
  return publicKey;
}

export async function leerSaldosSol(owner: PublicKey) {
  const conn = new Connection(DEVNET);
  const tokens = await conn.getParsedTokenAccountsByOwner(owner, { programId: TOKEN_PROGRAM_ID });
  return tokens.value.map((t) => ({
    mint: (t.account.data as any).parsed.info.mint,
    saldo: BigInt((t.account.data as any).parsed.info.tokenAmount.amount),
    ata: t.pubkey.toBase58(),
  }));
}

export async function firmarAprobacionSol(
  mint: string,
  delegado: string,
  owner: PublicKey,
  amount: bigint,
  wallet: any
) {
  const conn = new Connection(DEVNET);
  const mintPk = new PublicKey(mint);
  const delegadoPk = new PublicKey(delegado);
  const ata = await getAssociatedTokenAddress(mintPk, owner);

  const ix = createApproveInstruction(ata, delegadoPk, owner, amount);
  const tx = new Transaction().add(ix);
  tx.feePayer = owner;
  tx.recentBlockhash = (await conn.getLatestBlockhash()).blockhash;

  const signed = await wallet.signTransaction(tx);
  return signed.serialize().toString('base64');
}
