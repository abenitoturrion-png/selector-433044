'use client';

import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { carteras } from '../lib/carteras';
import { conectarCartera } from '../lib/conectar';

interface SelectorCarterasProps {
  isOpen: boolean;
  onClose: () => void;
  projectId: string;
}

const CSS = `
.selector-backdrop {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.6);
  z-index: 999;
}

.selector-panel {
  position: fixed;
  left: 0;
  right: 0;
  bottom: 0;
  max-width: 480px;
  margin: 0 auto;
  background: #000;
  border-radius: 20px 20px 0 0;
  padding: 24px 16px;
  padding-bottom: calc(24px + env(safe-area-inset-bottom));
  z-index: 1000;
}

.selector-header h2 {
  margin: 0 0 4px;
  font-size: 18px;
  font-weight: 600;
  color: #fff;
}

.selector-header p {
  margin: 0;
  font-size: 13px;
  color: #9a9aa2;
}

.selector-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 10px;
  margin: 20px 0;
}

.selector-item {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 6px;
  padding: 12px 6px;
  background: #1b1b1f;
  border: 1px solid #2a2a30;
  border-radius: 14px;
  cursor: pointer;
  transition: background 150ms, border-color 150ms;
  font-family: inherit;
  color: #e7e7ea;
  font-size: 11px;
  text-align: center;
  line-height: 1.2;
}

.selector-item:hover {
  background: #252529;
  border-color: #3a3a40;
}

.selector-item:focus {
  outline: none;
  background: #2a2a30;
  border-color: #0066cc;
}

.selector-item img {
  width: 40px;
  height: 40px;
  display: block;
  object-fit: contain;
}

.selector-item-fallback {
  width: 40px;
  height: 40px;
  background: #2a2a30;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 16px;
  font-weight: 600;
  color: #cfcfd6;
}

.selector-popular {
  position: absolute;
  top: 4px;
  right: 4px;
  background: #2a2a30;
  color: #cfcfd6;
  font-size: 7px;
  font-weight: 700;
  padding: 2px 4px;
  border-radius: 3px;
  letter-spacing: 0.5px;
}

.selector-todas {
  grid-column: 1 / -1;
  background: #1b1b1f;
}

.selector-todas span {
  color: #e7e7ea;
}

.selector-footer {
  text-align: center;
  padding-top: 12px;
  font-size: 12px;
  color: #9a9aa2;
}

.selector-footer a {
  color: #0066cc;
  text-decoration: none;
}

.selector-footer a:hover {
  text-decoration: underline;
}
`;

export function SelectorCarteras({ isOpen, onClose, projectId }: SelectorCarterasProps) {
  const triggerRef = useRef<HTMLElement | null>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!isOpen) return;

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    triggerRef.current = document.activeElement as HTMLElement;

    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };

    document.addEventListener('keydown', handleEscape);

    return () => {
      document.body.style.overflow = originalOverflow;
      document.removeEventListener('keydown', handleEscape);
    };
  }, [isOpen, onClose]);

  useEffect(() => {
    if (!isOpen && triggerRef.current) {
      triggerRef.current.focus();
    }
  }, [isOpen]);

  if (!mounted || !isOpen) return null;

  const handleConnect = async (cartId: string) => {
    onClose();
    await conectarCartera(cartId, projectId);
  };

  const content = (
    <>
      <style>{CSS}</style>
      <div className="selector-backdrop" onClick={(e) => e.target === e.currentTarget && onClose()} />
      <div className="selector-panel" role="dialog" aria-modal="true" aria-label="Conectar cartera">
        <div className="selector-header">
          <h2>Conectar cartera</h2>
          <p>Solo lectura. No se pide frase semilla.</p>
        </div>

        <div className="selector-grid">
          {carteras.map((cartera) => (
            <button
              key={cartera.id}
              className="selector-item"
              onClick={() => handleConnect(cartera.id)}
            >
              {cartera.popular && <div className="selector-popular">POPULAR</div>}
              <LogoImage src={cartera.logo} alt={cartera.nombre} name={cartera.nombre} />
              <span>{cartera.nombre}</span>
            </button>
          ))}

          <button className="selector-item selector-todas" onClick={onClose}>
            <div style={{ fontSize: '14px', fontWeight: '600' }}>Todas</div>
            <span>+500</span>
          </button>
        </div>

        <div className="selector-footer">
          <p>
            ¿No tienes cartera?{' '}
            <a href="https://ethereum.org/es/wallets/find-wallet" target="_blank" rel="noopener">
              Empieza aquí
            </a>
          </p>
        </div>
      </div>
    </>
  );

  return createPortal(content, document.body);
}

function LogoImage({ src, alt, name }: { src: string; alt: string; name: string }) {
  const [error, setError] = useState(false);

  if (error) {
    const initial = name.charAt(0).toUpperCase();
    return <div className="selector-item-fallback">{initial}</div>;
  }

  return <img src={src} alt={alt} onError={() => setError(true)} />;
}
