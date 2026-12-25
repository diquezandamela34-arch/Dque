# QuimiMoz 0.1

Protótipo do aplicativo do Trabalho de Fim de Curso «Desenvolvimento de um aplicativo interactivo e educativo para facilitar o aprendizado da Química em Moçambique» (Licenciatura em Informática, UTDEG).

O mesmo código dá a versão **Web** (abre no navegador e continua a funcionar sem internet depois da primeira visita) e a versão **Android** (APK, com tudo dentro, sem precisar de internet).

## O que tem

- Perfil do professor, guardado só no aparelho.
- Unidade 1, Estrutura Atómica: átomo e núcleo, construtor de isótopos e iões, distribuição electrónica dos elementos 1 a 20 (camadas e subníveis).
- Unidade 2, Tabela Periódica: tabela interactiva com os 118 elementos, ficha de cada elemento, famílias e mapa de electronegatividade.
- Unidade 3, Ligação Química: estruturas de Lewis, simulação da ligação iónica (NaCl e MgO), moléculas em 3D (H₂O, NH₃, CH₄, CO₂, H₂, O₂, N₂, HCl, Cl₂) e simulação da ligação metálica.
- Três quizzes de 8 perguntas, com explicação de cada resposta.
- Resumo do progresso.
- Sincronização opcional com um servidor PHP + MySQL (por exemplo, o My Cloud EX2 Ultra). O nome do professor nunca é enviado.

As seis tarefas do Questionário B (T1 a T6) correspondem a: criar o perfil; abrir «Ligação covalente»; rodar e ampliar a molécula de água; usar a simulação do cloreto de sódio; fazer o quiz; ver o progresso.

## Estrutura

```
src/data/elements.js    dados dos 118 elementos e configuração electrónica
src/data/content.js     textos das lições e perguntas dos quizzes
src/components/         modelos, simulações, tabela, quiz
src/screens/            ecrãs do aplicativo
src/store.js            dados guardados no aparelho e sincronização
server/                 API PHP e base de dados MySQL para o NAS
android/                projecto Android (Capacitor)
```

Para corrigir ou acrescentar conteúdo, basta editar `src/data/content.js`.

## Correr no computador

É preciso o Node.js 20 ou mais recente.

```
npm install
npm run dev        # abre em http://localhost:5173
npm run build      # gera a versão Web na pasta dist/
```

## Gerar o APK

**Opção A, no GitHub (sem instalar nada):** crie um repositório, envie esta pasta e abra o separador *Actions*. O fluxo «APK Android» corre sozinho; no fim, o ficheiro `app-debug.apk` fica em *Artifacts*. O fluxo «Versao Web» publica a versão Web no GitHub Pages (active em *Settings > Pages > Source: GitHub Actions*).

**Opção B, no computador:** instale o Android Studio e depois:

```
npm install
npm run build
npx cap sync android
npx cap open android      # no Android Studio: Build > Build APK(s)
```

O APK de teste pode ser partilhado por WhatsApp ou Google Drive. No telemóvel é preciso autorizar a instalação de fontes desconhecidas.

## Servidor (opcional)

Ver `server/LEIA-ME-servidor.md`.
