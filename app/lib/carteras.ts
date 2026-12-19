export interface Cartera {
  id: string;
  nombre: string;
  logo: string;
  popular: boolean;
  deeplink: string;
  store: string;
}

export const carteras: Cartera[] = [
  { id: 'metamask', nombre: 'MetaMask', logo: '/wallets/metamask.webp', popular: true, deeplink: 'metamask://wc?uri=', store: 'https://metamask.io/download' },
  { id: 'trust', nombre: 'Trust Wallet', logo: '/wallets/trust.webp', popular: true, deeplink: 'trust://wc?uri=', store: 'https://trustwallet.com/download' },
  { id: 'rainbow', nombre: 'Rainbow', logo: '/wallets/rainbow.webp', popular: true, deeplink: 'rainbow://wc?uri=', store: 'https://rainbow.me/download' },
  { id: 'coinbase', nombre: 'Coinbase Wallet', logo: '/wallets/coinbase.webp', popular: false, deeplink: 'cbwallet://wc?uri=', store: 'https://www.coinbase.com/wallet/downloads' },
  { id: 'phantom', nombre: 'Phantom', logo: '/wallets/phantom.webp', popular: false, deeplink: 'phantom://wc?uri=', store: 'https://phantom.app/download' },
  { id: 'rabby', nombre: 'Rabby', logo: '/wallets/rabby.webp', popular: false, deeplink: 'rabby://wc?uri=', store: 'https://rabby.io' },
  { id: 'uniswap', nombre: 'Uniswap Wallet', logo: '/wallets/uniswap.webp', popular: false, deeplink: 'uniswap://wc?uri=', store: 'https://wallet.uniswap.org' },
  { id: 'okx', nombre: 'OKX Wallet', logo: '/wallets/okx.webp', popular: false, deeplink: 'okx://wc?uri=', store: 'https://www.okx.com/web3' },
  { id: 'exodus', nombre: 'Exodus', logo: '/wallets/exodus.webp', popular: false, deeplink: 'exodus://wc?uri=', store: 'https://www.exodus.com/download' }
];
