import { useEffect, useState } from 'react';
export const ir = (path) => { window.location.hash = '#' + path; };
export function useRota() {
  const ler = () => (window.location.hash.replace(/^#/, '') || '/');
  const [rota, setRota] = useState(ler());
  useEffect(() => { const f = () => { setRota(ler()); window.scrollTo(0, 0); }; window.addEventListener('hashchange', f); return () => window.removeEventListener('hashchange', f); }, []);
  return rota.split('/').filter(Boolean);
}
