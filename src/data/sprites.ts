// Pixel sprites as character maps: one character per pixel, '.' is transparent.

export interface Sprite {
  palette: Record<string, string>;
  rows: string[];
}

const K = '#1a1c2c';

export const avatar: Sprite = {
  palette: { K, H: '#3b2219', h: '#6b3d2a', S: '#e0a46e', s: '#b97a4f', W: '#f4f4f4', B: '#3b5dc9', b: '#29366f', G: '#ffcd75' },
  rows: [
    '................',
    '....KKKKKKKK....',
    '...KHHhHHHHHK...',
    '..KHHhhHHHHHHK..',
    '..KHHHHHHHHHHK..',
    '..KHHSSHHSSSHK..',
    '..KHSSSSSSSSHK..',
    '..KSSKWSSKWSSK..',
    '..KSSKKSSKKSSK..',
    '..KSSSSSSSSSSK..',
    '..KsSSSKKSSSsK..',
    '...KsSSSSSSsK...',
    '...KBBKKKKBBK...',
    '..KbBBBGWBBBbK..',
    '.KbBBBBWWBBBBbK.',
    '.KbbBBBBBBBBbbK.',
  ],
};

export const heart: Sprite = {
  palette: { K, R: '#b13e53', W: '#f4f4f4', r: '#ef7d57' },
  rows: [
    '.KK.KK.',
    'KRrKRRK',
    'KrWRRRK',
    'KRRRRRK',
    '.KRRRK.',
    '..KRK..',
    '...K...',
  ],
};

export const scroll: Sprite = {
  palette: { K, W: '#f4f4f4', g: '#94b0c2', L: '#b13e53', B: '#94b0c2', Y: '#ffcd75' },
  rows: [
    'KKKKKKKKKK....',
    'KWWWWWWWWKK...',
    'KWWWWWWWWKgK..',
    'KWWWWWWWWKggK.',
    'KWLLLLWWWKKKKK',
    'KWWWWWWWWWWWWK',
    'KWBBBBBBBBWWWK',
    'KWWWWWWWWWWWWK',
    'KWBBBBBBBWWWWK',
    'KWWWWWWWWWWWWK',
    'KWBBBBBBBBBWWK',
    'KWWWWWWWWWYWWK',
    'KWBBBBBWWYYYWK',
    'KWWWWWWWWWYWWK',
    'KWWWWWWWWWWWWK',
    'KKKKKKKKKKKKKK',
  ],
};

/** A magnifying glass, for minigrep. */
export const magnifier: Sprite = {
  palette: { K, g: '#94b0c2', T: '#73eff7', C: '#41a6f6', W: '#f4f4f4', O: '#ef7d57' },
  rows: [
    '...KKKKKK.....',
    '..KggggggK....',
    '.KgTTTTTTgK...',
    'KgTWWTTTTTgK..',
    'KgTWTTTTTTgK..',
    'KgTTTTTTTTgK..',
    'KgTTTTTTTTgK..',
    'KgTTTTTTTCgK..',
    '.KgTTTTTCgK...',
    '..KggggggKOK..',
    '...KKKKKKOOOK.',
    '.........KOOOK',
    '..........KOOK',
    '...........KK.',
  ],
};

export const database: Sprite = {
  palette: { K, T: '#73eff7', C: '#41a6f6', D: '#3b5dc9', L: '#a7f070' },
  rows: [
    '...KKKKKKKK...',
    '.KKTTTTTTTTKK.',
    'KTTTTTTTTTTTTK',
    'KDCCCCCCCCLCDK',
    'KDDDCCCCCCDDDK',
    'KKDDDDDDDDDDKK',
    'KCKKDDDDDDKKCK',
    'KCCCKKKKKKCCCK',
    'KDCCCCCCCCLCDK',
    'KDDDCCCCCCDDDK',
    'KKDDDDDDDDDDKK',
    'KCKKDDDDDDKKCK',
    'KCCCKKKKKKCCCK',
    'KDCCCCCCCCLCDK',
    '.KKDDDDDDDDKK.',
    '...KKKKKKKK...',
  ],
};

export const mail: Sprite = {
  palette: { K, W: '#f4f4f4', g: '#94b0c2', R: '#b13e53' },
  rows: [
    'KKKKKKKKKKKK',
    'KWKgggggWKWK',
    'KWWKgggKWWWK',
    'KWWWKRKWWWWK',
    'KWWWWKWWWWWK',
    'KWWWWWWWWWWK',
    'KgWWWWWWWWgK',
    'KKKKKKKKKKKK',
  ],
};

export const star: Sprite = {
  palette: { Y: '#ffcd75', W: '#f4f4f4' },
  rows: ['..Y..', '.YWY.', 'YWWWY', '.YWY.', '..Y..'],
};

export const cursor: Sprite = {
  palette: { K, W: '#f4f4f4' },
  rows: [
    'K..........',
    'KK.........',
    'KWK........',
    'KWWK.......',
    'KWWWK......',
    'KWWWWK.....',
    'KWWWWWK....',
    'KWWWWWWK...',
    'KWWWWWWWK..',
    'KWWWWWKKKK.',
    'KWWKWWK....',
    'KWK.KWWK...',
    'KK..KWWK...',
    'K....KWWK..',
    '.....KWWK..',
    '......KK...',
  ],
};

// Mega Charizard X, my partner. Drawn as the left half and mirrored, then the tail is laid over.
// v = belly stripes, F/f/w = flames.
const megaXHalf = [
  '..K.............',
  '..KK............',
  '..KhK...........',
  'K..KhK..........',
  'KK..KBK.........',
  'KhK.KBBK..KKKKKK',
  'KUhK.KBBKKBBBBBB',
  'KUUhK.KBBBBBBBBB',
  'KUUUhKKBBBBhBBBB',
  '.KUUUhKBBBBBBBBB',
  '.KUUUUhKBKKBBBBB',
  '.KUUUUhKBKRKKBBB',
  '.KUUUUUKBBKRRKBB',
  '.KUUUUKFKBBKKBBB',
  '..KUUKFfFKBBBBBB',
  '..KUUKFwFKKBBKBB',
  '..KUKFFwFFFKBBBB',
  '...KKFwFFFFKKKKK',
  '...KUKFFFKKBBBBB',
  '....KKKKBBKKKKKK',
  '......KBBBBBKuuu',
  '.....KBBBBBBKuuu',
  '....KWKBBBBKvvvv',
  '.....KKKBBBKuuuu',
  '......KBBBBKvvvv',
  '......KBBBBBKuuu',
  '.......KBBBBBKKK',
  '......KBBBKKBBK.',
  '.....KBBBBK.KBK.',
  '.....KWKWK...K..',
];

const megaXTail: [y: number, x: number, pixels: string][] = [
  [16, 26, '...F..'],
  [17, 26, '..FF.F'],
  [18, 26, '.fFFFf'],
  [19, 26, '.FwFF.'],
  [20, 26, 'fFwwFf'],
  [21, 26, '.FwwF.'],
  [22, 26, '.fFFf.'],
  [23, 26, '..KBK.'],
  [24, 26, '..KBK.'],
  [25, 26, '.KBK..'],
  [26, 25, 'KBBK..'],
  [27, 24, 'KBK...'],
];

