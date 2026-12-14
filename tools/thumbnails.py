"""Generates the writing thumbnails: pixel-art "level cards", 1200x630.

Run from the project root:  python3 tools/thumbnails.py
It writes every card in POSTS to src/assets/blog_assets/. To add a post, add
an entry to POSTS (file, accent colours, chip, keyword lines, tagline) with an
emblem: a function that draws on a small Grid.

Each card: a framed pixel emblem on the left, the category chip, a big pixel
keyword and a short tagline on the right, the flame logo, and a striped floor.
All text is drawn as pixels (SVGs used as <img> can't load web fonts).
"""
import random
import sys
from math import floor

W, H = 1200, 630

# The site palette.
INK, MUTED, LINE, DIM2 = '#f4f4f4', '#94b0c2', '#566c86', '#333c57'
BG, DEEP, PANEL, PANEL2, SHADOW, NAVY = '#1a1c2c', '#10111d', '#20243d', '#2b3254', '#0a0b14', '#29366f'
GOLD, GOLD_HI, ORANGE, RED, PLUM = '#ffcd75', '#ffe0a3', '#ef7d57', '#b13e53', '#5d275d'
LIME, GRASS, TEAL = '#a7f070', '#38b764', '#257179'
FLAME, AZURE, COBALT = '#73eff7', '#41a6f6', '#3b5dc9'

# ---------- a 5x7 pixel font ----------
FONT = {
    'A': ['.###.', '#...#', '#...#', '#####', '#...#', '#...#', '#...#'],
    'B': ['####.', '#...#', '#...#', '####.', '#...#', '#...#', '####.'],
    'C': ['.###.', '#...#', '#....', '#....', '#....', '#...#', '.###.'],
    'D': ['####.', '#...#', '#...#', '#...#', '#...#', '#...#', '####.'],
    'E': ['#####', '#....', '#....', '####.', '#....', '#....', '#####'],
    'F': ['#####', '#....', '#....', '####.', '#....', '#....', '#....'],
    'G': ['.###.', '#...#', '#....', '#.###', '#...#', '#...#', '.####'],
    'H': ['#...#', '#...#', '#...#', '#####', '#...#', '#...#', '#...#'],
    'I': ['#####', '..#..', '..#..', '..#..', '..#..', '..#..', '#####'],
    'J': ['..###', '...#.', '...#.', '...#.', '#..#.', '#..#.', '.##..'],
    'K': ['#...#', '#..#.', '#.#..', '##...', '#.#..', '#..#.', '#...#'],
    'L': ['#....', '#....', '#....', '#....', '#....', '#....', '#####'],
    'M': ['#...#', '##.##', '#.#.#', '#.#.#', '#...#', '#...#', '#...#'],
    'N': ['#...#', '##..#', '#.#.#', '#..##', '#...#', '#...#', '#...#'],
    'O': ['.###.', '#...#', '#...#', '#...#', '#...#', '#...#', '.###.'],
    'P': ['####.', '#...#', '#...#', '####.', '#....', '#....', '#....'],
    'Q': ['.###.', '#...#', '#...#', '#...#', '#.#.#', '#..#.', '.##.#'],
    'R': ['####.', '#...#', '#...#', '####.', '#.#..', '#..#.', '#...#'],
    'S': ['.####', '#....', '#....', '.###.', '....#', '....#', '####.'],
    'T': ['#####', '..#..', '..#..', '..#..', '..#..', '..#..', '..#..'],
    'U': ['#...#', '#...#', '#...#', '#...#', '#...#', '#...#', '.###.'],
    'V': ['#...#', '#...#', '#...#', '#...#', '#...#', '.#.#.', '..#..'],
    'W': ['#...#', '#...#', '#...#', '#.#.#', '#.#.#', '#.#.#', '.#.#.'],
    'X': ['#...#', '#...#', '.#.#.', '..#..', '.#.#.', '#...#', '#...#'],
    'Y': ['#...#', '#...#', '.#.#.', '..#..', '..#..', '..#..', '..#..'],
    'Z': ['#####', '....#', '...#.', '..#..', '.#...', '#....', '#####'],
    '+': ['.....', '..#..', '..#..', '#####', '..#..', '..#..', '.....'],
    '-': ['.....', '.....', '.....', '####.', '.....', '.....', '.....'],
    '.': ['.', '.', '.', '.', '.', '#', '#'],
    "'": ['#', '#', '.', '.', '.', '.', '.'],
    '&': ['.##..', '#..#.', '#.#..', '.#...', '#.#.#', '#..#.', '.##.#'],
    '?': ['.###.', '#...#', '....#', '...#.', '..#..', '.....', '..#..'],
    '>': ['#...', '.#..', '..#.', '...#', '..#.', '.#..', '#...'],
}


