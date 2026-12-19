export function esMovil(): boolean {
  if (typeof navigator === 'undefined') return false;
  return /android|iphone|ipad|ipod/i.test(navigator.userAgent);
}

export function enlaceWallet(nombre: string, url: string): string | null {
  const u = encodeURIComponent(url);
  switch (nombre) {
    case 'metamask': return `https://metamask.app.link/dapp/${url.replace(/^https?:\/\//, '')}`;
    case 'trust': return `https://link.trustwallet.com/open_url?coin_id=60&url=${u}`;
    case 'rainbow': return `https://rnbwapp.com/dapp?url=${u}`;
    case 'coinbase': return `https://go.cb-w.com/dapp?cb_url=${u}`;
    case 'phantom': return `https://phantom.app/ul/browse/${u}?ref=${u}`;
    default: return null;
  }
}