function mirror(half: string[]) {
  return half.map((row) => row + [...row].reverse().join(''));
}

function overlay(rows: string[], parts: [number, number, string][]) {
  const grid = rows.map((r) => [...r]);
  for (const [y, x, s] of parts) [...s].forEach((c, i) => { if (c !== '.') grid[y][x + i] = c; });
  return grid.map((r) => r.join(''));
}

export const megaX: Sprite = {
  palette: { K: '#0b0c14', B: '#2f3344', h: '#4a5170', U: '#3b5dc9', u: '#5fb6f7', v: '#3b5dc9', F: '#73eff7', f: '#41a6f6', w: '#f4f4f4', W: '#e8e8e8', R: '#e43b44' },
  rows: overlay(mirror(megaXHalf), megaXTail),
};

// Regular Charizard: the same body, minus the blue mouth flames, in its own colours.
const charizardHalf = megaXHalf.map((row, y) => {
  const jaw: Record<number, string> = {
    13: '.KUUUUK.KBBKKBBB',
    14: '..KUUK...KBBBBBB',
    15: '..KUUK...KKBBKBB',
    16: '..KUK......KBBBB',
    17: '...KK......KKKKK',
    18: '...KUK....KBBBBB',
  };
  return jaw[y] ?? row;
});

export const charizard: Sprite = {
  palette: { K: '#2a1610', B: '#f08030', h: '#ffb070', U: '#2f9c95', u: '#ffe0a8', v: '#e8b878', F: '#ffcd75', f: '#e43b44', w: '#fff1c9', W: '#f4f4f4', R: '#3b5dc9' },
  rows: overlay(mirror(charizardHalf), megaXTail),
};

// Charizardite X: the Mega Stone. A blue orb with a swirl of flame in it.
export const megaStone: Sprite = {
  palette: { K: '#0b0c14', n: '#29366f', U: '#3b5dc9', u: '#5fb6f7', F: '#73eff7', f: '#41a6f6', w: '#f4f4f4', W: '#f4f4f4' },
  rows: [
    '...KKKnnKKK...',
    '..KfffffnnnK..',
    '.KffWfFFfUnnK.',
    'KfnWWUUUFFUnnK',
    'KnWWUuuuFFUUnK',
    'KnUUuuuuuFUUnK',
    'nnUUuFwwFFUUnn',
    'nnUUFFwwFuUUnn',
    'KnUUFuuuuuUUnK',
    'KnUUFFuuuUUUnK',
    'KnnUFFUUUUUnfK',
    '.KnnUfFFffffK.',
    '..KnnnfffffK..',
    '...KKKnnKKK...',
  ],
};

/* ---------- the party, front on: 32 × 30 like Charizard ---------- */
// Mega Charizard Y, front on.
export const megaY: Sprite = {
  palette: { K: '#2a1610', B: '#f58a3a', h: '#ffb070', U: '#3fb6ad', u: '#ffe0a8', v: '#e8b878', F: '#ffcd75', f: '#e43b44', w: '#fff1c9', W: '#f4f4f4', R: '#3b5dc9' },
  rows: [
    'K.K.....KhK..........KhK.....K.K',
    'KKKK....KhK....KK....KhK....KKKK',
    'KhKhK....KhK..KhhK..KhK....KhKhK',
    'K..KhK...KhK..KhhK..KhK...KhK..K',
    'KK..KBK...KhKKhhhhKKhK...KBK..KK',
    'KhK.KBBK..KKKKKKKKKKKK..KBBK.KhK',
    'KUhK.KBBKKBBBBBBBBBBBBKKBBK.KhUK',
    'KUUhK.KBBBBBBBBBBBBBBBBBBK.KhUUK',
    'KUUUhKKBBBBhBBBBBBBBhBBBBKKhUUUK',
    '.KUUUhKBBBBBBBBBBBBBBBBBBKhUUUK.',
    '.KUUUUhKBKKBBBBBBBBBBKKBKhUUUUK.',
    '.KUUUUhKBKRKKBBBBBBKKRKBKhUUUUK.',
    '.KUUUUUKBBKRRKBBBBKRRKBBKUUUUUK.',
    '.KUUUUK.KBBKKBBBBBBKKBBK.KUUUUf.',
    '..KUUK...KBBBBBBBBBBBBK...KUfF.f',
    '..KUUK...KKBBKBBBBKBBKK...KUUFFF',
    '..KUK.K....KBBBBBBBBK....K.KUFFF',
    '...KKKU....KKKKKKKKKK....UKKFF.F',
    '...KKUU...KBBBBBBBBBBK...UUKFFFf',
    '...KUUUKBBKKKKKKKKKKKKBBKUUUKFF.',
    '...KKKKBBBBBKuuuuuuKBBBBBKKKKwFf',
    '.....KBBBBBBKuuuuuuKBBBBBBKFwwF.',
    '....KWKBBBBKvvvvvvvvKBBBBKWfFFf.',
    '.....KKKBBBKuuuuuuuuKBBBKKK.KBK.',
    '......KBBBBKvvvvvvvvKBBBBK..KBK.',
    '......KBBBBBKuuuuuuKBBBBBK.KBK..',
    '.......KBBBBBKKKKKKBBBBBKKBBK...',
    '......KBBBKKBBK..KBBKKBBKBK.....',
    '.....KBBBBK.KBK..KBK.KBBBBK.....',
    '.....KWKWK...K....K...KWKWK.....',
  ],
};

// Mewtwo, front on.
export const mewtwo: Sprite = {
  palette: { K: '#1d1428', b: '#d8cce8', l: '#f4eefc', s: '#a898c0', p: '#9a64c8', q: '#c08ae8', P: '#5d3a8a', e: '#8a3ab8', X: '#41a6f6' },
  rows: [
    '..........KK........KK..........',
    '.........KllK......KlsK.........',
    '..........KbKKKKKKKKbK..........',
    '..........KbKllllllKsK..........',
    '...........KbbbbbbbbK...........',
    '..........KlsbbbbbsbbK..........',
    '..........KbPPbbbsPPbK..........',
    '..........KbbeKbbKelbK..........',
    '..........KbbeebbeebsK..........',
    '...........KbblsbblsK...........',
    '............KsbssssK............',
    '.............KKblKK.............',
    '............KllbbblK............',
    '...........KlbbbbbbbK...........',
    '..........KlbbbbbbbbbK.......K..',
    '.........KlbbbbbbbbbbbK.....KqK.',
    '........KlsKssssssssKbbK...KqppK',
    '.......KlsK.KqqqqqqK.KbbK..KpppK',
    '......KlbKKKqpppppppKKKbbK.KpppK',
    '....KKssKbllpppppppplllKsbKKpppK',
    '...KslKKKbbbppppppppbbbKKKssKppp',
    '....KKsKlbbbppppppppbbbbKsKKKppp',
    '......KKbbbbpppppppPbbbbKK..KppP',
    '.......KbbbbbPPPPPPlbbbbK..KqppK',
    '.......KbbbbbblslllbbbbsKK.KppPK',
    '........KbbbbbbKKbbbbbbqqqKqppK.',
    '........KbbbbssKKsbbbbsppppppPK.',
    '.........KbbbKK..KKbbbKKPpppPK..',
    '.........KbbbK....KbbbK.KKPPK...',
    '........KssKssK..KssKssK..KK....',
  ],
};

