import React, { useState } from 'react';
import { accoes, useStore } from '../store.js';
import { ir } from '../router.js';
import { Logo } from '../components/Icones.jsx';

const EXP = ['Menos de 2 anos', '2 a 5 anos', '6 a 10 anos', '11 a 20 anos', 'Mais de 20 anos'];

export default function Perfil({ boasVindas }) {
  const actual = useStore((s) => s.perfil) || {};
  const [f, setF] = useState({ nome: '', escola: '', tipoEscola: '', distrito: '', classes: [], experiencia: '', ...actual });
  const [erro, setErro] = useState('');
  const muda = (k) => (e) => setF({ ...f, [k]: e.target.value });
  const classe = (c) => setF({ ...f, classes: f.classes.includes(c) ? f.classes.filter((x) => x !== c) : [...f.classes, c].sort() });
  const guardar = (e) => {
    e.preventDefault();
    if (!f.escola.trim()) return setErro('Indique a escola onde lecciona.');
    if (!f.classes.length) return setErro('Assinale pelo menos uma classe.');
    accoes.guardarPerfil({ ...f, nome: f.nome.trim(), escola: f.escola.trim(), distrito: f.distrito.trim() }); ir('/');
  };
  return (
    <form className="perfil" onSubmit={guardar}>
      {boasVindas && (
        <div className="boas-vindas">
          <div className="logo-g"><Logo /></div>
          <h1>QuimiMoz</h1>
          <p>Modelos 3D, simulações e quizzes para ensinar Estrutura Atómica, Tabela Periódica e Ligação Química na 11.ª classe. Funciona sem internet.</p>
          <h2>Criar o perfil de professor</h2>
        </div>
      )}
      {!boasVindas && <h2>Perfil do professor</h2>}
      <label>Como prefere ser tratado <span className="muted">(opcional)</span>
        <input value={f.nome} onChange={muda('nome')} placeholder="Ex.: Prof. Silva" autoComplete="off" /></label>
      <label>Escola onde lecciona
        <input value={f.escola} onChange={muda('escola')} placeholder="Ex.: Escola Secundária de São Dâmaso" /></label>
      <label>Tipo de escola
        <select value={f.tipoEscola} onChange={muda('tipoEscola')}>
          <option value="">Escolha…</option><option>Pública</option><option>Comunitária</option><option>Privada</option>
        </select></label>
      <label>Distrito ou cidade
        <input value={f.distrito} onChange={muda('distrito')} placeholder="Ex.: Matola" /></label>
      <fieldset><legend>Classes em que lecciona Química</legend>
        <div className="chips">{['10.ª', '11.ª', '12.ª'].map((c) => <button type="button" key={c} className={'chip' + (f.classes.includes(c) ? ' on' : '')} aria-pressed={f.classes.includes(c)} onClick={() => classe(c)}>{c}</button>)}</div>
      </fieldset>
      <label>Anos de experiência
        <select value={f.experiencia} onChange={muda('experiencia')}><option value="">Escolha…</option>{EXP.map((x) => <option key={x}>{x}</option>)}</select></label>
      {erro && <div className="erro" role="alert">{erro}</div>}
      <p className="dica">Os dados ficam guardados neste aparelho. O nome nunca é enviado para o servidor.</p>
      <button className="btn full" type="submit">{boasVindas ? 'Começar' : 'Guardar'}</button>
    </form>
  );
}
