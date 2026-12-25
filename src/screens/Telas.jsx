import React, { Suspense, lazy, useEffect } from 'react';
import { UNITS, QUIZZES, TOTAL_LICOES, lessonById } from '../data/content.js';
import { useStore, accoes } from '../store.js';
import { ir } from '../router.js';
import { IcoCheck } from '../components/Icones.jsx';
import AtomoLegendado from '../components/AtomoLegendado.jsx';
import Isotopos from '../components/Isotopos.jsx';
import BohrBuilder from '../components/BohrBuilder.jsx';
import TabelaPeriodica from '../components/TabelaPeriodica.jsx';
import Lewis from '../components/Lewis.jsx';
import SimIonica from '../components/SimIonica.jsx';
import SimMetalica from '../components/SimMetalica.jsx';
import Quiz from '../components/Quiz.jsx';

const Molecula3D = lazy(() => import('../components/Molecula3D.jsx'));

export function Rich({ t }) {
  return t.split('**').map((p, i) => (i % 2 ? <strong key={i}>{p}</strong> : <React.Fragment key={i}>{p}</React.Fragment>));
}

const WIDGETS = {
  'atomo-legendado': () => <AtomoLegendado />, 'construtor-isotopos': () => <Isotopos />, bohr: () => <BohrBuilder />,
  tabela: () => <TabelaPeriodica />, 'tabela-en': () => <TabelaPeriodica modo="en" />, lewis: () => <Lewis />,
  'sim-ionica': () => <SimIonica />, 'sim-metalica': () => <SimMetalica />,
  'molecula-3d': () => <Suspense fallback={<div className="widget carregar">A preparar o modelo 3D…</div>}><Molecula3D inicial="H2O" /></Suspense>,
};

const feitasDaUnidade = (u, licoes) => u.licoes.filter((l) => licoes[`${u.id}/${l.id}`]).length;

export function Inicio() {
  const { perfil, licoes, quizzes } = useStore();
  const total = Object.keys(licoes).length;
  const saud = perfil?.nome ? `Olá, ${perfil.nome}` : 'Olá';
  return (
    <div>
      <section className="hero">
        <h1>{saud}</h1>
        <p>{total === 0 ? 'Escolha uma unidade para começar. Cada lição tem um modelo ou uma simulação para usar na aula.' : `Já abriu ${total} de ${TOTAL_LICOES} lições.`}</p>
      </section>
      <div className="units">
        {UNITS.map((u) => {
          const f = feitasDaUnidade(u, licoes); const q = quizzes[u.id];
          return (
            <button key={u.id} className="unit-card" style={{ '--c': u.cor }} onClick={() => ir(`/unidade/${u.id}`)}>
              <span className="unit-n">Unidade {u.numero}</span>
              <span className="unit-t">{u.titulo}</span>
              <span className="unit-r">{u.resumo}</span>
              <span className="unit-p"><span className="bar"><span style={{ width: `${(f / u.licoes.length) * 100}%` }} /></span>{f}/{u.licoes.length} lições{q ? ` · quiz ${q.melhor}/${q.total}` : ''}</span>
            </button>
          );
        })}
      </div>
      <div className="atalhos">
        <button className="atalho" onClick={() => ir('/licao/u3/covalente')}><b>Moléculas em 3D</b><span>Água, amoníaco, metano…</span></button>
        <button className="atalho" onClick={() => ir('/licao/u3/ionica')}><b>Simulação NaCl</b><span>Transferência de electrões</span></button>
        <button className="atalho" onClick={() => ir('/tabela')}><b>Tabela Periódica</b><span>118 elementos</span></button>
      </div>
    </div>
  );
}

export function Unidade({ id }) {
  const u = UNITS.find((x) => x.id === id); const { licoes, quizzes } = useStore();
  if (!u) return <NaoEncontrado />;
  const q = quizzes[u.id];
  return (
    <div>
      <div className="cab-unidade" style={{ '--c': u.cor }}><span className="unit-n">Unidade {u.numero}</span><h1>{u.titulo}</h1><p>{u.resumo}</p></div>
      <ol className="lista-licoes">
        {u.licoes.map((l, i) => {
          const feita = !!licoes[`${u.id}/${l.id}`];
          return (
            <li key={l.id}><button className="licao-item" onClick={() => ir(`/licao/${u.id}/${l.id}`)}>
              <span className={'num' + (feita ? ' feita' : '')} style={{ '--c': u.cor }}>{feita ? <IcoCheck /> : i + 1}</span>
              <span className="licao-t">{l.titulo}</span><span className="seta">›</span>
            </button></li>
          );
        })}
      </ol>
      <button className="btn full" style={{ background: u.cor }} onClick={() => ir(`/quiz/${u.id}`)}>
        {q ? `Repetir o quiz (melhor: ${q.melhor}/${q.total})` : `Fazer o quiz da unidade (${QUIZZES[u.id].length} perguntas)`}
      </button>
    </div>
  );
}