// Mega Mewtwo X.
export const megaMewtwoX: Sprite = {
  palette: { K: '#1d1428', b: '#c8c4d8', l: '#ecebf4', s: '#8f8aa8', p: '#7d4fc0', q: '#a87ae0', P: '#5d3a8a', e: '#8a3ab8', X: '#41a6f6' },
  rows: [
    '........KllK........KlsK........',
    '.........KbbK......KlbK.........',
    '.........KbKbKKKKKKlKbKK........',
    '..........KbKblllllKbbblK.......',
    '...........KbbbbbbbbbbbbbK......',
    '..........KlsbbbbbsbbsbbbK......',
    '..........KbPPbbbsPPbKKbbbK.....',
    '..........KbbXKbbKXlbKKbbbK.....',
    '..........KbbXXbbXXbsK.KbbbK....',
    '...........KbblsbblsK..KbbsK....',
    '............KsbssssK..KlbsK.....',
    '............KKKblKKK.KlbbK......',
    '...........KlllbbbllKKbbsK......',
    '..........KlbbbbbbbbblbsK.......',
    '........KKlbbbbbbbbbbbbK.....K..',
    '.......KllbbbbbbbbbbbbbbK...KqK.',
    '......KlbbsbbsssssbbsbbbbK.KqppK',
    '...KKKlbssKKsqqqqqqsKKsbbbKPpppp',
    '..KlllbbKKKKqpppppppKKKKbbbllppp',
    '..KbbbbbKlllpppppppplllKbbbbbppp',
    '..KbbbbbKbbbppppppppbbbKbbbbbppp',
    '..Kssssbbbbbppppppppbbbbsssssppp',
    '...KKKKKbbbbpppppppPbbbbKKKKqppp',
    '.......KbbbbbPPPPPPlbbbbKKKqpppp',
    '.......KbbbbbblslllbbbbsqqKppppP',
    '........KbbbbbbKKbbbbbbqpppppppK',
    '........KbbbbssKKsbbbbspppppppPK',
    '.........KbbbKK..KKbbbPppppppPK.',
    '.........KbbbK....KbbbKKPpppPK..',
    '........KssKssK..KssKssKKKPPK...',
  ],
};

// Mega Mewtwo Y.
export const megaMewtwoY: Sprite = {
  palette: { K: '#1d1428', b: '#e4dcf0', l: '#f4eefc', s: '#a898c0', p: '#a874d8', q: '#c08ae8', P: '#5d3a8a', e: '#c040a8', X: '#41a6f6' },
  rows: [
    '................................',
    '............K......K............',
    '...........KlKKKKKKlK...........',
    '...........KbblllllbbKK.........',
    '...........KbbbbbbbbbblKK.......',
    '...........KsbbbbbsbbbbblK......',
    '..........KlPPbbbsPPbsbbbbK.....',
    '..........KbbeKbbKelsKKbbbbK....',
    '...........KbeebbeebK..KbbbK....',
    '...........KbblsbblsK...KbbbK...',
    '............KsbssssK....KbbbK...',
    '.............KKblKK......KsqsK..',
    '............KllbbblK......KpK...',
    '...........KlbbbbbbbK......KpK..',
    '..........KlbbbbbbbbbK.....KpK..',
    '.........KlbbbbbbbbbbbK.....KpK.',
    '........KlsKssssssssKbbK...KqKPK',
    '.......KlsK.KqqqqqqK.KbbK...KpK.',
    '......KlsKKKqpppppppKKKbbK..KpK.',
    '....KKssKKllppppppppllKKsbKKKpK.',
    '...KslKKKlbbppppppppbbbKKKssKKpK',
    '....KKsKKbbbppppppppbbbKKsKK.KpK',
    '......K.KbbbpppppppPbbbK.K..KqpP',
    '........KbbbbPPPPPPlbbbK...KqppK',
    '........KbbbbblKKllbbbbqKK.KppPK',
    '........KbbbbbsKKbbbbbsppqKqppK.',
    '.........KbbbsK..KbbbbPppppppPK.',
    '.........KbbbK....KbbbKKPpppPK..',
    '.........KbbbK....KbbbK.KKPPK...',
    '........KssKssK..KssKssK..KK....',
  ],
};

// Rayquaza, coiled.
export const rayquaza: Sprite = {
  palette: { K: '#0b1a12', g: '#3aa860', l: '#6fd08a', d: '#236b3c', y: '#ffd34a', w: '#f4f4f4' },
  rows: [
    '....KyylKK............KKlyyK....',
    '.....KlgglK...KKKK...KllgdK.....',
    '......KggggKKKllllKKKlggdK......',
    '.......KdggglldddggllgddK.......',
    '........KKggdgyyyydggdKK........',
    '..........KgyyglllyygK..........',
    '......KKKKKggdgggdglgKKKKK......',
    '.....KyddlKggyKggKyggKdddyK.....',
    '......KKKKdggglggglgddKKKK......',
    '..........KKgydddgydKK..........',
    '............KgyyyygK............',
    '...........KlggllldK............',
    '..........KdyggggdK.............',
    '.........KlyyyggdK...KK.........',
    '........KlggylddK...KdwK........',
    '.......KlwggddKK...KdKK.........',
    '......KlggggKK......K...........',
    '......KdygggK...................',
    '.....KlyyyggKKKKKKKKK...........',
    '......KgylgggllllllllK..........',
    '.......KgggggdygggggggKK........',
    '........KggggyyyggggdyglK.......',
    '.........KdgggylggggyyyggK......',
    '..........KKddddddddgylgggK.....',
    '..........KKKKKKKKKKKgggggdK....',
    '.......KKKlllllllllllgdyddK.....',
    '......KlllggggdyggggggyyyK......',
    '.....KlgdyggggyyyggggggyK.......',
    '....KlggyyyggggylgggggdK........',
    '.....KdddyddddddddddddK.........',
  ],
};

