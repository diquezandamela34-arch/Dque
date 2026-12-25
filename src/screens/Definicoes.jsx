import React, { useState } from 'react';
import { useStore, accoes, sincronizar, testarServidor, getState } from '../store.js';
import { ir } from '../router.js';

export default function Definicoes() {
  const { sync, eventos, perfil, deviceId } = useStore();
  const [url, setUrl] = useState(sync.url || ''); const [msg, setMsg] = useState(null); const [ocupado, setOcupado] = useState(false); const [confirmar, setConfirmar] = useState(false);
  const pend = eventos.length - (sync.enviados || 0);
  const correr = async (f) => { setOcupado(true); setMsg(null); try { await f(); } catch (e) { setMsg({ tipo: 'erro', t: e.message === 'Failed to fetch' ? 'Não foi possível contactar o servidor. Confirme o endereço e se está na mesma rede.' : e.message }); } finally { setOcupado(false); } };
  const testar = () => correr(async () => { const ok = await testarServidor(url); accoes.configurarSync({ url }); setMsg(ok ? { tipo: 'ok', t: 'Servidor encontrado.' } : { tipo: 'erro', t: 'O servidor respondeu, mas não como esperado.' }); });
  const enviar = () => correr(async () => { accoes.configurarSync({ url, activo: true }); const n = await sincronizar(); setMsg({ tipo: 'ok', t: n ? `Enviados ${n} registos.` : 'Nada de novo para enviar.' }); });
  const exportar = () => {
    const blob = new Blob([JSON.stringify(getState(), null, 2)], { type: 'application/json' });
    const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'quimimoz-dados.json'; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 2000);
  };
  return (
    <div className="defs">
      <h1>Definições</h1>
      <section className="card">
        <h3>Perfil</h3>
        <p className="muted">{perfil ? `${perfil.nome ? perfil.nome + ' · ' : ''}${perfil.escola}` : 'Sem perfil'}</p>
        <button className="btn sec" onClick={() => ir('/perfil')}>Editar perfil</button>
      </section>
      <section className="card">
        <h3>Sincronização com o servidor</h3>
        <p className="muted small">Opcional. O aplicativo funciona sem servidor. Se activar, envia a escola, a classe, a experiência e o progresso, com um código do aparelho. O nome não é enviado.</p>
        <label>Endereço da API
          <input value={url} onChange={(e) => setUrl(e.target.value)} placeholder="http://192.168.1.92/phpMyAdmin/quimimoz-api" inputMode="url" autoCapitalize="off" /></label>
        <div className="widget-bar">
          <button className="btn sec" disabled={!url || ocupado} onClick={testar}>Testar ligação</button>
          <button className="btn" disabled={!url || ocupado} onClick={enviar}>Sincronizar agora</button>
        </div>
        <p className="small muted">Registos por enviar: {pend}{sync.ultimo ? ` · última sincronização: ${new Date(sync.ultimo).toLocaleString('pt-PT')}` : ''}</p>
        {msg && <div className={msg.tipo === 'ok' ? 'okmsg' : 'erro'} role="status">{msg.t}</div>}
      </section>
      <section className="card">
        <h3>Dados neste aparelho</h3>
        <p className="small muted">Código do aparelho: <span className="mono">{deviceId.slice(0, 8)}</span></p>
        <div className="widget-bar">
          <button className="btn sec" onClick={exportar}>Exportar (JSON)</button>
          {!confirmar ? <button className="btn perigo" onClick={() => setConfirmar(true)}>Apagar o progresso</button>
            : <><button className="btn perigo" onClick={() => { accoes.apagarTudo(); setConfirmar(false); ir('/'); }}>Confirmar: apagar tudo</button><button className="btn sec" onClick={() => setConfirmar(false)}>Cancelar</button></>}
        </div>
      </section>
      <section className="card">
        <h3>Sobre</h3>
        <p className="small">QuimiMoz 0.1 · Protótipo do Trabalho de Fim de Curso «Desenvolvimento de um aplicativo interactivo e educativo para facilitar o aprendizado da Química em Moçambique», Licenciatura em Informática, UTDEG.</p>
      </section>
    </div>
  );
}
