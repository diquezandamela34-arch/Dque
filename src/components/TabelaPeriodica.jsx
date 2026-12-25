import React, { useState, useRef } from 'react';
import { ELEMENTS, CATEGORIES, camadas, textoSubniveis, byZ } from '../data/elements.js';
import { marcarUmaVez } from '../store.js';

function corEN(en) {
  if (en == null) return '#e5e7eb';
  const t = Math.min(1, Math.max(0, (en - 0.7) / (4.0 - 0.7)));
  const h = 220 - t * 220; return `hsl(${h}, 70%, ${78 - t * 18}%)`;
}

export function FichaElemento({ z, onClose }) {
  const e = byZ(z); const cat = CATEGORIES[e.categoria]; const cam = camadas(z);
  return (
    <div className="sheet-bg" onClick={onClose}>
      <div className="sheet" role="dialog" aria-label={`Ficha do ${e.nome}`} onClick={(ev) => ev.stopPropagation()}>
        <div className="ficha-top" style={{ background: cat.cor }}>
          <div className="ficha-z">{e.z}</div><div className="ficha-sym">{e.simbolo}</div><div className="ficha-nome">{e.nome}</div>
        </div>
        <dl className="ficha-dl">
          <dt>Família</dt><dd>{cat.nome}</dd>
          <dt>Massa atómica</dt><dd>{e.massa}</dd>
          <dt>Período</dt><dd>{e.periodo}</dd>
          <dt>Grupo</dt><dd>{e.grupo ?? (e.categoria === 'lantanideo' ? 'Lantanídeos (bloco f)' : 'Actinídeos (bloco f)')}</dd>
          <dt>Camadas</dt><dd className="mono">{cam.map((c, i) => `${'KLMNOPQ'[i]} ${c}`).join(' · ')}</dd>
          <dt>Subníveis</dt><dd className="mono small">{textoSubniveis(z)}</dd>
          {e.en != null && (<><dt>Electronegatividade</dt><dd>{String(e.en).replace('.', ',')}</dd></>)}
          {e.sintetico && (<><dt>Nota</dt><dd>Elemento radioactivo; a massa indicada é a do isótopo mais estável.</dd></>)}
        </dl>
        <button className="btn full" onClick={onClose}>Fechar</button>
      </div>
    </div>
  );
}

export default function TabelaPeriodica({ modo: modoInicial = 'familias' }) {
  const [sel, setSel] = useState(null); const [modo, setModo] = useState(modoInicial); const [filtro, setFiltro] = useState(null);
  const usado = useRef(false);
  const abrir = (z) => { setSel(z); marcarUmaVez(usado, 'tabela', modo); };
  return (
    <div className="widget">
      <div className="seg" role="tablist">
        <button role="tab" aria-selected={modo === 'familias'} className={modo === 'familias' ? 'on' : ''} onClick={() => setModo('familias')}>Famílias</button>
        <button role="tab" aria-selected={modo === 'en'} className={modo === 'en' ? 'on' : ''} onClick={() => setModo('en')}>Electronegatividade</button>
      </div>
      <div className="tp-scroll">
        <div className="tp-grid" role="grid" aria-label="Tabela Periódica">
          {Array.from({ length: 18 }, (_, i) => <div key={'g' + i} className="tp-gh" style={{ gridColumn: i + 1, gridRow: 1 }}>{i + 1}</div>)}
          {ELEMENTS.map((e) => {
            const fora = filtro && e.categoria !== filtro;
            const bg = modo === 'en' ? corEN(e.en) : CATEGORIES[e.categoria].cor;
            return (
              <button key={e.z} className={'tp-cel' + (fora ? ' dim' : '')} style={{ gridColumn: e.col, gridRow: e.row + 1 + (e.row >= 8 ? 1 : 0), background: bg }}
                onClick={() => abrir(e.z)} aria-label={`${e.nome}, número atómico ${e.z}`}>
                <span className="tp-z">{e.z}</span><span className="tp-s">{e.simbolo}</span>
                {modo === 'en' && e.en != null && <span className="tp-en">{String(e.en).replace('.', ',')}</span>}
              </button>
            );
          })}
          <div className="tp-f" style={{ gridColumn: 3, gridRow: 7 }}>57–71</div>
          <div className="tp-f" style={{ gridColumn: 3, gridRow: 8 }}>89–103</div>
          {Array.from({ length: 7 }, (_, i) => <div key={'p' + i} className="tp-ph" style={{ gridColumn: 19, gridRow: i + 2 }}>{i + 1}</div>)}
        </div>
      </div>
      {modo === 'familias' ? (
        <div className="legenda">
          {Object.entries(CATEGORIES).map(([k, c]) => (
            <button key={k} className={'leg' + (filtro === k ? ' on' : '')} onClick={() => setFiltro(filtro === k ? null : k)}>
              <span className="pt" style={{ background: c.cor }} />{c.nome}
            </button>
          ))}
        </div>
      ) : (
        <div className="en-escala"><span>0,7</span><div className="en-barra" /><span>4,0</span>
          <p className="dica">Escala de Pauling. Repare como a cor aquece da esquerda para a direita e de baixo para cima, até ao flúor (3,98). Os gases nobres, sem valor, ficam a cinzento.</p></div>
      )}
      <p className="dica">Toque num elemento para ver a ficha. Os números à direita são os períodos.</p>
      {sel && <FichaElemento z={sel} onClose={() => setSel(null)} />}
    </div>
  );
}
