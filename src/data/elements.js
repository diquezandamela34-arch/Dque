// Tabela Periódica: 118 elementos (nomes em português de Moçambique/Portugal).
// Massa atómica relativa (valores IUPAC arredondados); entre parênteses rectos o número de massa
// do isótopo mais estável dos elementos sem massa atómica padrão.
const RAW = [
  [1,'H','Hidrogénio','1,008'],[2,'He','Hélio','4,003'],[3,'Li','Lítio','6,94'],[4,'Be','Berílio','9,012'],
  [5,'B','Boro','10,81'],[6,'C','Carbono','12,011'],[7,'N','Nitrogénio (azoto)','14,007'],[8,'O','Oxigénio','15,999'],
  [9,'F','Flúor','18,998'],[10,'Ne','Néon','20,180'],[11,'Na','Sódio','22,990'],[12,'Mg','Magnésio','24,305'],
  [13,'Al','Alumínio','26,982'],[14,'Si','Silício','28,085'],[15,'P','Fósforo','30,974'],[16,'S','Enxofre','32,06'],
  [17,'Cl','Cloro','35,45'],[18,'Ar','Árgon','39,95'],[19,'K','Potássio','39,098'],[20,'Ca','Cálcio','40,078'],
  [21,'Sc','Escândio','44,956'],[22,'Ti','Titânio','47,867'],[23,'V','Vanádio','50,942'],[24,'Cr','Crómio','51,996'],
  [25,'Mn','Manganês','54,938'],[26,'Fe','Ferro','55,845'],[27,'Co','Cobalto','58,933'],[28,'Ni','Níquel','58,693'],
  [29,'Cu','Cobre','63,546'],[30,'Zn','Zinco','65,38'],[31,'Ga','Gálio','69,723'],[32,'Ge','Germânio','72,630'],
  [33,'As','Arsénio','74,922'],[34,'Se','Selénio','78,971'],[35,'Br','Bromo','79,904'],[36,'Kr','Crípton','83,798'],
  [37,'Rb','Rubídio','85,468'],[38,'Sr','Estrôncio','87,62'],[39,'Y','Ítrio','88,906'],[40,'Zr','Zircónio','91,224'],
  [41,'Nb','Nióbio','92,906'],[42,'Mo','Molibdénio','95,95'],[43,'Tc','Tecnécio','[98]'],[44,'Ru','Ruténio','101,07'],
  [45,'Rh','Ródio','102,91'],[46,'Pd','Paládio','106,42'],[47,'Ag','Prata','107,87'],[48,'Cd','Cádmio','112,41'],
  [49,'In','Índio','114,82'],[50,'Sn','Estanho','118,71'],[51,'Sb','Antimónio','121,76'],[52,'Te','Telúrio','127,60'],
  [53,'I','Iodo','126,90'],[54,'Xe','Xénon','131,29'],[55,'Cs','Césio','132,91'],[56,'Ba','Bário','137,33'],
  [57,'La','Lantânio','138,91'],[58,'Ce','Cério','140,12'],[59,'Pr','Praseodímio','140,91'],[60,'Nd','Neodímio','144,24'],
  [61,'Pm','Promécio','[145]'],[62,'Sm','Samário','150,36'],[63,'Eu','Európio','151,96'],[64,'Gd','Gadolínio','157,25'],
  [65,'Tb','Térbio','158,93'],[66,'Dy','Disprósio','162,50'],[67,'Ho','Hólmio','164,93'],[68,'Er','Érbio','167,26'],
  [69,'Tm','Túlio','168,93'],[70,'Yb','Itérbio','173,05'],[71,'Lu','Lutécio','174,97'],[72,'Hf','Háfnio','178,49'],
  [73,'Ta','Tântalo','180,95'],[74,'W','Tungsténio','183,84'],[75,'Re','Rénio','186,21'],[76,'Os','Ósmio','190,23'],
  [77,'Ir','Irídio','192,22'],[78,'Pt','Platina','195,08'],[79,'Au','Ouro','196,97'],[80,'Hg','Mercúrio','200,59'],
  [81,'Tl','Tálio','204,38'],[82,'Pb','Chumbo','207,2'],[83,'Bi','Bismuto','208,98'],[84,'Po','Polónio','[209]'],
  [85,'At','Ástato','[210]'],[86,'Rn','Rádon','[222]'],[87,'Fr','Frâncio','[223]'],[88,'Ra','Rádio','[226]'],
  [89,'Ac','Actínio','[227]'],[90,'Th','Tório','232,04'],[91,'Pa','Protactínio','231,04'],[92,'U','Urânio','238,03'],
  [93,'Np','Neptúnio','[237]'],[94,'Pu','Plutónio','[244]'],[95,'Am','Amerício','[243]'],[96,'Cm','Cúrio','[247]'],
  [97,'Bk','Berquélio','[247]'],[98,'Cf','Califórnio','[251]'],[99,'Es','Einsténio','[252]'],[100,'Fm','Férmio','[257]'],
  [101,'Md','Mendelévio','[258]'],[102,'No','Nobélio','[259]'],[103,'Lr','Laurêncio','[266]'],[104,'Rf','Rutherfórdio','[267]'],
  [105,'Db','Dúbnio','[268]'],[106,'Sg','Seabórgio','[269]'],[107,'Bh','Bóhrio','[270]'],[108,'Hs','Hássio','[269]'],
  [109,'Mt','Meitnério','[278]'],[110,'Ds','Darmstádio','[281]'],[111,'Rg','Roentgénio','[282]'],[112,'Cn','Copernício','[285]'],
  [113,'Nh','Nipónio','[286]'],[114,'Fl','Fleróvio','[289]'],[115,'Mc','Moscóvio','[290]'],[116,'Lv','Livermório','[293]'],
  [117,'Ts','Tenesso','[294]'],[118,'Og','Oganésson','[294]'],
];

