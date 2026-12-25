import React, { useState, useRef } from 'react';
import { AtomoBohr, Defs } from './Bohr.jsx';
import { marcarUmaVez } from '../store.js';

// Lição 1.1: átomo de carbono com legendas e vista ampliada do núcleo.
export default function AtomoLegendado() {
  const [nucleo, setNucleo] = useState(false); const usado = useRef(false);
  const parts = [];
  // 6 protões e 6 neutrões arrumados num pequeno aglomerado
  const pos = [[0,0],[11,2],[-10,4],[4,-11],[-6,-10],[9,-8],[-12,-5],[2,12],[-4,11],[12,9],[-11,13],[7,-1]];
  pos.forEach(([x, y], i) => parts.push({ x, y, tipo: i % 2 ? 'n' : 'p' }));
  return (
    <div className="widget">
      <svg viewBox="-150 -110 300 220" className="svg-atom" role="img" aria-label="Átomo de carbono pelo modelo de Bohr">
        <Defs />
        {!nucleo ? (
          <g>
            <AtomoBohr camadas={[2, 4]} p={6} n={6} simbolo="C" />
            <line x1="18" y1="-16" x2="92" y2="-78" className="leader" /><text x="94" y="-82" className="lbl">Núcleo</text>
            <line x1="56" y1="0" x2="100" y2="40" className="leader" /><text x="70" y="56" className="lbl">Camada L</text>
            <line x1="-34" y1="0" x2="-96" y2="56" className="leader" /><text x="-146" y="72" className="lbl">Camada K</text>
            <text x="-146" y="-88" className="lbl muted">Carbono: 6 protões, 6 neutrões, 6 electrões</text>
          </g>
        ) : (
          <g transform="scale(3.2)">
            {parts.map((q, i) => <circle key={i} cx={q.x} cy={q.y} r="6" fill={q.tipo === 'p' ? '#ef4444' : '#94a3b8'} stroke="#334155" strokeWidth="0.5" />)}
          </g>
        )}
      </svg>
      {nucleo && <div className="legenda-linha"><span className="pt" style={{ background: '#ef4444' }} /> protão (+1) <span className="pt" style={{ background: '#94a3b8' }} /> neutrão (0)</div>}
      <div className="widget-bar">
        <button className="btn" onClick={() => { setNucleo(!nucleo); marcarUmaVez(usado, 'atomo-legendado'); }}>{nucleo ? 'Ver o átomo inteiro' : 'Ampliar o núcleo'}</button>
      </div>
    </div>
  );
}
