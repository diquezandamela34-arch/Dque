import React, { useEffect, useRef, useState } from 'react';
import { AtomoBohr, Defs, Electrao, Nucleo, shellRadius } from './Bohr.jsx';
import { marcarUmaVez } from '../store.js';

// Simulação da transferência de electrões: NaCl (1 electrão) e MgO (2 electrões).
const PARES = {
  NaCl: { nome: 'Cloreto de sódio', formula: 'NaCl', d: { s: 'Na', p: 11, cam: [2, 8, 1], ion: 'Na⁺' }, a: { s: 'Cl', p: 17, cam: [2, 8, 7], ion: 'Cl⁻' }, k: 1 },
  MgO: { nome: 'Óxido de magnésio', formula: 'MgO', d: { s: 'Mg', p: 12, cam: [2, 8, 2], ion: 'Mg²⁺' }, a: { s: 'O', p: 8, cam: [2, 6], ion: 'O²⁻' }, k: 2 },
};
const R0 = 26, DR = 20;
const slot = (cx, cy, r, ang) => [cx + r * Math.cos(ang), cy + r * Math.sin(ang)];
const deg = (d) => (d * Math.PI) / 180;

// Posições de 8 lugares numa camada exterior; o desvio de 22,5° serve para pares de electrões.
function lugares(k) { const off = k === 2 ? 22.5 : 0; return Array.from({ length: 8 }, (_, i) => off + 45 * i); }

