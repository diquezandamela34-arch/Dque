// Conteúdos da 11.ª classe: três unidades, lições curtas e quizzes.
// Texto breve e segmentado (princípios de coerência e segmentação de Mayer); a parte visual fica no widget de cada lição.

export const UNITS = [
  {
    id: 'u1', numero: 1, titulo: 'Estrutura Atómica', cor: '#0f766e',
    resumo: 'Partículas do átomo, número atómico, número de massa, isótopos e distribuição electrónica.',
    licoes: [
      {
        id: 'particulas', titulo: 'As partículas do átomo', widget: 'atomo-legendado',
        texto: [
          'O átomo é formado por um **núcleo**, muito pequeno e denso, e por uma **nuvem electrónica** à sua volta.',
          'No núcleo estão os **protões**, com carga positiva, e os **neutrões**, sem carga. À volta do núcleo movem-se os **electrões**, com carga negativa.',
          'Num átomo neutro, o número de electrões é igual ao número de protões, por isso as cargas anulam-se.',
        ],
        tabela: {
          cab: ['Partícula', 'Carga relativa', 'Massa relativa', 'Onde está'],
          linhas: [['Protão (p⁺)', '+1', '≈ 1', 'Núcleo'], ['Neutrão (n⁰)', '0', '≈ 1', 'Núcleo'], ['Electrão (e⁻)', '−1', '≈ 1/1836', 'Nuvem electrónica']],
        },
        pontos: ['Quase toda a massa do átomo está no núcleo.', 'São os electrões que participam nas ligações químicas.'],
      },
      {
        id: 'numeros', titulo: 'Número atómico, número de massa e isótopos', widget: 'construtor-isotopos',
        texto: [
          'O **número atómico (Z)** é o número de protões do núcleo. É ele que identifica o elemento: todos os átomos de carbono têm Z = 6.',
          'O **número de massa (A)** é a soma dos protões com os neutrões: A = Z + N.',
          'Átomos do mesmo elemento com números de massa diferentes chamam-se **isótopos**. Têm o mesmo Z, mas um número diferente de neutrões, como o carbono-12 e o carbono-14.',
          'Se um átomo perde ou ganha electrões, fica com carga e passa a chamar-se **ião**: catião, se perde electrões; anião, se ganha.',
        ],
        pontos: ['A = Z + N', 'Isótopos: mesmo Z, A diferente.', 'Ião: número de electrões diferente do número de protões.'],
      },
      {
        id: 'distribuicao', titulo: 'Distribuição electrónica', widget: 'bohr',
        texto: [
          'Os electrões ocupam **camadas** (níveis de energia) designadas por K, L, M, N…, a partir do núcleo.',
          'Cada camada n leva no máximo **2n²** electrões: K = 2, L = 8, M = 18, N = 32. Para os primeiros 20 elementos, a última camada nunca leva mais de 8 electrões.',
          'Dentro de cada camada há **subníveis** (s, p, d, f), preenchidos por ordem crescente de energia: 1s 2s 2p 3s 3p 4s 3d…',
          'Os electrões da última camada chamam-se **electrões de valência**. São eles que explicam o comportamento químico do elemento.',
        ],
        pontos: ['Máximo por camada: 2n².', 'Electrões de valência = electrões da última camada.'],
      },
    ],
  },
  {
    id: 'u2', numero: 2, titulo: 'Tabela Periódica', cor: '#1d4ed8',
    resumo: 'Organização em grupos e períodos, famílias de elementos e propriedades periódicas.',
    licoes: [
      {
        id: 'organizacao', titulo: 'Grupos, períodos e famílias', widget: 'tabela',
        texto: [
          'Na Tabela Periódica moderna os elementos estão ordenados por **número atómico crescente**.',
          'As linhas horizontais são os **períodos** (1 a 7). O número do período é igual ao número de camadas electrónicas do átomo.',
          'As colunas são os **grupos** (1 a 18). Nos elementos representativos, os do mesmo grupo têm o mesmo número de electrões de valência e, por isso, propriedades químicas parecidas.',
          'Algumas famílias têm nome próprio: **metais alcalinos** (grupo 1), **alcalino-terrosos** (grupo 2), **halogénios** (grupo 17) e **gases nobres** (grupo 18).',
        ],
        pontos: ['Período = número de camadas.', 'Grupo (representativos) = mesmo número de electrões de valência.'],
      },
      {
        id: 'propriedades', titulo: 'Propriedades periódicas', widget: 'tabela-en',
        texto: [
          'Algumas propriedades variam de forma regular ao longo da tabela. Chamam-se **propriedades periódicas**.',
          'O **raio atómico** aumenta ao descer um grupo, porque há mais camadas, e diminui ao longo de um período, da esquerda para a direita, porque a carga nuclear aumenta e atrai mais os electrões.',
          'A **energia de ionização** e a **electronegatividade** seguem o sentido contrário: aumentam ao longo do período e diminuem ao descer o grupo.',
          'O **flúor** é o elemento mais electronegativo. Os metais alcalinos, como o césio, estão entre os menos electronegativos.',
        ],
        pontos: ['Raio atómico: ↓ no período, ↑ no grupo.', 'Electronegatividade: ↑ no período, ↓ no grupo.'],
      },
    ],
  },
  {
    id: 'u3', numero: 3, titulo: 'Ligação Química', cor: '#b45309',
    resumo: 'Regra do octeto, ligação iónica, covalente e metálica, com modelos 3D e simulações.',
    licoes: [
      {
        id: 'octeto', titulo: 'Regra do octeto e estruturas de Lewis', widget: 'lewis',
        texto: [
          'Os gases nobres quase não reagem porque a sua última camada está completa, com 8 electrões (2, no caso do hélio).',
          'Os outros átomos tendem a ganhar, perder ou partilhar electrões até ficarem com 8 electrões de valência. É a **regra do octeto**.',
          'Na **estrutura de Lewis**, o símbolo do elemento representa o núcleo e as camadas internas, e cada ponto à volta representa um electrão de valência.',
        ],
        pontos: ['Metais tendem a perder electrões.', 'Não metais tendem a ganhar ou a partilhar electrões.'],
      },
      {
        id: 'ionica', titulo: 'Ligação iónica', widget: 'sim-ionica',
        texto: [
          'A **ligação iónica** forma-se entre um metal e um não metal, por **transferência de electrões**.',
          'No cloreto de sódio, o sódio (2, 8, 1) perde o seu electrão de valência e fica Na⁺ (2, 8). O cloro (2, 8, 7) recebe esse electrão e fica Cl⁻ (2, 8, 8). Os dois ficam com o octeto completo.',
          'Os iões de cargas opostas atraem-se e organizam-se numa **rede cristalina**. Por isso os compostos iónicos são sólidos, têm pontos de fusão altos e conduzem a corrente quando fundidos ou dissolvidos em água.',
        ],
        pontos: ['Transferência de electrões: metal → não metal.', 'Atracção electrostática entre catiões e aniões.'],
      },
      {
        id: 'covalente', titulo: 'Ligação covalente', widget: 'molecula-3d',
        texto: [
          'A **ligação covalente** forma-se entre não metais, por **partilha de pares de electrões**.',
          'Um par partilhado é uma ligação **simples** (H–H), dois pares fazem uma ligação **dupla** (O=O) e três pares uma ligação **tripla** (N≡N).',
          'A forma da molécula depende da repulsão entre os pares de electrões à volta do átomo central. A água é **angular** (104,5°), o amoníaco é **piramidal** (107°), o metano é **tetraédrico** (109,5°) e o dióxido de carbono é **linear** (180°).',
          'Rode o modelo com o dedo e use dois dedos para ampliar.',
        ],
        pontos: ['Simples: 1 par; dupla: 2 pares; tripla: 3 pares.', 'Os pares não ligantes também afastam as ligações.'],
      },
      {
        id: 'metalica', titulo: 'Ligação metálica', widget: 'sim-metalica',
        texto: [
          'Nos metais, os átomos perdem facilmente os electrões de valência. Ficam **catiões** organizados numa rede, rodeados por um "mar" de **electrões livres**.',
          'Estes electrões movem-se por todo o metal. É por isso que os metais conduzem bem a corrente eléctrica e o calor, têm brilho e podem ser moldados em fios e chapas.',
        ],
        pontos: ['Catiões + mar de electrões deslocalizados.', 'Explica a condutividade e a maleabilidade dos metais.'],
      },
    ],
  },
];

