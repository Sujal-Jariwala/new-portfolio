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

export const sprites = { avatar, heart, scroll, database, mail, star, cursor, megaX, charizard, megaStone };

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
