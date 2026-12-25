import React, { useState } from 'react';
import { QUIZZES, UNITS } from '../data/content.js';
import { accoes } from '../store.js';

export default function Quiz({ unidade, onSair }) {
  const qs = QUIZZES[unidade]; const u = UNITS.find((x) => x.id === unidade);
  const [i, setI] = useState(0); const [esc, setEsc] = useState(null); const [certas, setCertas] = useState(0); const [fim, setFim] = useState(false);
  const q = qs[i];
  const escolher = (k) => { if (esc != null) return; setEsc(k); if (k === q.c) setCertas((c) => c + 1); };
  const seguinte = () => {
    if (i + 1 < qs.length) { setI(i + 1); setEsc(null); return; }
    setFim(true); accoes.terminarQuiz(unidade, certas, qs.length);
  };
  if (fim) {
    const pct = Math.round((certas / qs.length) * 100);
    return (
      <div className="card quiz-fim">
        <div className="score-ring" style={{ '--p': pct }}><span>{certas}/{qs.length}</span></div>
        <h3>{pct >= 75 ? 'Muito bem!' : pct >= 50 ? 'Bom trabalho.' : 'Vale a pena rever a unidade.'}</h3>
        <p className="muted">Quiz de {u.titulo}: {pct}% de respostas certas.</p>
        <div className="widget-bar">
          <button className="btn" onClick={() => { setI(0); setEsc(null); setCertas(0); setFim(false); }}>Repetir</button>
          <button className="btn sec" onClick={onSair}>Voltar</button>
        </div>
      </div>
    );
  }
  return (
    <div className="card quiz">
      <div className="quiz-prog"><div style={{ width: `${(i / qs.length) * 100}%`, background: u.cor }} /></div>
      <div className="muted small">Pergunta {i + 1} de {qs.length}</div>
      <h3 className="quiz-p">{q.p}</h3>
      <div className="quiz-ops">
        {q.o.map((o, k) => {
          const estado = esc == null ? '' : k === q.c ? ' certa' : k === esc ? ' errada' : ' apagada';
          return <button key={k} className={'quiz-op' + estado} onClick={() => escolher(k)} disabled={esc != null}><span className="op-l">{'ABCD'[k]}</span>{o}</button>;
        })}
      </div>
      {esc != null && (
        <div className={'quiz-fb ' + (esc === q.c ? 'ok' : 'no')} aria-live="polite">
          <b>{esc === q.c ? 'Certo.' : 'Ainda não.'}</b> {q.e}
        </div>
      )}
      {esc != null && <div className="widget-bar"><button className="btn" onClick={seguinte}>{i + 1 < qs.length ? 'Seguinte' : 'Ver resultado'}</button></div>}
    </div>
  );
}