def glyph(ch, bold):
    rows = FONT[ch]
    if not bold:
        return rows
    # Bold: each pixel also fills the one to its right (chunky, like the site's display font).
    out = []
    for r in rows:
        r = r + '.'
        out.append(''.join('#' if r[i] == '#' or (i > 0 and r[i - 1] == '#') else '.' for i in range(len(r))))
    return out


def text_cells(s, bold=False):
    """Cells of a line of text in font units, and its width."""
    cells, x = [], 0
    for ch in s:
        if ch == ' ':
            x += 4 if bold else 3
            continue
        g = glyph(ch, bold)
        for y, row in enumerate(g):
            for i, c in enumerate(row):
                if c == '#':
                    cells.append((x + i, y))
        x += len(g[0]) + 1
    return cells, x - 1


# ---------- drawing ----------
def runs_path(cells):
    """Merges cells into one path of horizontal runs (in cell units)."""
    rows = {}
    for x, y in set(cells):
        rows.setdefault(y, []).append(x)
    d = []
    for y in sorted(rows):
        xs = sorted(rows[y])
        start = prev = xs[0]
        for x in xs[1:] + [None]:
            if x is not None and x == prev + 1:
                prev = x
                continue
            d.append(f'M{start} {y}h{prev - start + 1}v1h-{prev - start + 1}z')
            if x is not None:
                start = prev = x
    return ''.join(d)


def pixels(cells_by_color, ox, oy, s):
    """A group of pixel art: {color: [(x, y)]} drawn at (ox, oy), s px per cell."""
    parts = [f'<g transform="translate({ox} {oy}) scale({s})">']
    for color, cells in cells_by_color.items():
        if cells:
            parts.append(f'<path fill="{color}" d="{runs_path(cells)}"/>')
    parts.append('</g>')
    return ''.join(parts)


class Grid:
    """A small pixel canvas for the emblems."""

    def __init__(self, w, h):
        self.w, self.h, self.px = w, h, {}

    def set(self, x, y, c):
        if 0 <= x < self.w and 0 <= y < self.h:
            self.px[(x, y)] = c

    def clear(self, x, y):
        self.px.pop((x, y), None)

    def rect(self, x0, y0, x1, y1, c):
        for y in range(y0, y1 + 1):
            for x in range(x0, x1 + 1):
                self.set(x, y, c)

    def line(self, x0, y0, x1, y1, c):
        dx, dy = abs(x1 - x0), -abs(y1 - y0)
        sx, sy = (1 if x0 < x1 else -1), (1 if y0 < y1 else -1)
        err = dx + dy
        while True:
            self.set(x0, y0, c)
            if x0 == x1 and y0 == y1:
                return
            e2 = 2 * err
            if e2 >= dy:
                err += dy
                x0 += sx
            if e2 <= dx:
                err += dx
                y0 += sy

    def sprite(self, x0, y0, rows, palette):
        for y, row in enumerate(rows):
            for x, ch in enumerate(row):
                if ch in palette:
                    self.set(x0 + x, y0 + y, palette[ch])

    def by_color(self):
        out = {}
        for (x, y), c in self.px.items():
            out.setdefault(c, []).append((x, y))
        return out


# ---------- the emblems (one per post) ----------
def emblem_lsm():
    """sujaldb: a memtable flushing into ever wider levels of an LSM tree."""
    g = Grid(24, 24)

    def block(x0, y0, w, hi, mid, dk):
        g.rect(x0, y0, x0 + w - 1, y0, hi)
        g.rect(x0, y0 + 1, x0 + w - 1, y0 + 2, mid)
        g.rect(x0, y0 + 3, x0 + w - 1, y0 + 3, dk)
        # a row of "keys" inside each run
        for x in range(x0 + 1, x0 + w - 1, 2):
            g.set(x, y0 + 2, dk)

    block(8, 0, 8, INK, FLAME, AZURE)  # memtable (in memory, so blue)
    g.rect(11, 5, 12, 6, MUTED)  # flush arrow
    g.rect(9, 7, 14, 7, MUTED)
    g.rect(10, 8, 13, 8, MUTED)
    g.rect(11, 9, 12, 9, MUTED)
    for x in (6, 12):
        block(x, 11, 6, GOLD_HI, GOLD, ORANGE)  # L0
    for x in (3, 9, 15):
        block(x, 16, 6, GOLD, ORANGE, RED)  # L1
    for x in (0, 6, 12, 18):
        block(x, 21, 6, ORANGE, RED, PLUM)  # L2
    # The blocks are 6 wide with no gap: carve a 1px gap between neighbours.
    for y0, xs in ((11, (11,)), (16, (8, 14)), (21, (5, 11, 17))):
        for x in xs:
            for y in range(y0, y0 + 4):
                g.clear(x, y)
    return g


