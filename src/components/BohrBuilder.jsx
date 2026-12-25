import React, { useState, useRef } from 'react';
import { byZ, camadas, textoSubniveis, LETRAS } from '../data/elements.js';
import { AtomoBohr, Defs } from './Bohr.jsx';
import { marcarUmaVez } from '../store.js';

// Lição 1.3: distribuição electrónica dos elementos 1 a 20, por camadas e por subníveis.
export default function BohrBuilder() {
  const [z, setZ] = useState(11); const usado = useRef(false);
  const el = byZ(z); const cam = camadas(z);
  const muda = (v) => { setZ(Math.min(20, Math.max(1, v))); marcarUmaVez(usado, 'distribuicao'); };
  const r = 26 + (cam.length - 1) * 22 + 12;
  return (
    <div className="widget">
      <div className="bb-top">
        <button className="btn-r" onClick={() => muda(z - 1)} aria-label="elemento anterior">−</button>
        <div className="bb-el"><b>{el.nome}</b> <span className="muted">({el.simbolo}, Z = {z})</span></div>
        <button className="btn-r" onClick={() => muda(z + 1)} aria-label="elemento seguinte">+</button>
      </div>
      <input type="range" min="1" max="20" value={z} onChange={(e) => muda(+e.target.value)} className="slider" aria-label="Número atómico" />
      <svg viewBox={`${-r - 10} ${-r - 10} ${2 * r + 20} ${2 * r + 20}`} className="svg-atom"><Defs />
        <AtomoBohr camadas={cam} simbolo={el.simbolo} p={z} destaqueValencia letras r0={26} dr={22} />
      </svg>
      <div className="dist-tabela">
        {cam.map((c, i) => <div key={i} className="dist-cel"><span>{LETRAS[i]}</span><b>{c}</b></div>)}
      </div>
      <div className="dist-txt">Subníveis: <span className="mono">{textoSubniveis(z)}</span></div>
      <div className="dist-txt">Electrões de valência: <b>{cam[cam.length - 1]}</b> <span className="pt" style={{ background: '#f59e0b' }} /> · {cam.length}.º período{el.grupo ? ` · grupo ${el.grupo}` : ''}</div>
    </div>
  );
}
