import React, { useState, useRef } from 'react';
import { bySymbol, camadas } from '../data/elements.js';
import { marcarUmaVez } from '../store.js';

// Estruturas de Lewis dos elementos representativos dos 2.º e 3.º períodos.
const LISTA = ['H', 'Li', 'Be', 'B', 'C', 'N', 'O', 'F', 'Ne', 'Na', 'Mg', 'Al', 'Si', 'P', 'S', 'Cl', 'Ar'];
// Ordem de colocação dos pontos: um em cada lado e só depois em pares.
const LADOS = [[0, -1], [1, 0], [0, 1], [-1, 0]];

function tendencia(simb, v) {
  if (simb === 'H') return 'Partilha 1 electrão (fica com 2, como o hélio).';
  if (['He', 'Ne', 'Ar'].includes(simb)) return 'Já tem a camada completa: é um gás nobre e quase não reage.';
  const e = (n) => `${n} ${n === 1 ? 'electrão' : 'electrões'}`;
  if (v <= 3) return `Tende a perder ${e(v)} e formar um catião com carga ${v > 1 ? v : ''}+.`;
  if (v === 4) return 'Tende a partilhar 4 electrões (forma 4 ligações covalentes).';
  return `Tende a ganhar ${e(8 - v)} (anião ${8 - v > 1 ? 8 - v : ''}−) ou a partilhar ${8 - v === 1 ? '1 par' : `${8 - v} pares`} de electrões.`;
}

export default function Lewis() {
  const [s, setS] = useState('O'); const usado = useRef(false);
  const el = bySymbol[s]; const cam = camadas(el.z); const v = cam[cam.length - 1];
  const pontos = []; for (let i = 0; i < v; i++) { const lado = i % 4; const seg = Math.floor(i / 4); pontos.push([lado, seg]); }
  const porLado = [0, 0, 0, 0]; pontos.forEach(([l]) => porLado[l]++);
  const dots = [];
  porLado.forEach((n, l) => { const [dx, dy] = LADOS[l]; for (let k = 0; k < n; k++) { const off = n === 2 ? (k ? 9 : -9) : 0;
    dots.push([dx * 42 + (dy ? off : 0), dy * 42 + (dx ? off : 0)]); } });
  return (
    <div className="widget">
      <div className="chips wrap">{LISTA.map((x) => <button key={x} className={'chip' + (x === s ? ' on' : '')} onClick={() => { setS(x); marcarUmaVez(usado, 'lewis'); }}>{x}</button>)}</div>
      <div className="lewis-row">
        <svg viewBox="-80 -80 160 160" className="svg-lewis" role="img" aria-label={`Estrutura de Lewis do ${el.nome}: ${v} electrões de valência`}>
          <text x="0" y="16" textAnchor="middle" className="lewis-sym">{s}</text>
          {dots.map(([x, y], i) => <circle key={i} cx={x} cy={y} r="6" fill="#2563eb" />)}
        </svg>
        <div>
          <div className="iso-nome">{el.nome}</div>
          <div className="dist-txt">Camadas: <span className="mono">{cam.join(', ')}</span></div>
          <div className="dist-txt">Electrões de valência: <b>{v}</b></div>
          <p className="dica">{tendencia(s, v)}</p>
        </div>
      </div>
    </div>
  );
}