// Electronegatividade de Pauling (valores habituais nos manuais).
const EN = {1:2.20,3:0.98,4:1.57,5:2.04,6:2.55,7:3.04,8:3.44,9:3.98,11:0.93,12:1.31,13:1.61,14:1.90,15:2.19,16:2.58,17:3.16,
  19:0.82,20:1.00,21:1.36,22:1.54,23:1.63,24:1.66,25:1.55,26:1.83,27:1.88,28:1.91,29:1.90,30:1.65,31:1.81,32:2.01,33:2.18,
  34:2.55,35:2.96,36:3.00,37:0.82,38:0.95,39:1.22,40:1.33,41:1.6,42:2.16,43:1.9,44:2.2,45:2.28,46:2.20,47:1.93,48:1.69,
  49:1.78,50:1.96,51:2.05,52:2.1,53:2.66,54:2.6,55:0.79,56:0.89};

export const CATEGORIES = {
  alcalino: { nome: 'Metais alcalinos', cor: '#f4a261' },
  alcalinoterroso: { nome: 'Metais alcalino-terrosos', cor: '#ffcc80' },
  transicao: { nome: 'Metais de transição', cor: '#9fc5e8' },
  representativo: { nome: 'Outros metais', cor: '#cfd8dc' },
  semimetal: { nome: 'Semimetais', cor: '#80cbc4' },
  naometal: { nome: 'Não metais', cor: '#a5d6a7' },
  halogenio: { nome: 'Halogénios', cor: '#fff59d' },
  gasnobre: { nome: 'Gases nobres', cor: '#ce93d8' },
  lantanideo: { nome: 'Lantanídeos', cor: '#f8bbd0' },
  actinideo: { nome: 'Actinídeos', cor: '#ef9a9a' },
};

const set = (a) => new Set(a);
const ALC = set([3,11,19,37,55,87]), ALT = set([4,12,20,38,56,88]), NOB = set([2,10,18,36,54,86,118]);
const HAL = set([9,17,35,53,85,117]), NAO = set([1,6,7,8,15,16,34]), SEMI = set([5,14,32,33,51,52]);
const REP = set([13,31,49,50,81,82,83,84,113,114,115,116]);

