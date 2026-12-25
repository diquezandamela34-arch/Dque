import React from 'react';
const P = { fill: 'none', stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round' };
export const IcoInicio = () => <svg viewBox="0 0 24 24" {...P}><path d="M3 11l9-7 9 7" /><path d="M5 10v10h14V10" /></svg>;
export const IcoTabela = () => <svg viewBox="0 0 24 24" {...P}><rect x="3" y="4" width="4" height="4" /><rect x="17" y="4" width="4" height="4" /><rect x="3" y="10" width="4" height="4" /><rect x="10" y="10" width="4" height="4" /><rect x="17" y="10" width="4" height="4" /><rect x="3" y="16" width="18" height="4" /></svg>;
export const IcoQuiz = () => <svg viewBox="0 0 24 24" {...P}><circle cx="12" cy="12" r="9" /><path d="M9.5 9a2.5 2.5 0 1 1 3.5 2.3c-.7.3-1 .9-1 1.7" /><circle cx="12" cy="17" r=".6" fill="currentColor" /></svg>;
export const IcoProg = () => <svg viewBox="0 0 24 24" {...P}><path d="M4 20V10" /><path d="M10 20V4" /><path d="M16 20v-7" /><path d="M22 20H2" /></svg>;
export const IcoDef = () => <svg viewBox="0 0 24 24" {...P}><circle cx="12" cy="12" r="3" /><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z" /></svg>;
export const IcoVoltar = () => <svg viewBox="0 0 24 24" {...P}><path d="M15 18l-6-6 6-6" /></svg>;
export const IcoCheck = () => <svg viewBox="0 0 24 24" {...P}><path d="M5 12l5 5L20 7" /></svg>;
export const Logo = () => (
  <svg viewBox="0 0 64 64" aria-hidden="true">
    <circle cx="32" cy="32" r="30" fill="#0f766e" />
    <g fill="none" stroke="#ccfbf1" strokeWidth="2.6"><ellipse cx="32" cy="32" rx="22" ry="8.5" /><ellipse cx="32" cy="32" rx="22" ry="8.5" transform="rotate(60 32 32)" /><ellipse cx="32" cy="32" rx="22" ry="8.5" transform="rotate(120 32 32)" /></g>
    <circle cx="32" cy="32" r="5.5" fill="#f59e0b" />
  </svg>
);