// Mega Rayquaza.
export const megaRayquaza: Sprite = {
  palette: { K: '#0b1a12', g: '#247a48', l: '#3aa860', d: '#134a2a', y: '#ffe066', w: '#f4f4f4' },
  rows: [
    '....KyylKK............KKlyyK....',
    '.....KlgglK...KKKK...KllgdK.....',
    '......KggggKKKllllKKKlggdK......',
    '.......KdggglldddggllgddK.......',
    '........KKggdgyyyydggdKK........',
    '..........KgyyglllyygK..........',
    '......KKKKKggdgggdglgKKKKK......',
    '.....KyddlyggyKggKyggydddyK.....',
    '......KKKydggglggglgddyKKK......',
    '.......KyKKKgydddgydKKKyK.......',
    '......KyK...KgyyyygK...KyK......',
    '.....KyK...KlgKKKKdK....KyK.....',
    '....KyK...KdygglldK......KyK....',
    '....KyK..KlyyyggdK...KK..KyK....',
    '...KyK..KlggylddK...KdwK..KyK...',
    '...KyK.KlwggddKK...KdKK...KyK...',
    '...KyKKlggggKK......K.....KyK...',
    '...KyKKdygggK.............KyyK..',
    '..KyKKlyyyggKKKKKKKKK......KyK..',
    '..KyK.KgylgggllllllllK.....KyK..',
    '..KyK..KgggggdygggggggKK...KyK..',
    '...KyK..KggggyyyggggdyglK.KyK...',
    '...KyK...KdgggylggggyyyggKKyK...',
    '...KyK....KKddddddddgylgggKyK...',
    '....KyK...KKKKKKKKKKKgggggdK....',
    '....KyKKKKlllllllllllgdyddyK....',
    '.....KKlllggggdyggggggyyyKK.....',
    '.....KlgdyggggyyyggggggyK.......',
    '....KlggyyyggggylgggggdK........',
    '.....KdddyddddddddddddK.........',
  ],
};

/* Gengar is drawn at 64 × 60, with shading. */

// Gengar: round, spiky, red eyes and a wide grin.
export const gengar: Sprite = {
  palette: { A: '#10111d', B: '#56328f', C: '#b48ae8', D: '#7d4fc0', E: '#24123e', F: '#ff8a8a', G: '#a8202e', H: '#e43b44', I: '#4a0c14', J: '#241018', K: '#c7d3e8', L: '#b8446e', M: '#ffb0c8', N: '#f4f4f4' },
  rows: [
    '.........A............................................A.........',
    '........ABA..........................................ABA........',
    '.........ACAA......................................AABA.........',
    '.........ACCBA....................................ACBBA.........',
    '.........ACDDBA............A........A............ACBBBA.........',
    '..........ADDDCAA.........ABA......ABA.........AACCBBA..........',
    '..........ACDDDCBA.......ACBBA....ACBBA.......ACCCBBBA..........',
    '...........ADDDDDCAA.....ACDBA...ACCBBA.....AACCDDBBA...........',
    '...........ACDDDDDCBA....ACDDBA..ACDBBA....ACCCDDBBBA...........',
    '............ADDDDDDDBA...ABBBBBAABBBDBA...ACCDDDDBBA............',
    '............ACDDDDDDDCAAABBBBBBBEBBBBBBAAACCDDDDDBBA............',
    '............ACDDDDDDDBBBABBEEEEEEEEEEBBABCCDDDDDBBBA............',
    '.............ADDDDDBBBBBEEECDDDDDDDDDEEEBBBDDDDDBBA.............',
    '.............ACDDBBBBBEECDDDDDDDDDDDDDDDEEBBBDDBBBA.............',
    '..............ADBBBBEECDDDDDDDDDDDDDDDDDDDEEBBDBBA..............',
    '..............ABBBEECDDDDDDDDDDDDDDDDDDDDDDDEEBBBA..............',
    '...............ABECDDDDDDDDDDDDDDDDDDDDDDDDDDDEBA...............',
    '...............AECDDDDDDDDDDDDDDDDDDDDDDDDDDDDDEA...............',
    '..............ACCDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDBA..............',
    '.............ACCDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDBBA.............',
    '.............ACDDDBDDDDDDDDDDDDDDDDDDDDDDDDBDDDDDBA.............',
    '.A..........ACCDDBEEEBDDDDDDDDDDDDDDDDDDBBBEEEDDDBBA..........A.',
    'ABAA........ACDDDBBFBEEEDDDDDDDDDDDDDDBBEEEBGDDDDDBA........AABA',
    '.ABCAA.....ACCDDDBBFFFFBEEEDDDDDDDDBBEEEBFFGGCDDDDBBA.....AABBA.',
    '..ADCCAA...ACDDDDBBFHHHFFBBEDDDDDDBBEBBFFFGGGCDDDDDBA...AABBBA..',
    '...ADDCCAAACCDDDDDBFHHHHHFFGDDDDDBBBFFFFHHGGCCDDDDDBBAAACCBBA...',
    '...ABDDDCBACDDDDDDBBHHHHHHHGGDDDDBBFFHHHHHGGCDDDDDDBBACCCBBBA...',
    '....ABDDDBBEDDDDDDBBGHHHHAAGGCDDDBBFHAAHHGGGCDDDDDDBECCDBBBA....',
    '.....ADDDBBEDDDDDDDDGGGGGAIGCCDDDDBFHIAGGGGGCDDDDDDBECDBBBA.....',
    '......ADBBBEDDDDDDDDCCGGGGGGCDDDDDBBGGGGGGCCCDDDDDDBECDBBA......',
    '......ABBBABBDDDDDDDDDCCCCGGCDDDDDDDGGCCCCCDDDDDDBBBECBBBA......',
    '.......ABBABBBBDDDDDDDDDDDCCCDDDDDDDCCCDDDDDDDDBBBBBBABBA.......',
    '........ABABEEBDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDBBBBEEBABA........',
    '.........ACECDEEBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBEECDEBA.........',
    '........ACCDDDDEBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBEDDDDDBA........',
    '.......ACCDDDDDBEJKKKKKKKKKKKKKKKKKKKKKKKKKKKKJECDDDDDDBA.......',
    '....AAACCDDDDDBBEBJKKKKKKKKKKKKKKKKKKKKKKKKKKJBEDDDDDDDBBAAA....',
    '...ABBBEDDDDDBBECBJJJJKJJJKJJJKJJJKJJJKJJJKJJJBBEDDDDDDDEBBBA...',
    '..ABBBECDDDDBBEECBBJJJJJJJJJJJJJJJJJJJJJJJJJJCCDEEDDDDDDDEBBBA..',
    '...AAECDDDBBBECCCDBJJJJJJJJJJJJJJJJJJJJJJJJJJCDDCBEBDDDDDDEAA...',
    '...ACCDDDBBBECCDDDBBJJJJJJJJJJJJJJJJJJJJJJJJCCDDBBBEBDDDDDDBA...',
    '..ACCDDDBBEAAADDDDDBJJJJJJJJJJJJJJJJJJJJJJJJCDDDBBAAAEDDDDDBBA..',
    '..ABDDBBBEBA.ABDDDDDCJJJJLMMMMMMMMMLLLJJJJJCCDDBBBA.ABEBDDBBBA..',
    '...ABBBBBAA...ABDDDDDCCJJJLLLLLLLLLLLJJJJCCCDDBBBA...AABBBBBA...',
    '....ABBAA......ABDDDDDDCCCJLLLLLLLLLJCCCCCDDDBBBA......AABBA....',
    '.....BAB........ABBDDDDDDDCCCCJJJJCCCCDDDDDBBBBA........BAB.....',
    '.................ABBBDDDDDDDDDCCCCCDDDDDDBBBBBA.................',
    '..................AABBBDDDDDDDDDDDDDDDDBBBBBAA..................',
    '..................AAAAEEBBDDDDDDDDDDBBBBEEAAAA..................',
    '.................ACCCCCCEEEBBBBBBBBBBEEECCCCCBA.................',
    '................ACCDDDDDCCBEBBBBBBBBECCCCDDDDDBA................',
    '...............ACCDDDDDDDDBBAAAAAAAACCDDDDDDDDBBA...............',
    '...............ACDDDDDDDDDBBA......ACDDDDDDDDDBBA...............',
    '...............ACDDDDDDDDDBBA......ACDDDDDDDDDBBA...............',
    '...............ABDDDDDDDDBBBA......ABDDDDDDDDBBBA...............',
    '................ABBBBBBBBBBA........ABBBBBBBBBBA................',
    '.................ABBBBBBBBA..........ABBBBBBBBA.................',
    '..................NAANAANA............ANAANAAN..................',
    '................................................................',
    '................................................................',
  ],
};

