export async function conectarCartera(cartId: string, projectId: string): Promise<boolean> {
  // Si estamos en navegador inyectado (Trust, MetaMask, etc.)
  if (typeof window !== 'undefined' && (window as any).ethereum) {
    try {
      const accounts = await (window as any).ethereum.request({ method: 'eth_requestAccounts' });
      return accounts && accounts.length > 0;
    } catch (e) {
      console.error('[conectar] Error con provider inyectado:', e);
      return false;
    }
  }

  // En escritorio o sin provider inyectado, usar WalletConnect
  try {
    const { EthereumProvider } = await import('@walletconnect/ethereum-provider');
    const provider = await EthereumProvider.init({
      projectId,
      chains: [1],
      showQrModal: false,
      rpcMap: { 1: 'https://ethereum-rpc.publicnode.com' }
    });

    let uri = '';
    let resolved = false;

    // Escuchar el URI una sola vez
    const handleUri = (displayUri: string) => {
      uri = displayUri;
      resolved = true;

      const carteras = require('./carteras').carteras;
      const cartera = carteras.find((c: any) => c.id === cartId);

      if (cartera && uri) {
        const deeplink = cartera.deeplink + encodeURIComponent(uri);
        window.location.href = deeplink;
      }
    };

    provider.once('display_uri', handleUri);

    // connectAsync en paralelo
    provider.connect().catch(() => {});

    // Si en 6 segundos no hay sesión, mostrar enlace de instalación
    setTimeout(() => {
      if (!resolved && !provider.session) {
        const carteras = require('./carteras').carteras;
        const cartera = carteras.find((c: any) => c.id === cartId);
        if (cartera) {
          window.location.href = cartera.store;
        }
      }
    }, 6000);

    return true;
  } catch (e) {
    console.error('[conectar] Error con WalletConnect:', e);
    return false;
  }
}

export function esMovil(): boolean {
  if (typeof window === 'undefined') return false;

  if (window.matchMedia && window.matchMedia('(pointer: coarse)').matches) {
    return true;
  }

  const ua = navigator.userAgent.toLowerCase();
  return /iphone|ipad|ipod|android|webos|blackberry|windows phone/.test(ua);
}
