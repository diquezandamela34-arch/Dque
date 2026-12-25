// Estado guardado no próprio aparelho (localStorage). Funciona sem internet.
// A sincronização com o servidor (NAS) é opcional e só envia dados sem nome.
import { useSyncExternalStore } from 'react';

const KEY = 'quimimoz:v1';
const uuid = () => (crypto.randomUUID ? crypto.randomUUID()
  : 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (c) => { const r = Math.random() * 16 | 0; return (c === 'x' ? r : (r & 3 | 8)).toString(16); }));

const vazio = () => ({
  deviceId: uuid(), criadoEm: new Date().toISOString(),
  perfil: null, licoes: {}, sims: {}, quizzes: {}, eventos: [],
  sync: { activo: false, url: '', ultimo: null, enviados: 0, erro: null },
});

let state;
try { state = { ...vazio(), ...JSON.parse(localStorage.getItem(KEY) || '{}') }; } catch { state = vazio(); }
const subs = new Set();
const guardar = () => { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch { /* armazenamento cheio ou bloqueado */ } };
const emitir = () => subs.forEach((f) => f());
function set(fn) { state = { ...state, ...fn(state) }; guardar(); emitir(); }

export const useStore = (sel = (s) => s) => useSyncExternalStore((f) => { subs.add(f); return () => subs.delete(f); }, () => sel(state));
export const getState = () => state;

function evento(tipo, dados) {
  const e = { id: uuid(), tipo, ...dados, em: new Date().toISOString() };
  return [...state.eventos, e].slice(-2000);
}

export const accoes = {
  guardarPerfil(perfil) { set((s) => ({ perfil: { ...perfil, actualizadoEm: new Date().toISOString() }, eventos: evento('perfil', { escola: perfil.escola }) })); },
  abrirLicao(unidade, licao) {
    set((s) => {
      const k = `${unidade}/${licao}`; const v = s.licoes[k] || { vezes: 0 };
      return { licoes: { ...s.licoes, [k]: { vezes: v.vezes + 1, primeira: v.primeira || new Date().toISOString(), ultima: new Date().toISOString() } },
        eventos: evento('licao', { unidade, item: licao }) };
    });
  },
  usarSimulacao(nome, detalhe) {
    set((s) => {
      const v = s.sims[nome] || { vezes: 0 };
      return { sims: { ...s.sims, [nome]: { vezes: v.vezes + 1, ultima: new Date().toISOString() } }, eventos: evento('simulacao', { item: nome, detalhe }) };
    });
  },
  terminarQuiz(unidade, certas, total) {
    set((s) => {
      const v = s.quizzes[unidade] || { tentativas: 0, melhor: 0 };
      return { quizzes: { ...s.quizzes, [unidade]: { tentativas: v.tentativas + 1, melhor: Math.max(v.melhor, certas), ultima: certas, total, em: new Date().toISOString() } },
        eventos: evento('quiz', { unidade, pontos: certas, total }) };
    });
  },
  configurarSync(cfg) { set((s) => ({ sync: { ...s.sync, ...cfg } })); },
  apagarTudo() { const id = state.deviceId; state = { ...vazio(), deviceId: id }; guardar(); emitir(); },
};

// Marca uma simulação como usada apenas uma vez por abertura do ecrã.
export function marcarUmaVez(ref, nome, detalhe) { if (!ref.current) { ref.current = true; accoes.usarSimulacao(nome, detalhe); } }

// Envia ao servidor (NAS) os eventos ainda não enviados. O nome do professor nunca sai do aparelho.
export async function sincronizar() {
  const s = state; if (!s.sync.url) throw new Error('Indique primeiro o endereço do servidor.');
  const pendentes = s.eventos.slice(s.sync.enviados);
  const perfil = s.perfil ? { escola: s.perfil.escola, tipoEscola: s.perfil.tipoEscola, distrito: s.perfil.distrito, classes: s.perfil.classes, experiencia: s.perfil.experiencia } : null;
  const url = s.sync.url.replace(/\/+$/, '') + '/sync.php';
  const r = await fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ dispositivo: s.deviceId, versao: '0.1.0', perfil, eventos: pendentes }) });
  if (!r.ok) throw new Error(`O servidor respondeu com o erro ${r.status}.`);
  const j = await r.json(); if (!j.ok) throw new Error(j.erro || 'Resposta inválida do servidor.');
  set((st) => ({ sync: { ...st.sync, enviados: st.sync.enviados + pendentes.length, ultimo: new Date().toISOString(), erro: null } }));
  return pendentes.length;
}

export async function testarServidor(url) {
  const r = await fetch(url.replace(/\/+$/, '') + '/health.php', { cache: 'no-store' });
  const j = await r.json(); return j.ok === true;
}