// Mega Gengar: darker, a third eye, sinking into a shadow portal.
export const megaGengar: Sprite = {
  palette: { A: '#10111d', B: '#3f2466', C: '#9a74d8', D: '#5d3a8a', E: '#1a0c2e', F: '#ff8a8a', G: '#a8202e', H: '#e43b44', I: '#ffd34a', J: '#24123e', K: '#4a0c14', L: '#241018', M: '#c7d3e8', N: '#b8446e', O: '#ffb0c8', P: '#3a2a5a', Q: '#1d1430', R: '#120c20' },
  rows: [
    '.........A.....................AA.....................A.........',
    '........ABA...................ABBA...................ABA........',
    '.........ACAA.................ABBA.................AABA.........',
    '.........ACCBA................ACBA................ACBBA.........',
    '.........ACDDBA............A.ACCBBA.A............ACBBBA.........',
    '..........ADDDCAA.........ABAACDBBAABA.........AACCBBA..........',
    '..........ACDDDCBA.......ACBBACDDBACBBA.......ACCCBBBA..........',
    '...........ADDDDDCAA.....ACBBECDDBECBBA.....AACCDDBBA...........',
    '...A.......ACDDDDDCBA....ACBBEDDDBECBBA....ACCCDDBBBA.......A...',
    '..ABA.......ADDDDDDDBA...ABBBEBBBBECDBA...ACCDDDDBBA.......ABA..',
    '...ACAA.....ACDDDDDDDCAAABBBEBBBBBBEBBBAAACCDDDDDBBA.....AABA...',
    '...ABCBA....ACDDDDDDDDCBABBBAAAAAAABBBBACCCDDDDDBBBA...AABBA....',
    '....ADDCAA...ADDDDDDBBBBBAAEBBFFGGCEEAABBBDDDDDDBBA...ACBBBA....',
    '.....ADDCCAA.ACDDDDBBBBBECCBBBFHHGCDDCCEBBBDDDDBBBA.AACCBBA.....',
    '.....ACDDDCBA.ADDBBBBEEECDDBBFFHHGGDDDDDEEEBBDDBBA.ACCCBBBA.....',
    '......ADDDDDBAACBBBBECDDDDDDBFHIIGGCDDDDDDDEBBBBBAACCDBBBA......',
    '......ABDDDDBBAABBEECDDDDDDDBBGGGGCCDDDDDDDDEEBBAACCDDBBA.......',
    '.......ADDDBBBAABECDDDDDDDDDDDGGGGCDDDDDDDDDDDEBAACDDBBBA.......',
    '........ADDBBA.AECDDDDDDDDDDDDCCCCCDDDDDDDDDDDDEA.ADDBBA........',
    '........ACDBBAACCDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDBAACBBBA........',
    '.........ADBBACCDDBDDDDDDDDDDDDDDDDDDDDDDDDBDDDDDBABBBA.........',
    '.A.......ABBBECDDBJJJBDDDDDDDDDDDDDDDDDDBBBJJJDDDBEBBA........A.',
    'ABAA......ABACDDDBBFBJJJDDDDDDDDDDDDDDBBJJJBGDDDDDBABA......AABA',
    '.ABCAA.....ACCDDDBBFFFFBJJJDDDDDDDDBBJJJBFFGGCDDDDBBA.....AABBA.',
    '..ADCCAA...ACDDDDBBFHHHFFBBJDDDDDDBBJBBFFFGGGCDDDDDBA...AABBBA..',
    '...ADDCCAAACCDDDDDBFHHHHHFFGDDDDDBBBFFFFHHGGCCDDDDDBBAAACCBBA...',
    '...ABDDDCBACDDDDDDBBHHHHHHHGGDDDDBBFFHHHHHGGCDDDDDDBBACCCBBBA...',
    '....ABDDDBBEDDDDDDBBGHHHHAAGGCDDDBBFHAAHHGGGCDDDDDDBECCDBBBA....',
    '.....ADDDBBEDDDDDDDDGGGGGAKGCCDDDDBFHKAGGGGGCDDDDDDBECDBBBA.....',
    '......ADBBBEDDDDDDDDCCGGGGGGCDDDDDBBGGGGGGCCCDDDDDDBECDBBA......',
    '......ABBBABBDDDDDDDDDCCCCGGCDDDDDDDGGCCCCCDDDDDDBBBECBBBA......',
    '.......ABBABBBBDDDDDDDDDDDCCCDDDDDDDCCCDDDDDDDDBBBBBBABBA.......',
    '........ABABEEBDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDBBBBEEBABA........',
    '.........ACECDEEBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBEECDEBA.........',
    '........ACCDDDDEBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBEDDDDDBA........',
    '.......ACCDDDDDBELMMMMMMMMMMMMMMMMMMMMMMMMMMMMLECDDDDDDBA.......',
    '....AAACCDDDDDBBEBLMMMMMMMMMMMMMMMMMMMMMMMMMMLBEDDDDDDDBBAAA....',
    '...ABBBEDDDDDBBECBLLLLMLLLMLLLMLLLMLLLMLLLMLLLBBEDDDDDDDEBBBA...',
    '..ABBBECDDDDBBEECBBLLLLLLLLLLLLLLLLLLLLLLLLLLCCDEEDDDDDDDEBBBA..',
    '...AAECDDDBBBECCCDBLLLLLLLLLLLLLLLLLLLLLLLLLLCDDCBEBDDDDDDEAA...',
    '...ACCDDDBBBEBCDDDBBLLLLLLLLLLLLLLLLLLLLLLLLCCDDBBBEBDDDDDDBA...',
    '..ACCDDDBBEAAABDDDDBLLLLLLLLLLLLLLLLLLLLLLLLCDDBBBAAAEDDDDDBBA..',
    '..ABDDBBBEBA..ABDDDDCLLLLNOOOOOOOOONNNLLLLLCCDBBBA..ABEBDDBBBA..',
    '...ABBBBBAA....ABDDDDCCLLLNNNNNNNNNNNLLLLCCCDBBBA....AABBBBBA...',
    '....ABBAA.......ABBDDDDCCCLNNNNNNNNNLCCCCCDBBBBA.......AABBA....',
    '.....BAB.........ABBDDDDDDCCCCLLLLCCCCDDDDBBBBA.........BAB.....',
    '..................AABBBDDDDDDDCCCCCDDDDBBBBBAA..................',
    '....................ABBBBBDDDDDDDDDDBBBBBBBA....................',
    '.....................AAABBBBBBBBBBBBBBBBAAA.....................',
    '....................AAAAAAAEEEEEEEEEEAAAAAAA....................',
    '............AAAAAAAAPPPPPPPPPPPPPPPPPPPPPPPPAAAAAAAA............',
    '........AAAAPPPPPPPPPQQQQQQQQQQQQQQQQQQQQQQQPPPPPPPPAAAA........',
    '.....AAAPPPPPQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQPPPPAAA.....',
    '....APPPPQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQPPRA....',
    '...APPQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQRRA...',
    '...ARRRQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQRRRRRA...',
    '....ARRRRRRQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQRRRRRRRRA....',
    '.....AAARRRRRRRRRRRQQQQQQQQQQQQQQQQQQQQQQQQRRRRRRRRRRRRRAAA.....',
    '........AAAARRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRAAAA........',
    '............AAAAAAAARRRRRRRRRRRRRRRRRRRRRRRRAAAAAAAA............',
  ],
};

