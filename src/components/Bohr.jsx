import React from 'react';

// Desenho de um átomo pelo modelo de Bohr (SVG). As camadas podem rodar devagar.
export function shellRadius(i, r0 = 34, dr = 22) { return r0 + i * dr; }

export function slotPos(cx, cy, r, k, n, offsetDeg = -90) {
  const a = (offsetDeg + (360 / n) * k) * Math.PI / 180; return [cx + r * Math.cos(a), cy + r * Math.sin(a)];
}

export function Nucleo({ cx, cy, p, n, r = 22, simbolo }) {
  return (
    <g>
      <circle cx={cx} cy={cy} r={r} fill="url(#gradNucleo)" stroke="#9a3412" strokeWidth="1" />
      {simbolo && <text x={cx} y={cy - 2} textAnchor="middle" className="nuc-sym">{simbolo}</text>}
      {p != null && <text x={cx} y={cy + 11} textAnchor="middle" className="nuc-txt">{p}p⁺ {n != null ? `${n}n⁰` : ''}</text>}
    </g>
  );
}

export function Defs() {
  return (
    <defs>
      <radialGradient id="gradNucleo" cx="35%" cy="35%"><stop offset="0%" stopColor="#fed7aa" /><stop offset="100%" stopColor="#f97316" /></radialGradient>
      <radialGradient id="gradEl" cx="35%" cy="35%"><stop offset="0%" stopColor="#bfdbfe" /><stop offset="100%" stopColor="#2563eb" /></radialGradient>
    </defs>
  );
}

export function Electrao({ x, y, r = 5.5, destaque }) {
  return <circle cx={x} cy={y} r={r} fill={destaque ? '#f59e0b' : 'url(#gradEl)'} stroke={destaque ? '#92400e' : '#1e3a8a'} strokeWidth="0.8" />;
}

export function AtomoBohr({ cx = 0, cy = 0, camadas, p, n, simbolo, girar = true, destaqueValencia = false, r0, dr, letras = false }) {
  return (
    <g>
      {camadas.map((cnt, i) => {
        const r = shellRadius(i, r0, dr); const ultima = i === camadas.length - 1;
        const dur = 18 + i * 8;
        return (
          <g key={i}>
            <circle cx={cx} cy={cy} r={r} fill="none" stroke="#94a3b8" strokeDasharray="3 4" />
            {letras && <text x={cx + r * 0.7071 + 4} y={cy - r * 0.7071 - 4} className="shell-lbl">{'KLMNOPQ'[i]}</text>}
            <g style={girar ? { transformOrigin: `${cx}px ${cy}px`, animation: `girar ${dur}s linear infinite` } : undefined}>
              {Array.from({ length: cnt }, (_, k) => { const [x, y] = slotPos(cx, cy, r, k, cnt); return <Electrao key={k} x={x} y={y} destaque={destaqueValencia && ultima} />; })}
            </g>
          </g>
        );
      })}
      <Nucleo cx={cx} cy={cy} p={p} n={n} simbolo={simbolo} />
    </g>
  );
}