export function Licao({ unidade, id }) {
  const r = lessonById(unidade, id);
  useEffect(() => { if (r?.lesson) accoes.abrirLicao(unidade, id); }, [unidade, id]);
  if (!r?.lesson) return <NaoEncontrado />;
  const { unit: u, lesson: l } = r; const idx = u.licoes.indexOf(l);
  const ant = u.licoes[idx - 1], seg = u.licoes[idx + 1];
  return (
    <article className="licao" style={{ '--c': u.cor }}>
      <div className="migalha"><button className="link" onClick={() => ir(`/unidade/${u.id}`)}>Unidade {u.numero} · {u.titulo}</button></div>
      <h1>{l.titulo}</h1>
      <div className="licao-corpo">
        <div className="licao-texto">
          {l.texto.map((p, i) => <p key={i}><Rich t={p} /></p>)}
          {l.tabela && (
            <div className="tabela-wrap"><table><thead><tr>{l.tabela.cab.map((c) => <th key={c}>{c}</th>)}</tr></thead>
              <tbody>{l.tabela.linhas.map((ln, i) => <tr key={i}>{ln.map((c, j) => <td key={j}>{c}</td>)}</tr>)}</tbody></table></div>
          )}
          <div className="pontos"><b>A reter</b><ul>{l.pontos.map((p, i) => <li key={i}>{p}</li>)}</ul></div>
        </div>
        <div className="licao-widget">{WIDGETS[l.widget]?.()}</div>
      </div>
      <nav className="licao-nav">
        {ant ? <button className="btn sec" onClick={() => ir(`/licao/${u.id}/${ant.id}`)}>‹ {ant.titulo}</button> : <span />}
        {seg ? <button className="btn" onClick={() => ir(`/licao/${u.id}/${seg.id}`)}>{seg.titulo} ›</button>
          : <button className="btn" onClick={() => ir(`/quiz/${u.id}`)}>Fazer o quiz ›</button>}
      </nav>
    </article>
  );
}

export function TelaQuiz({ unidade }) {
  if (!QUIZZES[unidade]) return <NaoEncontrado />;
  const u = UNITS.find((x) => x.id === unidade);
  return (<div><div className="migalha"><button className="link" onClick={() => ir(`/unidade/${u.id}`)}>Unidade {u.numero} · {u.titulo}</button></div>
    <h1>Quiz: {u.titulo}</h1><Quiz key={unidade} unidade={unidade} onSair={() => ir(`/unidade/${u.id}`)} /></div>);
}

export function Quizzes() {
  const { quizzes } = useStore();
  return (
    <div><h1>Quizzes</h1><p className="muted">Oito perguntas por unidade, com explicação depois de cada resposta.</p>
      <div className="lista-cards">{UNITS.map((u) => { const q = quizzes[u.id];
        return <button key={u.id} className="row-card" style={{ '--c': u.cor }} onClick={() => ir(`/quiz/${u.id}`)}>
          <span className="rc-bar" /><span className="rc-t"><b>{u.titulo}</b><span className="muted small">{q ? `Melhor resultado: ${q.melhor}/${q.total} · ${q.tentativas} tentativa${q.tentativas > 1 ? 's' : ''}` : 'Ainda não feito'}</span></span><span className="seta">›</span></button>; })}
      </div></div>
  );
}

export function Tabela() {
  return <div><h1>Tabela Periódica</h1><TabelaPeriodica /></div>;
}

const NOMES_SIM = { 'atomo-legendado': 'Átomo e núcleo', isotopos: 'Construtor de isótopos', distribuicao: 'Distribuição electrónica', tabela: 'Tabela Periódica',
  lewis: 'Estruturas de Lewis', 'sim-ionica': 'Simulação da ligação iónica', 'molecula-3d': 'Moléculas em 3D', 'sim-metalica': 'Simulação da ligação metálica' };

export function Progresso() {
  const { licoes, quizzes, sims, perfil } = useStore();
  const nLic = Object.keys(licoes).length; const nQuiz = Object.keys(quizzes).length; const nSim = Object.keys(sims).length;
  return (
    <div>
      <h1>Progresso</h1>
      {perfil && <p className="muted">{perfil.escola}{perfil.distrito ? `, ${perfil.distrito}` : ''}</p>}
      <div className="kpis">
        <div className="kpi"><b>{nLic}/{TOTAL_LICOES}</b><span>lições abertas</span></div>
        <div className="kpi"><b>{nSim}/8</b><span>modelos e simulações usados</span></div>
        <div className="kpi"><b>{nQuiz}/3</b><span>quizzes feitos</span></div>
      </div>
      {UNITS.map((u) => { const q = quizzes[u.id]; const f = feitasDaUnidade(u, licoes);
        return (
          <section key={u.id} className="card prog-u" style={{ '--c': u.cor }}>
            <h3>{u.titulo}</h3>
            <div className="prog-linha"><span>Lições</span><span className="bar"><span style={{ width: `${(f / u.licoes.length) * 100}%` }} /></span><span>{f}/{u.licoes.length}</span></div>
            <div className="prog-linha"><span>Quiz</span><span className="bar"><span style={{ width: q ? `${(q.melhor / q.total) * 100}%` : 0 }} /></span><span>{q ? `${q.melhor}/${q.total}` : '—'}</span></div>
          </section>
        ); })}
      <section className="card"><h3>Modelos e simulações</h3>
        <ul className="sims">{Object.entries(NOMES_SIM).map(([k, n]) => <li key={k} className={sims[k] ? 'on' : ''}><span className="pt" />{n}{sims[k] ? <span className="muted small"> · usado {sims[k].vezes}×</span> : null}</li>)}</ul>
      </section>
    </div>
  );
}

export function NaoEncontrado() { return <div className="card"><h2>Página não encontrada</h2><button className="btn" onClick={() => ir('/')}>Ir para o início</button></div>; }