// A Poké Ball.
export const pokeball: Sprite = {
  palette: { A: '#10111d', B: '#ff8a6a', C: '#e43b44', D: '#b13e53', E: '#ffffff', F: '#1d2030', G: '#c7d3e8', H: '#f4f4f4' },
  rows: [
    '................................',
    '................................',
    '............AAAAAAAA............',
    '..........AABBBBBBBBAA..........',
    '........AABBBCCCCCCCBBAA........',
    '.......ABBBCCCCCCCCCCCBDA.......',
    '......ABBCCCCCCCCCCCCCCCDA......',
    '.....ABBCEECCCCCCCCCCCCCCDA.....',
    '....ABBCECCCCCCCCCCCCCCCCCDA....',
    '...ABBCCECCCCCCCCCCCCCCCCCDDA...',
    '...ABCCCCCCCCDDDDCCCCCCCCCCDA...',
    '..ABBCCCCCCDDDDDDDDCCCCCCCCDDA..',
    '..ABCCCCCCDDDDFFFFDCCCCCCCCCDA..',
    '.ADDDDDDDDDDFFFFFFFFDDDDDDDDDDA.',
    '.ADDDDDDDDDDFFGGGGFFDDDDDDDDDDA.',
    '.AFFFFFFFFFFFGGHHGGFFFFFFFFFFFA.',
    '.AFFFFFFFFFFFGHHHHGFFFFFFFFFFFA.',
    '.AFFFFFFFFFFFGHHHHGFFFFFFFFFFFA.',
    '.AEEEEEEEEGFFGGHHGGFFEEEEEEEGGA.',
    '.AEHHHHHHHGGFFGGGGFFEEHHHHHHGGA.',
    '.AEHHHHHHHHHFFFFFFFFEHHHHHHGGGA.',
    '..AHHHHHHHHHEEFFFFEEEHHHHHHGGA..',
    '..AEHHHHHHHHHHEEEEEHHHHHHHGGGA..',
    '...AHHHHHHHHHHHHHHHHHHHHHHGGA...',
    '...AGHHHHHHHHHHHHHHHHHHHHGGGA...',
    '....AGHHHHHHHHHHHHHHHHHHGGGA....',
    '.....AGHHHHHHHHHHHHHHHHGGGA.....',
    '......AGGHHHHHHHHHHHHGGGGA......',
    '.......AGGGHHHHHHHHGGGGGA.......',
    '........AAGGGGGGGGGGGGAA........',
    '..........AAGGGGGGGGAA..........',
    '............AAAAAAAA............',
  ],
};


// A Master Ball: purple, pink bumps, an M.
export const masterball: Sprite = {
  palette: { A: '#10111d', B: '#b48ae8', C: '#7d4fc0', D: '#56328f', E: '#ff9ec0', F: '#b13e6e', G: '#e85a8a', H: '#ffffff', I: '#f4f4f4', J: '#1d2030', K: '#c7d3e8' },
  rows: [
    '................................',
    '................................',
    '............AAAAAAAA............',
    '..........AABBBBBBBBAA..........',
    '........AABBBCCCCCCCBDAA........',
    '.......ADDBCCCCCCCCCDDDDA.......',
    '......AEEFCCCCCCCCCDDDEEFA......',
    '.....AEEGHHCCCICCCIDDEEGGFA.....',
    '....AEEGHFFBCCIICIIDDEGGGFFA....',
    '...ADEGGHFFBCCICICIDDEGGGFFDA...',
    '...ADFFFFFFBCDIDDCICDFFFFFFDA...',
    '..ABBBFFFFBDDDDDDDDCCBFFFFBDDA..',
    '..ABCCBBBBDDDDJJJJDCCCBBBBBCDA..',
    '.ADDDDDDDDDDJJJJJJJJDDDDDDDDDDA.',
    '.ADDDDDDDDDDJJKKKKJJDDDDDDDDDDA.',
    '.AJJJJJJJJJJJKKIIKKJJJJJJJJJJJA.',
    '.AJJJJJJJJJJJKIIIIKJJJJJJJJJJJA.',
    '.AJJJJJJJJJJJKIIIIKJJJJJJJJJJJA.',
    '.AHHHHHHHHKJJKKIIKKJJHHHHHHHKKA.',
    '.AHIIIIIIIKKJJKKKKJJHHIIIIIIKKA.',
    '.AHIIIIIIIIIJJJJJJJJHIIIIIIKKKA.',
    '..AIIIIIIIIIHHJJJJHHHIIIIIIKKA..',
    '..AHIIIIIIIIIIHHHHHIIIIIIIKKKA..',
    '...AIIIIIIIIIIIIIIIIIIIIIIKKA...',
    '...AKIIIIIIIIIIIIIIIIIIIIKKKA...',
    '....AKIIIIIIIIIIIIIIIIIIKKKA....',
    '.....AKIIIIIIIIIIIIIIIIKKKA.....',
    '......AKKIIIIIIIIIIIIKKKKA......',
    '.......AKKKIIIIIIIIKKKKKA.......',
    '........AAKKKKKKKKKKKKAA........',
    '..........AAKKKKKKKKAA..........',
    '............AAAAAAAA............',
  ],
};