function categoria(z) {
  if (ALC.has(z)) return 'alcalino';
  if (ALT.has(z)) return 'alcalinoterroso';
  if (NOB.has(z)) return 'gasnobre';
  if (HAL.has(z)) return 'halogenio';
  if (NAO.has(z)) return 'naometal';
  if (SEMI.has(z)) return 'semimetal';
  if (REP.has(z)) return 'representativo';
  if (z >= 57 && z <= 71) return 'lantanideo';
  if (z >= 89 && z <= 103) return 'actinideo';
  return 'transicao';
}

const STARTS = [1, 3, 11, 19, 37, 55, 87];
function periodo(z) { let p = 0; for (let i = 0; i < STARTS.length; i++) if (z >= STARTS[i]) p = i + 1; return p; }

// Posição na grelha: grupo (1–18) e linha; lantanídeos e actinídeos vão para as linhas f (8 e 9).
function posicao(z) {
  const p = periodo(z); const pos = z - STARTS[p - 1] + 1;
  if (p === 1) return { grupo: z === 1 ? 1 : 18, col: z === 1 ? 1 : 18, row: 1 };
  if (p <= 3) { const g = pos <= 2 ? pos : pos + 10; return { grupo: g, col: g, row: p }; }
  if (p <= 5) return { grupo: pos, col: pos, row: p };
  if (pos <= 2) return { grupo: pos, col: pos, row: p };
  if (pos <= 17) return { grupo: null, col: pos, row: p === 6 ? 8 : 9 }; // bloco f
  return { grupo: pos - 14, col: pos - 14, row: p };
}

// Configuração electrónica pela regra de Madelung, com as excepções conhecidas.
const ORDER = ['1s','2s','2p','3s','3p','4s','3d','4p','5s','4d','5p','6s','4f','5d','6p','7s','5f','6d','7p'];
const CAP = { s: 2, p: 6, d: 10, f: 14 };
const EXC = { 24:{'4s':-1,'3d':1}, 29:{'4s':-1,'3d':1}, 41:{'5s':-1,'4d':1}, 42:{'5s':-1,'4d':1}, 44:{'5s':-1,'4d':1},
  45:{'5s':-1,'4d':1}, 46:{'5s':-2,'4d':2}, 47:{'5s':-1,'4d':1}, 57:{'4f':-1,'5d':1}, 58:{'4f':-1,'5d':1}, 64:{'4f':-1,'5d':1},
  78:{'6s':-1,'5d':1}, 79:{'6s':-1,'5d':1}, 89:{'5f':-1,'6d':1}, 90:{'5f':-2,'6d':2}, 91:{'5f':-1,'6d':1}, 92:{'5f':-1,'6d':1},
  93:{'5f':-1,'6d':1}, 96:{'5f':-1,'6d':1} };

export function subniveis(z) {
  const occ = {}; let left = z;
  for (const s of ORDER) { if (left <= 0) break; const n = Math.min(CAP[s[1]], left); occ[s] = n; left -= n; }
  const e = EXC[z]; if (e) for (const k in e) occ[k] = (occ[k] || 0) + e[k];
  // Ordem energética (diagrama de Pauling), como nos manuais do ensino secundário.
  return ORDER.filter((s) => occ[s] > 0).map((s) => [s, occ[s]]);
}

export function camadas(z) {
  const c = [];
  for (const [s, n] of subniveis(z)) { const i = +s[0] - 1; c[i] = (c[i] || 0) + n; }
  return Array.from(c, (v) => v || 0);
}

export const LETRAS = ['K', 'L', 'M', 'N', 'O', 'P', 'Q'];
const SUP = { 0:'⁰',1:'¹',2:'²',3:'³',4:'⁴',5:'⁵',6:'⁶',7:'⁷',8:'⁸',9:'⁹' };
export const sup = (n) => String(n).split('').map((d) => SUP[d]).join('');
export const textoSubniveis = (z) => subniveis(z).map(([s, n]) => s + sup(n)).join(' ');

export const ELEMENTS = RAW.map(([z, simbolo, nome, massa]) => ({
  z, simbolo, nome, massa, periodo: periodo(z), ...posicao(z), categoria: categoria(z),
  en: EN[z] ?? null, sintetico: z === 43 || z === 61 || z >= 93,
}));
export const bySymbol = Object.fromEntries(ELEMENTS.map((e) => [e.simbolo, e]));
export const byZ = (z) => ELEMENTS[z - 1];
