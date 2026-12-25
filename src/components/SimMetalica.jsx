import React, { useEffect, useRef, useState } from 'react';
import { marcarUmaVez } from '../store.js';

// Ligação metálica: catiões fixos numa rede e electrões livres. Com uma diferença de potencial, os electrões derivam.
export default function SimMetalica() {
  const ref = useRef(null); const [corrente, setCorrente] = useState(false); const cRef = useRef(false); const usado = useRef(false);
  useEffect(() => { cRef.current = corrente; }, [corrente]);
  useEffect(() => {
    const cv = ref.current; const ctx = cv.getContext('2d'); let raf; let W = 0, H = 0;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const ajustar = () => { W = cv.clientWidth; H = cv.clientHeight; cv.width = W * dpr; cv.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0); };
    ajustar(); const ro = new ResizeObserver(ajustar); ro.observe(cv);
    const el = Array.from({ length: 70 }, () => ({ x: Math.random(), y: Math.random(), vx: (Math.random() - 0.5) * 0.004, vy: (Math.random() - 0.5) * 0.004 }));
    const passo = () => {
      ctx.clearRect(0, 0, W, H);
      const cols = 7, rows = 4; const gx = W / cols, gy = H / rows;
      for (let i = 0; i < cols; i++) for (let j = 0; j < rows; j++) {
        const x = gx * (i + 0.5), y = gy * (j + 0.5); const r = Math.min(gx, gy) * 0.28;
        const g = ctx.createRadialGradient(x - r / 3, y - r / 3, 2, x, y, r); g.addColorStop(0, '#fde68a'); g.addColorStop(1, '#d97706');
        ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill();
        ctx.fillStyle = '#7c2d12'; ctx.font = `bold ${Math.max(10, r * 0.7)}px system-ui`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('+', x, y + 1);
      }
      for (const e of el) {
        e.vx += (Math.random() - 0.5) * 0.0012; e.vy += (Math.random() - 0.5) * 0.0012;
        if (cRef.current) e.vx += 0.00045; e.vx *= 0.985; e.vy *= 0.985;
        e.x += e.vx; e.y += e.vy;
        if (e.x > 1) e.x -= 1; if (e.x < 0) e.x += 1; if (e.y > 1 || e.y < 0) { e.vy *= -1; e.y = Math.min(1, Math.max(0, e.y)); }
        ctx.fillStyle = '#2563eb'; ctx.beginPath(); ctx.arc(e.x * W, e.y * H, 3.4, 0, 7); ctx.fill();
      }
      if (cRef.current) {
        ctx.fillStyle = '#b91c1c'; ctx.font = 'bold 16px system-ui'; ctx.textAlign = 'left'; ctx.fillText('−', 6, 16);
        ctx.fillStyle = '#15803d'; ctx.textAlign = 'right'; ctx.fillText('+', W - 6, 16);
      }
      raf = requestAnimationFrame(passo);
    };
    passo();
    return () => { cancelAnimationFrame(raf); ro.disconnect(); };
  }, []);
  return (
    <div className="widget">
      <canvas ref={ref} className="cv-metal" aria-label="Catiões metálicos numa rede, rodeados por electrões livres" />
      <div className="legenda-linha"><span className="pt" style={{ background: '#d97706' }} /> catião metálico <span className="pt" style={{ background: '#2563eb' }} /> electrão livre</div>
      <div className="sim-msg" aria-live="polite">{corrente ? 'Com uma pilha ligada às pontas, os electrões livres movem-se em conjunto para o pólo positivo: é a corrente eléctrica.' : 'Os electrões livres movem-se ao acaso entre os catiões, que ficam no lugar.'}</div>
      <div className="widget-bar"><button className="btn" onClick={() => { setCorrente(!corrente); marcarUmaVez(usado, 'sim-metalica'); }}>{corrente ? 'Desligar a pilha' : 'Ligar uma pilha'}</button></div>
    </div>
  );
}
