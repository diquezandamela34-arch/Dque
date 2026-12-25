import React from 'react';
import { useRota, ir } from './router.js';
import { useStore } from './store.js';
import Perfil from './screens/Perfil.jsx';
import Definicoes from './screens/Definicoes.jsx';
import { Inicio, Unidade, Licao, TelaQuiz, Quizzes, Tabela, Progresso, NaoEncontrado } from './screens/Telas.jsx';
import { IcoInicio, IcoTabela, IcoQuiz, IcoProg, IcoDef, IcoVoltar, Logo } from './components/Icones.jsx';

const NAV = [['/', 'Início', IcoInicio], ['/tabela', 'Tabela', IcoTabela], ['/quizzes', 'Quizzes', IcoQuiz], ['/progresso', 'Progresso', IcoProg]];

export default function App() {
  const r = useRota(); const perfil = useStore((s) => s.perfil);
  if (!perfil && r[0] !== 'perfil') return <main className="onboard"><Perfil boasVindas /></main>;
  let tela;
  switch (r[0]) {
    case undefined: tela = <Inicio />; break;
    case 'unidade': tela = <Unidade id={r[1]} />; break;
    case 'licao': tela = <Licao unidade={r[1]} id={r[2]} />; break;
    case 'quiz': tela = <TelaQuiz unidade={r[1]} />; break;
    case 'quizzes': tela = <Quizzes />; break;
    case 'tabela': tela = <Tabela />; break;
    case 'progresso': tela = <Progresso />; break;
    case 'definicoes': tela = <Definicoes />; break;
    case 'perfil': tela = <Perfil boasVindas={!perfil} />; break;
    default: tela = <NaoEncontrado />;
  }
  const activo = '/' + (r[0] || '');
  const profundo = ['unidade', 'licao', 'quiz', 'perfil'].includes(r[0]);
  return (
    <div className="app">
      <header className="topo">
        {profundo ? <button className="icon-btn" aria-label="Voltar" onClick={() => window.history.length > 1 ? window.history.back() : ir('/')}><IcoVoltar /></button>
          : <span className="logo-p"><Logo /></span>}
        <span className="marca" onClick={() => ir('/')}>QuimiMoz</span>
        <nav className="nav-topo" aria-label="Secções">{NAV.map(([p, n]) => <button key={p} className={activo === p ? 'on' : ''} onClick={() => ir(p)}>{n}</button>)}</nav>
        <button className="icon-btn" aria-label="Definições" onClick={() => ir('/definicoes')}><IcoDef /></button>
      </header>
      <main className="conteudo">{tela}</main>
      <nav className="nav-baixo" aria-label="Secções">
        {NAV.map(([p, n, I]) => <button key={p} className={activo === p ? 'on' : ''} onClick={() => ir(p)} aria-current={activo === p ? 'page' : undefined}><I /><span>{n}</span></button>)}
      </nav>
    </div>
  );
}
