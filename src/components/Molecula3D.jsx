import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { marcarUmaVez } from '../store.js';

// Modelos 3D de moléculas (bolas e varetas). Coordenadas em ångström, com comprimentos e ângulos de ligação reais.
const COR = { H: 0xf8fafc, C: 0x374151, N: 0x2563eb, O: 0xdc2626, Cl: 0x16a34a };
const RAIO = { H: 0.28, C: 0.42, N: 0.40, O: 0.40, Cl: 0.52 };
const t = 1.09 / Math.sqrt(3);
const nh = { L: 1.01, a: Math.acos(Math.sqrt((0.5 + Math.cos(107 * Math.PI / 180)) / 1.5)) };
const nhPos = (k) => [nh.L * Math.sin(nh.a) * Math.cos(k * 2 * Math.PI / 3), -nh.L * Math.cos(nh.a), nh.L * Math.sin(nh.a) * Math.sin(k * 2 * Math.PI / 3)];
const ho = 0.96, ha = (104.5 / 2) * Math.PI / 180;

export const MOLECULAS = {
  H2O: { nome: 'Água', formula: 'H₂O', geometria: 'Angular', angulo: '104,5°', ligacoes: '2 ligações simples O–H', naoLig: '2 pares não ligantes no oxigénio',
    atomos: [['O', 0, 0.12, 0], ['H', ho * Math.sin(ha), 0.12 - ho * Math.cos(ha), 0], ['H', -ho * Math.sin(ha), 0.12 - ho * Math.cos(ha), 0]], lig: [[0, 1, 1], [0, 2, 1]] },
  NH3: { nome: 'Amoníaco', formula: 'NH₃', geometria: 'Piramidal', angulo: '107°', ligacoes: '3 ligações simples N–H', naoLig: '1 par não ligante no nitrogénio',
    atomos: [['N', 0, 0.12, 0], ['H', ...nhPos(0)], ['H', ...nhPos(1)], ['H', ...nhPos(2)]].map((a, i) => i ? [a[0], a[1], a[2] + 0.12, a[3]] : a), lig: [[0, 1, 1], [0, 2, 1], [0, 3, 1]] },
  CH4: { nome: 'Metano', formula: 'CH₄', geometria: 'Tetraédrica', angulo: '109,5°', ligacoes: '4 ligações simples C–H', naoLig: 'Nenhum',
    atomos: [['C', 0, 0, 0], ['H', t, t, t], ['H', t, -t, -t], ['H', -t, t, -t], ['H', -t, -t, t]], lig: [[0, 1, 1], [0, 2, 1], [0, 3, 1], [0, 4, 1]] },
  CO2: { nome: 'Dióxido de carbono', formula: 'CO₂', geometria: 'Linear', angulo: '180°', ligacoes: '2 ligações duplas C=O', naoLig: '2 pares não ligantes em cada oxigénio',
    atomos: [['C', 0, 0, 0], ['O', 1.16, 0, 0], ['O', -1.16, 0, 0]], lig: [[0, 1, 2], [0, 2, 2]] },
  H2: { nome: 'Hidrogénio', formula: 'H₂', geometria: 'Linear', angulo: '—', ligacoes: '1 ligação simples H–H', naoLig: 'Nenhum',
    atomos: [['H', 0.37, 0, 0], ['H', -0.37, 0, 0]], lig: [[0, 1, 1]] },
  O2: { nome: 'Oxigénio', formula: 'O₂', geometria: 'Linear', angulo: '—', ligacoes: '1 ligação dupla O=O', naoLig: '2 pares não ligantes em cada oxigénio',
    atomos: [['O', 0.605, 0, 0], ['O', -0.605, 0, 0]], lig: [[0, 1, 2]] },
  N2: { nome: 'Nitrogénio', formula: 'N₂', geometria: 'Linear', angulo: '—', ligacoes: '1 ligação tripla N≡N', naoLig: '1 par não ligante em cada nitrogénio',
    atomos: [['N', 0.55, 0, 0], ['N', -0.55, 0, 0]], lig: [[0, 1, 3]] },
  HCl: { nome: 'Cloreto de hidrogénio', formula: 'HCl', geometria: 'Linear', angulo: '—', ligacoes: '1 ligação simples H–Cl (polar)', naoLig: '3 pares não ligantes no cloro',
    atomos: [['H', -0.64, 0, 0], ['Cl', 0.64, 0, 0]], lig: [[0, 1, 1]] },
  Cl2: { nome: 'Cloro', formula: 'Cl₂', geometria: 'Linear', angulo: '—', ligacoes: '1 ligação simples Cl–Cl', naoLig: '3 pares não ligantes em cada cloro',
    atomos: [['Cl', 0.99, 0, 0], ['Cl', -0.99, 0, 0]], lig: [[0, 1, 1]] },
};