export const QUIZZES = {
  u1: [
    { p: 'Qual das partículas tem carga eléctrica negativa?', o: ['Protão', 'Neutrão', 'Electrão', 'Núcleo'], c: 2, e: 'O electrão tem carga −1; o protão +1 e o neutrão não tem carga.' },
    { p: 'O número atómico (Z) indica o número de…', o: ['neutrões', 'protões', 'nucleões', 'camadas'], c: 1, e: 'Z é o número de protões do núcleo e identifica o elemento.' },
    { p: 'Um átomo tem Z = 11 e A = 23. Quantos neutrões tem?', o: ['11', '12', '23', '34'], c: 1, e: 'N = A − Z = 23 − 11 = 12.' },
    { p: 'Os isótopos de um elemento diferem no número de…', o: ['protões', 'electrões', 'neutrões', 'camadas'], c: 2, e: 'Isótopos têm o mesmo Z e números de massa diferentes, logo diferem nos neutrões.' },
    { p: 'Qual é a distribuição electrónica por camadas do cálcio (Z = 20)?', o: ['2, 8, 10', '2, 8, 9, 1', '2, 8, 8, 2', '2, 18'], c: 2, e: 'K = 2, L = 8, M = 8 e N = 2: a última camada não pode passar de 8.' },
    { p: 'Quantos electrões leva, no máximo, a camada L?', o: ['2', '8', '18', '32'], c: 1, e: 'Pela regra 2n², com n = 2: 2 × 2² = 8.' },
    { p: 'Quantos electrões de valência tem o oxigénio (Z = 8)?', o: ['2', '4', '6', '8'], c: 2, e: 'Distribuição 2, 6: a última camada tem 6 electrões.' },
    { p: 'Quantos electrões tem o ião Mg²⁺ (Z = 12)?', o: ['10', '12', '14', '2'], c: 0, e: 'O magnésio perde 2 electrões: 12 − 2 = 10.' },
  ],
  u2: [
    { p: 'Na Tabela Periódica moderna, os elementos estão ordenados por…', o: ['massa atómica crescente', 'número atómico crescente', 'número de neutrões', 'ordem alfabética'], c: 1, e: 'A ordem é a do número atómico (Z).' },
    { p: 'Os elementos representativos do mesmo grupo têm…', o: ['o mesmo número de camadas', 'o mesmo número de electrões de valência', 'a mesma massa atómica', 'o mesmo número de neutrões'], c: 1, e: 'Por isso têm propriedades químicas semelhantes.' },
    { p: 'O número do período de um elemento indica…', o: ['o número de camadas electrónicas', 'o número de electrões de valência', 'o número de protões', 'a carga do ião'], c: 0, e: 'Um elemento do 3.º período tem 3 camadas (K, L e M).' },
    { p: 'O sódio (Na) pertence à família dos…', o: ['halogénios', 'gases nobres', 'metais alcalinos', 'alcalino-terrosos'], c: 2, e: 'O sódio está no grupo 1, dos metais alcalinos.' },
    { p: 'O cloro (Cl) pertence à família dos…', o: ['halogénios', 'gases nobres', 'metais alcalinos', 'semimetais'], c: 0, e: 'O cloro está no grupo 17, dos halogénios.' },
    { p: 'Ao longo de um período, da esquerda para a direita, o raio atómico em geral…', o: ['aumenta', 'diminui', 'mantém-se', 'varia ao acaso'], c: 1, e: 'A carga nuclear aumenta e atrai mais os electrões, que ficam mais próximos do núcleo.' },
    { p: 'Qual é o elemento mais electronegativo?', o: ['Oxigénio', 'Cloro', 'Flúor', 'Hidrogénio'], c: 2, e: 'O flúor tem a electronegatividade mais alta (3,98 na escala de Pauling).' },
    { p: 'Um elemento com a distribuição 2, 8, 2 está no…', o: ['grupo 2, 3.º período', 'grupo 3, 2.º período', 'grupo 12, 3.º período', 'grupo 2, 2.º período'], c: 0, e: 'Tem 3 camadas (3.º período) e 2 electrões de valência (grupo 2): é o magnésio.' },
  ],
  u3: [
    { p: 'A ligação iónica forma-se por…', o: ['partilha de electrões entre não metais', 'transferência de electrões de um metal para um não metal', 'partilha de electrões entre metais', 'união de núcleos'], c: 1, e: 'O metal perde electrões e o não metal ganha-os; os iões formados atraem-se.' },
    { p: 'Na formação do NaCl, o sódio…', o: ['ganha um electrão e fica Na⁻', 'perde um electrão e fica Na⁺', 'partilha um par de electrões', 'perde dois electrões'], c: 1, e: 'Na (2, 8, 1) perde 1 electrão e fica Na⁺ (2, 8).' },
    { p: 'A ligação covalente resulta da…', o: ['transferência de electrões', 'partilha de pares de electrões', 'atracção entre iões', 'acção de electrões livres'], c: 1, e: 'Os átomos partilham pares de electrões para completar o octeto.' },
    { p: 'Na molécula de nitrogénio (N₂) há uma ligação…', o: ['simples', 'dupla', 'tripla', 'iónica'], c: 2, e: 'Cada N partilha 3 electrões: N≡N.' },
    { p: 'Qual é a geometria da molécula de água?', o: ['Linear', 'Angular', 'Tetraédrica', 'Trigonal plana'], c: 1, e: 'Os dois pares não ligantes do oxigénio afastam as ligações e a molécula fica angular.' },
    { p: 'O ângulo de ligação H–O–H na água é de cerca de…', o: ['90°', '104,5°', '109,5°', '180°'], c: 1, e: 'Cerca de 104,5°, menor que o do tetraedro (109,5°) por causa dos pares não ligantes.' },
    { p: 'A molécula de CO₂ é…', o: ['angular, com ligações simples', 'linear, com duas ligações duplas', 'piramidal', 'linear, com ligações triplas'], c: 1, e: 'O=C=O: duas ligações duplas e geometria linear (180°).' },
    { p: 'A ligação metálica explica-se por…', o: ['partilha de um par de electrões entre dois átomos', 'catiões numa rede rodeados por electrões livres', 'transferência de electrões para um não metal', 'forças entre moléculas'], c: 1, e: 'Os electrões deslocalizados explicam a condutividade dos metais.' },
  ],
};

export const lessonById = (unitId, lessonId) => {
  const u = UNITS.find((x) => x.id === unitId); return u && { unit: u, lesson: u.licoes.find((l) => l.id === lessonId) };
};
export const TOTAL_LICOES = UNITS.reduce((a, u) => a + u.licoes.length, 0);