def emblem_signpost():
    """Choices: a crossroads sign, one way lit, the other dim."""
    g = Grid(24, 24)
    g.rect(11, 2, 11, 21, ORANGE)
    g.rect(12, 2, 12, 21, RED)
    g.rect(11, 1, 12, 1, GOLD)
    # right sign: lit
    g.rect(13, 4, 20, 4, GOLD_HI)
    g.rect(13, 5, 20, 7, GOLD)
    g.rect(13, 8, 20, 8, ORANGE)
    g.rect(21, 5, 21, 7, GOLD)
    g.set(21, 4, GOLD_HI)
    g.set(21, 8, ORANGE)
    g.set(22, 6, GOLD)
    g.rect(15, 6, 18, 6, ORANGE)
    # left sign: dim
    g.rect(3, 10, 10, 10, MUTED)
    g.rect(3, 11, 10, 13, LINE)
    g.rect(3, 14, 10, 14, DIM2)
    g.rect(2, 11, 2, 13, LINE)
    g.set(2, 10, MUTED)
    g.set(2, 14, DIM2)
    g.set(1, 12, LINE)
    g.rect(5, 12, 8, 12, DIM2)
    # ground
    g.rect(7, 21, 16, 21, LIME)
    g.rect(4, 22, 19, 22, GRASS)
    g.rect(1, 23, 22, 23, TEAL)
    # sparkles by the lit sign
    for x, y, c in ((22, 1, GOLD), (23, 2, GOLD_HI), (21, 2, GOLD_HI), (22, 3, GOLD), (18, 1, INK), (23, 10, GOLD)):
        g.set(x, y, c)
    return g


def emblem_tree():
    """DSA: a binary tree with a search path lit up."""
    g = Grid(25, 21)
    nodes = {'r': (10, 0), 'a': (4, 8), 'b': (16, 8), 'aa': (1, 16), 'ab': (7, 16), 'ba': (13, 16), 'bb': (19, 16)}
    lit = {'r', 'b', 'ba'}
    edges = [('r', 'a'), ('r', 'b'), ('a', 'aa'), ('a', 'ab'), ('b', 'ba'), ('b', 'bb')]
    for p, c in edges:
        (px, py), (cx, cy) = nodes[p], nodes[c]
        on = p in lit and c in lit
        g.line(px + 2, py + 5, cx + 2, cy - 1, LIME if on else LINE)
    for name, (x, y) in nodes.items():
        on = name in lit
        fill, hi, dk = (LIME, INK, GRASS) if on else (DIM2, LINE, NAVY)
        g.rect(x + 1, y, x + 3, y, hi)
        g.rect(x, y + 1, x + 4, y + 3, fill)
        g.rect(x + 1, y + 4, x + 3, y + 4, dk)
        g.set(x, y + 3, dk)
        g.set(x + 4, y + 3, dk)
        g.set(x + 1, y + 1, hi)
    return g