// An Ultra Ball: black with a yellow H.
export const ultraball: Sprite = {
  palette: { A: '#10111d', B: '#565e80', C: '#2f3344', D: '#1d2030', E: '#d8a040', F: '#fff1c9', G: '#ffcd75', H: '#ffffff', I: '#c7d3e8', J: '#f4f4f4' },
  rows: [
    '................................',
    '................................',
    '............AAAAAAAA............',
    '..........AABBBBBBBBAA..........',
    '........AABBBCCCCCCCDDAA........',
    '.......AEEBCCCCCCCCCDDFEA.......',
    '......AFEEBCCCCCCCCCDDFGEA......',
    '.....AFFEHHCCCCCCCCCDDFGGEA.....',
    '....AFFGHEBCCCCCCCCCDDFGGEEA....',
    '...ADFGGHEBCCCCCCCCCDDFGGEEDA...',
    '...ADFGGEEBCCDDDDCCCDDFGGEEDA...',
    '..ADDFGGEEBDDDDDDDDCDDFGGEEDDA..',
    '..ADDFGGEEDDDDDDDDDCDDFGGEEBDA..',
    '.ADDDEEEEEDDDDDDDDDDDDEEEEEDDDA.',
    '.ADDDEEEEEDDDDIIIIDDDDEEEEEDDDA.',
    '.ADDDDDDDDDDDIIJJIIDDDDDDDDDDDA.',
    '.ADDDDDDDDDDDIJJJJIDDDDDDDDDDDA.',
    '.ADDDDDDDDDDDIJJJJIDDDDDDDDDDDA.',
    '.AHHHHHHHHIDDIIJJIIDDHHHHHHHIIA.',
    '.AHJJJJJJJIIDDIIIIDDHHJJJJJJIIA.',
    '.AHJJJJJJJJJDDDDDDDDHJJJJJJIIIA.',
    '..AJJJJJJJJJHHDDDDHHHJJJJJJIIA..',
    '..AHJJJJJJJJJJHHHHHJJJJJJJIIIA..',
    '...AJJJJJJJJJJJJJJJJJJJJJJIIA...',
    '...AIJJJJJJJJJJJJJJJJJJJJIIIA...',
    '....AIJJJJJJJJJJJJJJJJJJIIIA....',
    '.....AIJJJJJJJJJJJJJJJJIIIA.....',
    '......AIIJJJJJJJJJJJJIIIIA......',
    '.......AIIIJJJJJJJJIIIIIA.......',
    '........AAIIIIIIIIIIIIAA........',
    '..........AAIIIIIIIIAA..........',
    '............AAAAAAAA............',
  ],
};

// A Great Ball: blue with red stripes.
export const greatball: Sprite = {
  palette: { A: '#10111d', B: '#7ab8f5', C: '#3b7ddd', D: '#2c5bb0', E: '#b13e53', F: '#ff8a6a', G: '#e43b44', H: '#ffffff', I: '#1d2030', J: '#c7d3e8', K: '#f4f4f4' },
  rows: [
    '................................',
    '................................',
    '............AAAAAAAA............',
    '..........AABBBBBBBBAA..........',
    '........AABBBCCCCCCCDDAA........',
    '.......AEEBCCCCCCCCCCDFEA.......',
    '......AEEBBCCCCCCCCCCDDGEA......',
    '.....AEEEHHCCCCCCCCCCCDFGEA.....',
    '....AFEEHBCCCCCCCCCCCCDDGGEA....',
    '...AFEEEHCCCCCCCCCCCCCCDFGEEA...',
    '...AFEEBBCCCCDDDDCCCCCCDDGEEA...',
    '..AEEEEBCCCDDDDDDDDCCCCCDEEEEA..',
    '..ABEEBBCCDDDDIIIIDCCCCCCBEBDA..',
    '.ADDDDDDDDDDIIIIIIIIDDDDDDDDDDA.',
    '.ADDDDDDDDDDIIJJJJIIDDDDDDDDDDA.',
    '.AIIIIIIIIIIIJJKKJJIIIIIIIIIIIA.',
    '.AIIIIIIIIIIIJKKKKJIIIIIIIIIIIA.',
    '.AIIIIIIIIIIIJKKKKJIIIIIIIIIIIA.',
    '.AHHHHHHHHJIIJJKKJJIIHHHHHHHJJA.',
    '.AHKKKKKKKJJIIJJJJIIHHKKKKKKJJA.',
    '.AHKKKKKKKKKIIIIIIIIHKKKKKKJJJA.',
    '..AKKKKKKKKKHHIIIIHHHKKKKKKJJA..',
    '..AHKKKKKKKKKKHHHHHKKKKKKKJJJA..',
    '...AKKKKKKKKKKKKKKKKKKKKKKJJA...',
    '...AJKKKKKKKKKKKKKKKKKKKKJJJA...',
    '....AJKKKKKKKKKKKKKKKKKKJJJA....',
    '.....AJKKKKKKKKKKKKKKKKJJJA.....',
    '......AJJKKKKKKKKKKKKJJJJA......',
    '.......AJJJKKKKKKKKJJJJJA.......',
    '........AAJJJJJJJJJJJJAA........',
    '..........AAJJJJJJJJAA..........',
    '............AAAAAAAA............',
  ],
};

// The trainer bag the inventory lives in.
export const bag: Sprite = {
  palette: { A: '#10111d', B: '#8a5428', C: '#4a2a14', D: '#6a3e1e', E: '#ff8a6a', F: '#5d1a2a', G: '#b13e53', H: '#e43b44', I: '#c7d3e8', J: '#1d2030', K: '#6a4a14', L: '#ffcd75', M: '#d8a040', N: '#e0a060', O: '#b8743a' },
  rows: [
    '................................................',
    '..............AAAAAAAAAAAAAAAAAAAA..............',
    '.............ABBBBBBBBBBBBBBBBBBBCA.............',
    '............ABBDDDDDDDDDDDDDDDDDDCCA............',
    '............ABDDCCCCCCCCCCCCCCDDDCCA............',
    '............ABDCCCCCCCCCCCCCCCCDDDCA............',
    '...........ABBCCCAAAAAAAAAAAAAADDDCCA...........',
    '...........ABDCCA..............ADDCCA...........',
    '...........ABDCCA..............ABDCCA...........',
    '...........ACCCCA..............ACCCCA...........',
    '.....AAAAAAACCCCAAAAAAAAAAAAAAAACCCCAAAAAAA.....',
    '....AEEEEEEEFFFFEEEEEEEEEEEEEEEEFFFFEEEEEGGA....',
    '....AEHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHGGA....',
    '....AEHHHHHHHHHHHHHHHGGGGHHHHHHHHHHHHHHHHGGA....',
    '....AEHHHHHHHHHHHHHHGGGGGGHHHHHHHHHHHHHHHHGA....',
    '...AEEHHHHHHHHHHHHHGGGIIIIGHHHHHHHHHHHHHHHGGA...',
    '...AEHHHHHHHHHHHHHGGGIIIIIIHHHHHHHHHHHHHHHGGA...',
    '...AEHHHHHHHHHHHHHGGJJJJJJJJHHHHHHHHHHHHHHGGA...',
    '..ABFHHHHHHHHHHHHHHGJJJJJJJJEHHHHHHHHHHHHHGFBA..',
    '..ABFHHHHHHHHHHHHHHHGIIIIIIEEHHHHHHHHHHHHHGFBA..',
    '..ABFHHHHHHHHHHHHHHHHEIIIIEEHHHHHHHHHHHHHHGFBA..',
    '..ABFHHHHHHHHHHHHHHHHHEEEEEHHHHHHHHHHHHHHHGFBA..',
    '..ABFHHHHHHHHHHHHHHGGGGGGGGHHHHHHHHHHHHHHHHFBA..',
    '..AFEHHHHHHHHHHHHHGGGGGGGGGHHHHHHHHHHHHHHHHGFA..',
    '..AEHHHHHHHHHHHHHHGGKKKKKKKKHHHHHHHHHHHHHHHGGA..',
    '..AGGHHHHHHHHHHHHHGGKLLLLLMKEHHHHHHHHHHHHGGGGA..',
    '..AFFFGGGGHHHHHHHHGGKLLLLLMKEHHHHHHHGGGGGGFFFA..',
    '..ANNNFFFFFGGGGHHHGGKLLLLLMKEHHGGGGGGFFFFFNBBA..',
    '..ANOONNNNNFFFFFGGGGKLLLLLMKGGGGFFFFFNNNNNNBBA..',
    '..ANOOOOOOONNNNNFFFFKLLLLLMKFFFFNNNNNNOOOOOBBA..',
    '..ANOOOOOOOOOOOONNBBKMMMMMMKNNNNNOOOOOOOOOOBBA..',
    '..ANOOOOOOBBBBBBBBBBKKKKKKKKBBBBBBBBOOOOOOOBBA..',
    '..ANOOOOOBBBBBBBBBBBBBBBBBBBBBBBBBBBOOOOOOOBBA..',
    '..ANOOOOOBBCCCCCCCCCCCCCCCCCCCCCCCCCCOOOOOOBBA..',
    '..ANOOOOOBBCOOOOOOOOOOOOOOOOOOOOOOOBCNOOOOOBBA..',
    '..ANOOOOOBBCOOOOOOOOOOOOOOOOOOOOOOOBCNOOOOOBBA..',
    '..ANOOOOOBBCOOOOOOOOOOOOOOOOOOOOOOOBCNOOOOOBBA..',
    '..ANOOOOOBBCOOOOOOOOOOOOOOOOOOOOOOOBCNOOOOOBBA..',
    '..ANOOOOOBBCOOOOOOOOOOOOOOOOOOOOOOOBCNOOOOOBBA..',
    '..ANOOOOOBBCOOOOOOOOOOOOOOOOOOOOOOOBCNOOOOBBBA..',
    '..ABOOOOOBBCBBBBBBBBBBBBBBBBBBBBBBBBCNOOOBBBA...',
    '...ABOOOOOOCCCCCCCCCCCCCCCCCCCCCCCCCCNOOBBBA....',
    '....ABBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBA.....',
    '.....ABBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBA......',
    '......AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA.......',
    '................................................',
  ],
};