export default function SimIonica() {
  const [par, setPar] = useState('NaCl'); const [fase, setFase] = useState(0); const [t, setT] = useState(0); const usado = useRef(false); const raf = useRef();
  const P = PARES[par]; const k = P.k;
  useEffect(() => { setFase(0); setT(0); }, [par]);
  useEffect(() => () => cancelAnimationFrame(raf.current), []);
  const transferir = () => {
    marcarUmaVez(usado, 'sim-ionica', par); setFase(1); const t0 = performance.now();
    const passo = (now) => { const v = Math.min(1, (now - t0) / 1600); setT(v); if (v < 1) raf.current = requestAnimationFrame(passo); else setFase(2); };
    raf.current = requestAnimationFrame(passo);
  };
  const W = 480, H = 270; const cxD = 115, cxA = 365, cy = 125;
  const nD = P.d.cam.length, nA = P.a.cam.length;
  const rD = shellRadius(nD - 1, R0, DR), rA = shellRadius(nA - 1, R0, DR);
  // electrões de valência do dador: os k transferidos ficam virados para a direita
  const angD = lugares(k); const dadorFix = P.d.cam[nD - 1] - k; // = 0 nestes pares
  const angA = lugares(k); const vagas = angA.map((a, i) => i).filter((i) => Math.abs(((angA[i] % 360) - 180)) <= 22.5 + 0.1).slice(0, k);
  const origem = (j) => slot(cxD, cy, rD, deg(k === 2 ? (j ? 22.5 : -22.5) : 0));
  const destino = (j) => slot(cxA, cy, rA, deg(angA[vagas[k === 2 ? 1 - j : j]]));
  const ease = (x) => (x < 0.5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2);
  const tt = ease(t);
  const pos = (j) => { const [x0, y0] = origem(j), [x1, y1] = destino(j); const mx = (x0 + x1) / 2, my = cy - 70 + j * 20; const u = 1 - tt;
    return [u * u * x0 + 2 * u * tt * mx + tt * tt * x1, u * u * y0 + 2 * u * tt * my + tt * tt * y1]; };
  const feito = fase === 2;
  return (
    <div className="widget">
      <div className="chips">{Object.keys(PARES).map((p) => <button key={p} className={'chip' + (p === par ? ' on' : '')} onClick={() => setPar(p)}>{PARES[p].formula}</button>)}</div>
      <svg viewBox={`0 0 ${W} ${H}`} className="svg-sim" role="img" aria-label={`Transferência de electrões na formação de ${P.nome}`}>
        <Defs />
        {/* dador */}
        <g opacity={1}>
          <AtomoBohr cx={cxD} cy={cy} camadas={P.d.cam.slice(0, nD - 1)} simbolo={P.d.s} girar={false} r0={R0} dr={DR} />
          <circle cx={cxD} cy={cy} r={rD} fill="none" stroke="#94a3b8" strokeDasharray="3 4" opacity={feito ? 0.15 : 1} />
          {Array.from({ length: dadorFix }, (_, j) => <Electrao key={j} x={slot(cxD, cy, rD, deg(angD[j + k]))[0]} y={slot(cxD, cy, rD, deg(angD[j + k]))[1]} />)}
        </g>
        {/* aceitador */}
        <g>
          <AtomoBohr cx={cxA} cy={cy} camadas={P.a.cam.slice(0, nA - 1)} simbolo={P.a.s} girar={false} r0={R0} dr={DR} />
          <circle cx={cxA} cy={cy} r={rA} fill="none" stroke="#94a3b8" strokeDasharray="3 4" />
          {angA.map((a, i) => (vagas.includes(i) ? (fase === 0 ? <circle key={i} cx={slot(cxA, cy, rA, deg(a))[0]} cy={slot(cxA, cy, rA, deg(a))[1]} r="5.5" fill="none" stroke="#f59e0b" strokeDasharray="2 2" /> : null)
            : <Electrao key={i} x={slot(cxA, cy, rA, deg(a))[0]} y={slot(cxA, cy, rA, deg(a))[1]} />))}
        </g>
        {/* electrões transferidos */}
        {Array.from({ length: k }, (_, j) => { const [x, y] = pos(j); return <Electrao key={'t' + j} x={x} y={y} destaque />; })}
        {fase === 1 && <path d={`M ${origem(0)[0]} ${origem(0)[1]} Q ${(origem(0)[0] + destino(0)[0]) / 2} ${cy - 70} ${destino(0)[0]} ${destino(0)[1]}`} className="trajecto" />}
        {/* rótulos */}
        <text x={cxD} y={cy + rD + 26} textAnchor="middle" className="sim-lbl">{feito ? P.d.ion : P.d.s} ({(feito ? P.d.cam.slice(0, nD - 1) : P.d.cam).join(', ')})</text>
        <text x={cxA} y={cy + rA + 26} textAnchor="middle" className="sim-lbl">{feito ? P.a.ion : P.a.s} ({(feito ? [...P.a.cam.slice(0, nA - 1), 8] : P.a.cam).join(', ')})</text>
        {feito && (<g className="fade-in">
          <text x={cxD + 52} y={cy - shellRadius(nD - 2, R0, DR) - 8} className="carga pos">{k === 2 ? '2+' : '+'}</text>
          <text x={cxA + rA - 6} y={cy - rA + 2} className="carga neg">{k === 2 ? '2−' : '−'}</text>
          <line x1={cxD + shellRadius(nD - 2, R0, DR) + 14} y1={cy} x2={cxA - rA - 14} y2={cy} className="atracao" markerStart="url(#seta)" markerEnd="url(#seta)" />
          <defs><marker id="seta" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#b45309" /></marker></defs>
          <text x={(cxD + cxA) / 2} y={cy - 8} textAnchor="middle" className="sim-lbl small">atracção electrostática</text>
        </g>)}
      </svg>
      <div className="sim-msg" aria-live="polite">
        {fase === 0 && <>O {P.d.s} tem {k === 1 ? '1 electrão' : '2 electrões'} de valência (a laranja) e o {P.a.s} precisa de {k === 1 ? '1 electrão' : '2 electrões'} para completar o octeto (lugares tracejados).</>}
        {fase === 1 && <>A transferir {k === 1 ? 'o electrão' : 'os electrões'}…</>}
        {fase === 2 && <>O {P.d.s} ficou {P.d.ion} e o {P.a.s} ficou {P.a.ion}; ambos com o octeto completo. Os iões de cargas opostas atraem-se e formam o composto <b>{P.formula}</b>.</>}
      </div>
      <div className="widget-bar">
        {fase === 0 && <button className="btn" onClick={transferir}>Transferir {k === 1 ? 'electrão' : 'electrões'}</button>}
        {fase === 2 && <button className="btn sec" onClick={() => { setFase(0); setT(0); }}>Repetir</button>}
      </div>
      {feito && <Rede par={par} />}
    </div>
  );
}

function Rede({ par }) {
  const P = PARES[par]; const n = 5;
  return (
    <div className="rede">
      <div className="rede-tit">Na rede cristalina, cada catião fica rodeado de aniões e vice-versa:</div>
      <svg viewBox="0 0 220 220" className="svg-rede">
        {Array.from({ length: n * n }, (_, i) => { const x = i % n, y = Math.floor(i / n); const cat = (x + y) % 2 === 0;
          return <g key={i}><circle cx={22 + x * 44} cy={22 + y * 44} r={cat ? 11 : 19} fill={cat ? '#a78bfa' : '#4ade80'} stroke="#334155" strokeWidth="0.6" />
            <text x={22 + x * 44} y={26 + y * 44} textAnchor="middle" className="rede-t">{cat ? P.d.ion : P.a.ion}</text></g>; })}
      </svg>
    </div>
  );
}