def emblem_cage():
    """Free will: an open cage, an empty perch, and the bird already out."""
    g = Grid(30, 26)
    cx = 9
    # hook and dome
    g.rect(cx, 0, cx, 2, MUTED)
    dome = [(8, 9, 10), (5, 13, 4), (3, 15, 5), (2, 16, 6), (1, 17, 7), (0, 18, 8)]
    prev = None
    for x0, x1, y in dome:
        if prev is None:
            g.rect(x0, y - 1, x1, y - 1, MUTED)
        else:
            g.rect(x0, y - 1, prev[0] - 1, y - 1, MUTED)
            g.rect(prev[1] + 1, y - 1, x1, y - 1, MUTED)
        prev = (x0, x1)
    g.rect(0, 8, 18, 8, MUTED)  # dome ring
    # bars
    for x in (0, 3, 6, 9, 12, 15, 18):
        g.rect(x, 9, x, 22, LINE)
        g.set(x, 9, MUTED)
    # the door is open: no bars in the doorway, door swung out to the right
    for x in (12, 15):
        for y in range(13, 22):
            g.clear(x, y)
    g.rect(12, 12, 15, 12, MUTED)  # top of the doorway
    # the door, swung open beside the cage
    g.rect(20, 12, 23, 12, MUTED)
    g.rect(20, 21, 23, 21, MUTED)
    g.rect(20, 13, 20, 20, LINE)
    g.rect(23, 13, 23, 20, LINE)
    g.rect(21, 15, 22, 15, NAVY)
    # perch (empty) and base
    g.rect(4, 17, 11, 17, ORANGE)
    g.rect(4, 18, 11, 18, RED)
    g.rect(0, 22, 18, 22, MUTED)
    g.rect(-1, 23, 19, 23, LINE)
    g.rect(1, 24, 17, 24, NAVY)
    # the bird, flying off
    bird = [
        '....WW......',
        '....WWW.....',
        '.....WWW....',
        'T....WWWW...',
        'TT.BBBBBBEB.',
        '.TBBBBBBBBBK',
        '..DBBBBBBB..',
        '....DDD.....',
    ]
    g.sprite(18, 0, bird, {'W': INK, 'B': FLAME, 'T': AZURE, 'D': AZURE, 'E': DEEP, 'K': GOLD})
    for x, y in ((16, 2), (29, 9), (27, 11)):
        g.set(x, y, FLAME)
    return g


def emblem_windows():
    """SSG + CSR: a static page behind, an interactive editor in front."""
    g = Grid(26, 24)
    # back: static page
    g.rect(0, 0, 17, 15, LINE)
    g.rect(1, 3, 16, 14, PANEL2)
    g.rect(0, 0, 17, 2, COBALT)
    for i, x in enumerate((2, 4, 6)):
        g.set(x, 1, (INK, MUTED, MUTED)[i])
    g.rect(2, 5, 9, 6, MUTED)
    for y in (8, 10, 12):
        g.rect(2, y, 15 if y != 12 else 11, y, LINE)
    # front: editor
    g.rect(8, 8, 25, 23, AZURE)
    g.rect(9, 11, 24, 22, PANEL)
    g.rect(8, 8, 25, 10, AZURE)
    g.set(10, 9, INK)
    g.set(12, 9, FLAME)
    g.set(14, 9, FLAME)
    g.rect(10, 13, 16, 13, FLAME)  # typed text
    g.rect(10, 15, 15, 15, MUTED)
    g.rect(16, 14, 16, 16, INK)  # caret
    g.rect(10, 18, 23, 18, LINE)  # an input box
    g.rect(10, 19, 10, 20, LINE)
    g.rect(23, 19, 23, 20, LINE)
    g.rect(10, 21, 23, 21, LINE)
    g.rect(11, 19, 14, 20, GOLD)  # its button-ish fill
    cursor = ['K.....', 'KK....', 'KWK...', 'KWWK..', 'KWWWK.', 'KWWWWK', 'KWWKKK', 'KK.KWK', '....KK']
    g.sprite(18, 13, cursor, {'K': DEEP, 'W': INK})
    return g


def emblem_blueprint():
    """The cache I didn't build: a chip that only exists as a blueprint."""
    g = Grid(24, 24)
    x0, y0, x1, y1 = 4, 4, 19, 19
    for x in range(x0, x1 + 1):
        for y in (y0, y1):
            if x % 3 != 2:
                g.set(x, y, MUTED)
    for y in range(y0, y1 + 1):
        for x in (x0, x1):
            if y % 3 != 2:
                g.set(x, y, MUTED)
    for p in (6, 9, 12, 15, 17):
        for d in (1, 2):
            g.set(p, y0 - d, LINE)
            g.set(p, y1 + d, LINE)
            g.set(x0 - d, p, LINE)
            g.set(x1 + d, p, LINE)
    g.set(6, 6, LINE)  # pin-1 dot
    q = ['.###.', '#...#', '....#', '...#.', '..#..', '.....', '..#..']
    g.sprite(10, 8, q, {'#': GOLD})
    # a dimension line under it, like a drawing
    g.rect(x0, 23, x1, 23, LINE)
    g.rect(x0, 22, x0, 23, MUTED)
    g.rect(x1, 22, x1, 23, MUTED)
    g.set(x0 + 1, 22, LINE)
    g.set(x1 - 1, 22, LINE)
    return g