// The trainer bag, flap up.
export const bagOpen: Sprite = {
  palette: { A: '#10111d', B: '#ff8a6a', C: '#b13e53', D: '#e43b44', E: '#1d2030', F: '#8a5428', G: '#e0a060', H: '#b8743a', I: '#4a2a14' },
  rows: [
    '................................................',
    '........AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA........',
    '.......ABBBBBBBBBBBBBBBBBBBBBBBBBBBBBBCCA.......',
    '.......ABDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDCA.......',
    '......ABBDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDCCA......',
    '......ABDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDCCA......',
    '......ABDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDCCA......',
    '.....ABBDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDCA......',
    '.....ABDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDCCA.....',
    '.....ABDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDCCA.....',
    '.....ABDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDCA.....',
    '....ACCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCA....',
    '....ACCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCA....',
    '.....AAEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEAA.....',
    '.....AFEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEFA.....',
    '....AFFEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEFFA....',
    '....AGHEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEGFA....',
    '...AGGHGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGHFA...',
    '..AGGHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHFFA..',
    '..AGHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHFFA..',
    '..AGHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHFFA..',
    '..AGHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHFFA..',
    '..AGHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHFFA..',
    '..AGHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHFFA..',
    '..AGHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHFFA..',
    '..AGHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHFFA..',
    '..AGHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHFFA..',
    '..AGHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHFFA..',
    '..AGHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHFFA..',
    '..AGHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHFFA..',
    '..AGHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHFFA..',
    '..AGHHHHHHFFFFFFFFFFFFFFFFFFFFFFFFFFHHHHHHHFFA..',
    '..AGHHHHHFFFFFFFFFFFFFFFFFFFFFFFFFFFHHHHHHHFFA..',
    '..AGHHHHHFFIIIIIIIIIIIIIIIIIIIIIIIIIIHHHHHHFFA..',
    '..AGHHHHHFFIHHHHHHHHHHHHHHHHHHHHHHHFIGHHHHHFFA..',
    '..AGHHHHHFFIHHHHHHHHHHHHHHHHHHHHHHHFIGHHHHHFFA..',
    '..AGHHHHHFFIHHHHHHHHHHHHHHHHHHHHHHHFIGHHHHHFFA..',
    '..AGHHHHHFFIHHHHHHHHHHHHHHHHHHHHHHHFIGHHHHHFFA..',
    '..AGHHHHHFFIHHHHHHHHHHHHHHHHHHHHHHHFIGHHHHHFFA..',
    '..AGHHHHHFFIHHHHHHHHHHHHHHHHHHHHHHHFIGHHHHFFFA..',
    '..AFHHHHHFFIFFFFFFFFFFFFFFFFFFFFFFFFIGHHHFFFA...',
    '...AFHHHHHHIIIIIIIIIIIIIIIIIIIIIIIIIIGHHFFFA....',
    '....AFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFA.....',
    '.....AFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFA......',
    '......AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA.......',
    '................................................',
  ],
};

export const sprites = {
  avatar, heart, scroll, database, mail, star, cursor, megaStone, pokeball, masterball, ultraball, greatball, bag, bagOpen,
  charizard, megaX, megaY, mewtwo, megaMewtwoX, megaMewtwoY, rayquaza, megaRayquaza, gengar, megaGengar,
};
export type SpriteName = keyof typeof sprites;

/** Turn a sprite into horizontal runs of one colour, so the SVG stays small. */
export function spriteRects(sprite: Sprite) {
  const width = sprite.rows[0].length;
  const rects: { x: number; y: number; w: number; fill: string }[] = [];
  sprite.rows.forEach((row, y) => {
    if (row.length !== width) throw new Error(`Sprite row ${y} is ${row.length} wide, expected ${width}`);
    let x = 0;
    while (x < width) {
      const c = row[x];
      if (c === '.') { x++; continue; }
      const fill = sprite.palette[c];
      if (!fill) throw new Error(`Sprite colour '${c}' is not in the palette`);
      let run = 1;
      while (x + run < width && row[x + run] === c) run++;
      rects.push({ x, y, w: run, fill });
      x += run;
    }
  });
  return { width, height: sprite.rows.length, rects };
}

/** A standalone SVG string, used to make the cursor files in public/. */
export function spriteSvg(sprite: Sprite, scale = 1) {
  const { width, height, rects } = spriteRects(sprite);
  const body = rects.map((r) => `<rect x="${r.x}" y="${r.y}" width="${r.w}" height="1" fill="${r.fill}"/>`).join('');
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" width="${width * scale}" height="${height * scale}" shape-rendering="crispEdges">${body}</svg>`;
}
