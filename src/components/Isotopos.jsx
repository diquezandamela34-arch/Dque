import React, { useState, useRef } from 'react';
import { byZ, camadas } from '../data/elements.js';
import { AtomoBohr, Defs } from './Bohr.jsx';
import { marcarUmaVez } from '../store.js';

// Isótopos estáveis (número de massa) dos primeiros 20 elementos, para indicar se a combinação existe na natureza.
const ESTAVEIS = { 1:[1,2],2:[3,4],3:[6,7],4:[9],5:[10,11],6:[12,13],7:[14,15],8:[16,17,18],9:[19],10:[20,21,22],11:[23],12:[24,25,26],
  13:[27],14:[28,29,30],15:[31],16:[32,33,34,36],17:[35,37],18:[36,38,40],19:[39,41],20:[40,42,43,44,46,48] };
const RADIO = { '1-3': 'trítio, radioactivo', '6-14': 'carbono-14, radioactivo, usado na datação' };

function Contador({ rotulo, valor, min, max, onChange, cor }) {
  return (
    <div className="contador">
      <span className="cont-rot"><span className="pt" style={{ background: cor }} />{rotulo}</span>
      <button className="btn-r" aria-label={`menos ${rotulo}`} onClick={() => onChange(Math.max(min, valor - 1))}>−</button>
      <span className="cont-val">{valor}</span>
      <button className="btn-r" aria-label={`mais ${rotulo}`} onClick={() => onChange(Math.min(max, valor + 1))}>+</button>
    </div>
  );
}

export default function Isotopos() {
  const [p, setP] = useState(6); const [n, setN] = useState(6); const [e, setE] = useState(6); const usado = useRef(false);
  const mexe = (f) => (v) => { f(v); marcarUmaVez(usado, 'isotopos'); };
  const el = byZ(p); const A = p + n; const carga = p - e;
  const est = ESTAVEIS[p]?.includes(A); const radio = RADIO[`${p}-${A}`];
  const cam = camadas(Math.max(e, 0)).filter((x) => x > 0);
  const cargaTxt = carga === 0 ? '' : `${Math.abs(carga) > 1 ? Math.abs(carga) : ''}${carga > 0 ? '+' : '−'}`;
  return (
    <div className="widget">
      <div className="iso-grid">
        <svg viewBox="-110 -110 220 220" className="svg-atom sm"><Defs /><AtomoBohr camadas={cam} p={p} n={n} simbolo={el.simbolo} r0={30} dr={20} /></svg>
        <div className="iso-info">
          <div className="notacao" aria-label={`${el.nome}, número de massa ${A}, número atómico ${p}`}>
            <span className="not-sup">{A}</span><span className="not-sub">{p}</span><span className="not-sym">{el.simbolo}</span><span className="not-carga">{cargaTxt}</span>
          </div>
          <div className="iso-nome">{el.nome}-{A}</div>
          <div className="iso-tags">
            <span className={'tag ' + (carga === 0 ? 'ok' : 'warn')}>{carga === 0 ? 'Átomo neutro' : carga > 0 ? `Catião (perdeu ${carga} e⁻)` : `Anião (ganhou ${-carga} e⁻)`}</span>
            <span className={'tag ' + (est ? 'ok' : radio ? 'warn' : 'bad')}>{est ? 'Isótopo estável' : radio ? `Existe: ${radio}` : 'Instável ou inexistente'}</span>
          </div>
          <div className="formula">A = Z + N = {p} + {n} = <b>{A}</b></div>
        </div>
      </div>
      <div className="contadores">
        <Contador rotulo="Protões (Z)" valor={p} min={1} max={20} cor="#ef4444" onChange={mexe((v) => { setP(v); setE(v); })} />
        <Contador rotulo="Neutrões (N)" valor={n} min={0} max={30} cor="#94a3b8" onChange={mexe(setN)} />
        <Contador rotulo="Electrões" valor={e} min={0} max={p + 3} cor="#2563eb" onChange={mexe(setE)} />
      </div>
      <p className="dica">Mude o número de protões e o elemento muda. Mude só os neutrões e obtém outro isótopo do mesmo elemento.</p>
    </div>
  );
}