def emblem_shield():
    """Zero trust: a locked shield with a scan line passing through it."""
    g = Grid(22, 24)
    for y in range(0, 23):
        inset = 0 if y <= 12 else round((y - 12) * 0.95)
        xa, xb = 1 + inset, 20 - inset
        if y == 0:
            xa, xb = 2, 19
        if xa > xb:
            continue
        for x in range(xa, xb + 1):
            edge = x in (xa, xb) or y == 0
            g.set(x, y, ORANGE if edge else (RED if x <= 10 else PLUM))
    # lock
    g.rect(9, 4, 12, 4, INK)
    g.rect(8, 5, 8, 9, INK)
    g.rect(13, 5, 13, 9, MUTED)
    g.rect(7, 10, 14, 10, GOLD_HI)
    g.rect(7, 11, 14, 15, GOLD)
    g.rect(7, 16, 14, 16, ORANGE)
    g.rect(10, 12, 11, 13, DEEP)
    g.rect(10, 14, 11, 14, DEEP)
    # the scan line
    for x in range(0, 22):
        g.set(x, 19, LIME)
    return g


# ---------- the cards ----------
POSTS = [
    dict(file='building_sujaldb.svg', seed=3, accent=(GOLD, ORANGE, RED), chip='SYSTEMS', words=['SUJALDB'],
         tag='LSM-TREE IN RUST', emblem=emblem_lsm),
    dict(file='circumstances_choices.svg', seed=5, accent=(GOLD_HI, GOLD, ORANGE), chip='PHILOSOPHY', words=['CHOICES'],
         tag='NOT CIRCUMSTANCES', emblem=emblem_signpost),
    dict(file='why_dsa_matters.svg', seed=8, accent=(INK, LIME, GRASS), chip='NOTES', words=['DSA'],
         tag='STILL MATTERS', emblem=emblem_tree),
    dict(file='free_will.svg', seed=13, accent=(INK, FLAME, AZURE), chip='PHILOSOPHY', words=['FREE', 'WILL'],
         tag='CHOOSE. ANSWER.', emblem=emblem_cage),
    dict(file='hybrid_architecture.svg', seed=21, accent=(FLAME, AZURE, COBALT), chip='FRONTEND', words=['SSG', '+ CSR'],
         tag='ONE ASTRO APP', emblem=emblem_windows),
    dict(file='client_state_cache.svg', seed=34, accent=(INK, MUTED, LINE), chip='FRONTEND', words=['CACHE'], strike=True,
         tag="I DIDN'T BUILD", emblem=emblem_blueprint),
    dict(file='zero_trust_pipeline.svg', seed=55, accent=(ORANGE, RED, PLUM), chip='SECURITY', words=['ZERO', 'TRUST'],
         tag='CLAMAV + CDR', emblem=emblem_shield),
]

# The flame logo (src/assets/logo.svg) as a pixel grid.
LOGO = [
    '..........D.....',
    '..........DD....',
    '.........DAD....',
    '.........DAAD...',
    '..D.....DAAAD...',
    '..DD....DAAAD...',
    '..DAD..DAAAAD.D.',
    '..DAD.DAACAAD.D.',
    '.DAAD.DAACCAADD.',
    '.DAAADAACWWCAAD.',
    '.DAAAAACWWWCAAD.',
    'DAACCACWWWWWCAAD',
    'DAACWCWKKKKWCAAD',
    'DAACWWKWWWWWCAAD',
    'DAACWWKWWWWWCAAD',
    'DAACWWWKKKWWCAAD',
    'DAACWWWWWWKWCAAD',
    '.DAACWWWWWKCAAD.',
    '.DAAACKKKKCAAAD.',
    '..DAAAAAAAAAAD..',
    '...DDAAAAAADD...',
    '.....DDDDDD.....',
]
LOGO_COLORS = {'D': COBALT, 'A': AZURE, 'C': FLAME, 'W': INK, 'K': DEEP}

FRAME = (72, 111, 408)  # x, y, size of the emblem frame
COL_X, COL_R = 548, 1128  # the text column