function construir(grupo, mol) {
  const S = 1.6; const pos = mol.atomos.map(([, x, y, z]) => new THREE.Vector3(x * S, y * S, z * S));
  mol.atomos.forEach(([el], i) => {
    const m = new THREE.Mesh(new THREE.SphereGeometry(RAIO[el] * S, 40, 28), new THREE.MeshStandardMaterial({ color: COR[el], roughness: 0.35, metalness: 0.05 }));
    m.position.copy(pos[i]); grupo.add(m);
  });
  const matL = new THREE.MeshStandardMaterial({ color: 0x94a3b8, roughness: 0.5 });
  mol.lig.forEach(([a, b, ordem]) => {
    const A = pos[a], B = pos[b]; const dir = new THREE.Vector3().subVectors(B, A); const len = dir.length();
    const meio = new THREE.Vector3().addVectors(A, B).multiplyScalar(0.5);
    const up = new THREE.Vector3(0, 1, 0); const q = new THREE.Quaternion().setFromUnitVectors(up, dir.clone().normalize());
    let perp = new THREE.Vector3().crossVectors(dir, new THREE.Vector3(0, 0, 1)); if (perp.length() < 1e-3) perp = new THREE.Vector3(1, 0, 0); perp.normalize();
    const r = ordem === 1 ? 0.11 : 0.075; const sep = 0.2;
    const offs = ordem === 1 ? [0] : ordem === 2 ? [-sep / 2, sep / 2] : [-sep, 0, sep];
    offs.forEach((o) => {
      const c = new THREE.Mesh(new THREE.CylinderGeometry(r, r, len, 20), matL);
      c.quaternion.copy(q); c.position.copy(meio).addScaledVector(perp, o); grupo.add(c);
    });
  });
}

export default function Molecula3D({ inicial = 'H2O' }) {
  const host = useRef(null); const api = useRef({}); const [mol, setMol] = useState(inicial); const usado = useRef(false); const [erro, setErro] = useState(null);
  useEffect(() => {
    const el = host.current; let renderer;
    try { renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true }); } catch { setErro('Este aparelho não consegue mostrar gráficos 3D.'); return undefined; }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2)); el.appendChild(renderer.domElement);
    const scene = new THREE.Scene(); const camera = new THREE.PerspectiveCamera(40, 1, 0.1, 100); camera.position.set(0, 0.6, 7);
    scene.add(new THREE.HemisphereLight(0xffffff, 0x64748b, 1.1)); const dl = new THREE.DirectionalLight(0xffffff, 1.4); dl.position.set(3, 5, 4); scene.add(dl);
    const grupo = new THREE.Group(); scene.add(grupo);
    const controls = new OrbitControls(camera, renderer.domElement); controls.enableDamping = true; controls.minDistance = 3; controls.maxDistance = 14; controls.enablePan = false;
    controls.addEventListener('start', () => { api.current.parar = true; marcarUmaVez(usado, 'molecula-3d', api.current.mol); });
    const resize = () => { const w = el.clientWidth, h = el.clientHeight; renderer.setSize(w, h, false); renderer.domElement.style.width = '100%'; renderer.domElement.style.height = '100%'; camera.aspect = w / h; camera.updateProjectionMatrix(); };
    const ro = new ResizeObserver(resize); ro.observe(el); resize();
    let raf; const loop = () => { if (!api.current.parar) grupo.rotation.y += 0.006; controls.update(); renderer.render(scene, camera); raf = requestAnimationFrame(loop); }; loop();
    api.current = { ...api.current, scene, grupo, camera, controls, renderer,
      zoom: (f) => { const d = camera.position.length() * f; camera.position.setLength(Math.min(14, Math.max(3, d))); marcarUmaVez(usado, 'molecula-3d', api.current.mol); },
      repor: () => { camera.position.set(0, 0.6, 7); controls.target.set(0, 0, 0); grupo.rotation.set(0, 0, 0); api.current.parar = false; } };
    return () => { cancelAnimationFrame(raf); ro.disconnect(); controls.dispose(); renderer.dispose(); el.innerHTML = ''; };
  }, []);
  useEffect(() => {
    const g = api.current.grupo; if (!g) return; api.current.mol = mol;
    while (g.children.length) { const c = g.children.pop(); c.geometry?.dispose(); }
    construir(g, MOLECULAS[mol]);
  }, [mol, erro]);
  const m = MOLECULAS[mol];
  return (
    <div className="widget">
      <div className="chips" role="tablist" aria-label="Escolher molécula">
        {Object.keys(MOLECULAS).map((k) => <button key={k} className={'chip' + (k === mol ? ' on' : '')} onClick={() => setMol(k)}>{MOLECULAS[k].formula}</button>)}
      </div>
      <div className="mol-wrap">
        <div ref={host} className="mol-canvas" aria-label={`Modelo 3D de ${m.nome}`} />
        {erro && <div className="mol-erro">{erro}</div>}
        <div className="mol-btns">
          <button className="btn-r" onClick={() => api.current.zoom?.(0.8)} aria-label="Aproximar">+</button>
          <button className="btn-r" onClick={() => api.current.zoom?.(1.25)} aria-label="Afastar">−</button>
          <button className="btn-r" onClick={() => api.current.repor?.()} aria-label="Repor vista">⟲</button>
        </div>
      </div>
      <div className="mol-info">
        <h4>{m.nome} · {m.formula}</h4>
        <dl className="ficha-dl compact">
          <dt>Ligações</dt><dd>{m.ligacoes}</dd><dt>Geometria</dt><dd>{m.geometria}</dd><dt>Ângulo</dt><dd>{m.angulo}</dd><dt>Pares não ligantes</dt><dd>{m.naoLig}</dd>
        </dl>
        <div className="legenda-linha">
          {['H', 'C', 'N', 'O', 'Cl'].map((s) => <span key={s}><span className="pt" style={{ background: '#' + COR[s].toString(16).padStart(6, '0'), border: '1px solid #94a3b8' }} />{s}</span>)}
        </div>
      </div>
    </div>
  );
}