def card(p):
    hi, mid, dk = p['accent']
    rnd = random.Random(p['seed'])
    out = []
    fx, fy, fs = FRAME

    # Text layout, so stars can stay clear of it.
    chip_s, tag_s = 4, 5
    chip_cells, chip_w = text_cells(p['chip'])
    chip_box = (COL_X, 0, chip_w * chip_s + 32, 7 * chip_s + 28)
    lines = [text_cells(w, bold=True) for w in p['words']]
    tag_cells, tag_w = text_cells(p['tag'])
    gap_chip, gap_line, gap_tag = 36, 22, 34
    # The keyword is as big as fits: 13px pixels at most, within the column's
    # width, and with the text block above the signature.
    region_top, region_bottom = fy - 24, fy + fs - 22 * 3 - 34
    fixed_h = chip_box[3] + gap_chip + (len(lines) - 1) * gap_line + gap_tag + 7 * tag_s
    word_s = min(13, (COL_R - COL_X) // max(w for _, w in lines), (region_bottom - region_top - fixed_h) // (7 * len(lines)))
    block_h = fixed_h + len(lines) * 7 * word_s
    top = round(region_top + (region_bottom - region_top - block_h) / 2)
    widest = max(w for _, w in lines) * word_s

    # background
    out.append(f'''<defs>
<linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="{DEEP}"/><stop offset="0.6" stop-color="{BG}"/><stop offset="1" stop-color="{PANEL}"/></linearGradient>
<pattern id="dots" width="24" height="24" patternUnits="userSpaceOnUse"><rect x="0" y="0" width="3" height="3" fill="{NAVY}"/></pattern>
<radialGradient id="glow" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stop-color="{mid}" stop-opacity="0.32"/><stop offset="0.65" stop-color="{mid}" stop-opacity="0.08"/><stop offset="1" stop-color="{mid}" stop-opacity="0"/></radialGradient>
<pattern id="floor" width="48" height="12" patternUnits="userSpaceOnUse"><rect width="32" height="12" fill="{mid}"/><rect x="32" width="16" height="12" fill="{dk}"/></pattern>
</defs>''')
    out.append(f'<rect width="{W}" height="{H}" fill="url(#sky)"/>')
    out.append(f'<rect width="{W}" height="{H - 24}" fill="url(#dots)" opacity="0.55"/>')
    out.append(f'<circle cx="{fx + fs / 2}" cy="{fy + fs / 2}" r="360" fill="url(#glow)"/>')

    # stars, away from the frame and the text
    keep_out = [(fx - 40, fy - 40, fx + fs + 56, fy + fs + 56), (COL_X - 30, top - 30, COL_X + max(widest, 560) + 40, fy + fs + 30)]
    stars = []
    while len(stars) < 26:
        x, y = rnd.randrange(12, W - 12, 4), rnd.randrange(12, H - 60, 4)
        if any(a <= x <= c and b <= y <= d for a, b, c, d in keep_out):
            continue
        size = rnd.choice((4, 4, 4, 8))
        color = rnd.choice((LINE, LINE, MUTED, mid))
        stars.append(f'<rect x="{x}" y="{y}" width="{size}" height="{size}" fill="{color}" opacity="{rnd.choice((0.35, 0.55, 0.8))}"/>')
        if size == 8 and color != LINE:
            stars.append(f'<rect x="{x - 4}" y="{y + 2}" width="16" height="4" fill="{color}" opacity="0.35"/><rect x="{x + 2}" y="{y - 4}" width="4" height="16" fill="{color}" opacity="0.35"/>')
    out.extend(stars)

    # emblem frame: a pixel box with notched corners and a hard shadow
    n = 8
    def notched(x, y, w, h, fill, extra=''):
        return (f'<path fill="{fill}"{extra} d="M{x + n} {y}h{w - 2 * n}v{n}h{n}v{h - 2 * n}h-{n}v{n}h-{w - 2 * n}v-{n}h-{n}v-{h - 2 * n}h{n}z"/>')
    out.append(notched(fx + 16, fy + 16, fs, fs, SHADOW))
    out.append(notched(fx, fy, fs, fs, PANEL2))
    out.append(notched(fx + 8, fy + 8, fs - 16, fs - 16, DEEP))
    out.append(f'<rect x="{fx + 16}" y="{fy + 16}" width="{fs - 32}" height="{fs - 32}" fill="url(#glow)"/>')
    # little corner ticks in the accent colour
    for cx, cy, dx, dy in ((fx + 20, fy + 20, 1, 1), (fx + fs - 20, fy + 20, -1, 1), (fx + 20, fy + fs - 20, 1, -1), (fx + fs - 20, fy + fs - 20, -1, -1)):
        x = cx if dx > 0 else cx - 16
        y = cy if dy > 0 else cy - 4
        out.append(f'<rect x="{x}" y="{y}" width="16" height="4" fill="{mid}" opacity="0.7"/>')
        x = cx if dx > 0 else cx - 4
        y = cy if dy > 0 else cy - 16
        out.append(f'<rect x="{x}" y="{y}" width="4" height="16" fill="{mid}" opacity="0.7"/>')

    g = p['emblem']()
    s = floor((fs - 112) / max(g.w, g.h))
    ox = round(fx + (fs - g.w * s) / 2)
    oy = round(fy + (fs - g.h * s) / 2)
    out.append(pixels({SHADOW: list(g.px)}, ox + s, oy + s, s))  # hard pixel shadow
    out.append(pixels(g.by_color(), ox, oy, s))

    # chip
    y = top
    cw, ch = chip_box[2], chip_box[3]
    out.append(f'<rect x="{COL_X + 6}" y="{y + 6}" width="{cw}" height="{ch}" fill="{SHADOW}"/>')
    out.append(f'<rect x="{COL_X}" y="{y}" width="{cw}" height="{ch}" fill="{mid}"/>')
    out.append(pixels({DEEP: chip_cells}, COL_X + 16, y + 14, chip_s))
    y += ch + gap_chip

    # keyword
    for i, (cells, w) in enumerate(lines):
        color = INK if p.get('strike') else (mid if len(lines) == 1 or i == 1 else INK)
        out.append(pixels({SHADOW: cells}, COL_X + word_s, y + word_s, word_s))
        out.append(pixels({color: cells}, COL_X, y, word_s))
        if p.get('strike'):
            # a thin red line struck through, slightly tilted like a pen stroke
            t = max(4, word_s // 2)
            x0, x1 = COL_X - 16, COL_X + w * word_s + 16
            out.append(f'<path fill="{RED}" d="M{x0} {y + 4 * word_s}L{x1} {y + 3 * word_s - t}l0 {t}L{x0} {y + 4 * word_s + t}z" shape-rendering="geometricPrecision"/>')
        y += 7 * word_s + gap_line
    y += gap_tag - gap_line

    # tagline
    arrow, aw = text_cells('>')
    out.append(pixels({mid: arrow}, COL_X, y, tag_s))
    out.append(pixels({MUTED: tag_cells}, COL_X + (aw + 3) * tag_s, y, tag_s))

    # signature: the flame logo and sujal.exe, level with the frame's bottom
    ls = 3
    logo = {}
    for yy, row in enumerate(LOGO):
        for xx, c in enumerate(row):
            if c in LOGO_COLORS:
                logo.setdefault(LOGO_COLORS[c], []).append((xx, yy))
    ly = fy + fs - 22 * ls
    out.append(pixels(logo, COL_X, ly, ls))
    sig, sw = text_cells('SUJAL.EXE')
    out.append(pixels({LINE: sig}, COL_X + 16 * ls + 18, ly + 22 * ls - 7 * 4, 4))
    out.append(f'<rect x="{COL_X + 16 * ls + 18 + sw * 4 + 20}" y="{ly + 22 * ls - 16}" width="{COL_R - (COL_X + 16 * ls + 18 + sw * 4 + 20)}" height="4" fill="{PANEL2}"/>')

    # floor
    out.append(f'<rect y="{H - 24}" width="{W}" height="12" fill="url(#floor)"/>')
    out.append(f'<rect y="{H - 12}" width="{W}" height="12" fill="{SHADOW}"/>')

    body = '\n'.join(out)
    title = ' '.join(p['words']).replace('+ ', '+ ')
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}" width="{W}" height="{H}" shape-rendering="crispEdges">\n'
            f'<!-- Generated pixel-art thumbnail: {title}. -->\n{body}\n</svg>\n')


if __name__ == '__main__':
    dest = sys.argv[1] if len(sys.argv) > 1 else 'src/assets/blog_assets'
    for p in POSTS:
        svg = card(p)
        open(f'{dest}/{p["file"]}', 'w').write(svg)
        print(p['file'], len(svg))
