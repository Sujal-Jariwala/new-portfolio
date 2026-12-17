// Everything on the page comes from this file: edit here, not in the components.
import {
  siAstro,
  siCloudflare,
  siGithub,
  siGo,
  siPostgresql,
  siReact,
  siRust,
  siTailwindcss,
  siTypescript,
  siYoutube,
  siMedium,
  siZod,
  type SimpleIcon,
} from 'simple-icons';
import type { SpriteName } from './sprites';

export const profile = {
  name: 'Sujal Jariwala',
  first: 'Sujal',
  last: 'Jariwala',
  role: 'AI Engineer',
  intro:
    "Hi! I build LLM applications: structured outputs, AI workflows and the backend systems that run them. Right now I'm building an AI resume builder. Powered by blue flames.",
};

export interface Skill {
  id: string;
  name: string;
  type: string;
  icon: SimpleIcon;
  /** Logo colour. Defaults to the brand colour from simple-icons. */
  color?: string;
  desc: string;
}

export const skills: Skill[] = [
  { id: 'react', name: 'React', type: 'Frontend', icon: siReact, desc: 'Component-driven interfaces: hooks, state and UI that stays predictable as it grows.' },
  { id: 'ts', name: 'TypeScript', type: 'Language', icon: siTypescript, desc: 'Types end to end, from the database row to the button label.' },
  { id: 'astro', name: 'Astro', type: 'Frontend', icon: siAstro, desc: 'Content-first sites that ship almost no JavaScript. This site is built with it.' },
  { id: 'tailwind', name: 'Tailwind CSS', type: 'Styling', icon: siTailwindcss, desc: 'Utility-first styling for fast, consistent UI.' },
  { id: 'zod', name: 'Zod', type: 'Validation', icon: siZod, desc: 'Schema validation at every trust boundary: forms, APIs, env vars.' },
  { id: 'go', name: 'Go', type: 'Backend', icon: siGo, desc: 'Simple, fast backend services and APIs.' },
  // A lighter shade of PostgreSQL's blue, so it reads on the dark tile.
  { id: 'postgres', name: 'PostgreSQL', type: 'Database', icon: siPostgresql, color: '#6f97f2', desc: 'Relational modeling, queries and migrations.' },
  // Rust's brand colour is black, which would disappear on the dark tile.
  { id: 'rust', name: 'Rust', type: 'Systems', icon: siRust, color: '#f4f4f4', desc: 'Systems programming. Currently powering my LSM-tree storage engine.' },
  { id: 'cloudflare', name: 'Cloudflare', type: 'Infra / Edge', icon: siCloudflare, desc: 'Deploying and running apps at the edge.' },
];

// The key item at the bottom of the inventory: using it Mega Evolves your partner.
export const keyItem = {
  name: 'Mega Stone',
  type: 'Key item',
  desc: "Hold it up to your partner and it Mega Evolves. Not a skill, but the most important thing in this bag.",
};

/* ---------- moveset ---------- */
// The Moveset section's tabs: what I've built, bugs I've fixed, and
// architecture before and after. Written to be skimmed: a one-line summary,
// then short bullet points.

export type EntryType = 'Data' | 'LLM' | 'Pipeline' | 'Rendering' | 'Layout' | 'Frontend';

export interface Entry {
  id: string;
  name: string;
  /** Picks the type chip's colour in Moves.tsx. */
  type: EntryType;
  project: string;
  /** Optional link for the project name. */
  href?: string;
  /** One plain-English line, for anyone skimming. */
  summary: string;
  /** A before-and-after table, shown above the bullet groups. */
  compare?: { before: string; after: string; rows: [metric: string, before: string, after: string][] };
  /** Bullet groups. A label shows above its group. */
  sections: { label?: string; points: string[] }[];
}

export interface MovesetTab {
  id: string;
  label: string;
  /** The info panel's heading, e.g. "Move info". */
  info: string;
  /** Leads into the project name, e.g. "Used in". */
  where: string;
  entries: Entry[];
}

const resumeTop = { project: 'ResumeTop', href: 'https://resumetop.net' };
const pawFront = { project: 'PawFront' };

export const moveset: MovesetTab[] = [
  {
    id: 'implementations',
    label: 'Implementations',
    info: 'Move info',
    where: 'Used in',
    entries: [
      {
        id: 'ingestion', name: 'Document Ingestion', type: 'Data', ...resumeTop,
        summary: 'Lets users upload their resume safely.',
        sections: [{ points: ['Every PDF is virus-scanned (ClamAV)', 'Rebuilt clean with Ghostscript to strip hidden threats', 'All in memory: the raw file is never stored'] }],
      },
      {
        id: 'parsing', name: 'Document Parsing', type: 'Data', ...resumeTop,
        summary: 'Turns a PDF into text the AI can read.',
        sections: [{ points: ['Parsed to plain text, which keeps the structure', 'Parsed to MDX too, which catches links hidden behind icons', 'Both are kept, so nothing gets lost'] }],
      },
      {
        id: 'context', name: 'Context Injection', type: 'LLM', ...resumeTop,
        summary: 'Gives the AI the full picture.',
        sections: [{ points: ['Both parsed versions go into the prompt', 'Structure from the text, every link from the MDX', 'The AI works from your resume, not from guesses'] }],
      },
      {
        id: 'llm', name: 'LLM Integration', type: 'LLM', ...resumeTop,
        summary: 'Puts AI to work inside the product.',
        sections: [{ points: ['The AI reads your uploaded resume', 'It fills in the builder for you', 'You edit instead of retyping'] }],
      },
      {
        id: 'structured', name: 'Structured Outputs', type: 'LLM', ...resumeTop,
        summary: 'Makes AI answers predictable.',
        sections: [{ points: ['The AI is given the exact shape (schema) to return', 'Answers come back as clean data, not loose text', 'Saved straight to the database'] }],
      },
      {
        id: 'workflow', name: 'AI Workflow Orchestration', type: 'Pipeline', ...resumeTop,
        summary: 'Runs it all as one pipeline.',
        sections: [{ points: ['Upload → scan → rebuild → parse → AI → save', 'A clear success or failure (200 or 500)', 'On success, your resume opens ready to edit'] }],
      },
    ],
  },
  {
    id: 'bugs',
    label: 'Bug fixes',
    info: 'Bug report',
    where: 'Fixed in',
    entries: [
      {
        id: 'ipad-blank', name: 'Blank sections on iPad', type: 'Rendering', ...pawFront,
        summary: 'Parts of the site vanished on some iPads.',
        sections: [
          { label: 'Bug', points: ['On sideways iPads, some sections never appeared'] },
          { label: 'Cause', points: ['The desktop layout was shrunk to fit the screen', 'Scroll animations misread the shrunken sizes'] },
          { label: 'Fix', points: ['Removed the shrinking', 'Sideways iPads now get a layout made for them'] },
          { label: 'Impact', points: ['41 special-case CSS rules and a zoom helper deleted'] },
        ],
      },
      {
        id: 'cards-heading', name: 'Cards over a heading', type: 'Layout', ...pawFront,
        summary: 'Picture cards overlapped a heading.',
        sections: [
          { label: 'Bug', points: ['On screens up to 1400px wide, cards rose into the heading'] },
          { label: 'Cause', points: ['The cards rose the same amount on every screen'] },
          { label: 'Fix', points: ['The rise now fits the space above it'] },
        ],
      },
    ],
  },
  {
    id: 'architecture',
    label: 'Architecture',
    info: 'Arch notes',
    where: 'Built for',
    entries: [
      {
        id: 'pawfront-arch', name: 'React SPA to Astro', type: 'Frontend', ...pawFront,
        summary: 'Rebuilt a marketing site: 6× lighter pages, every page readable by Google.',
        // Figures from my Architecture_Comparison deck: Lighthouse on all 7
        // pages, 3 runs each, on a simulated mid-range phone (December 2026).
        compare: {
          before: 'React SPA',
          after: 'Astro',
          rows: [
            ['Speed score', '75/100', '88/100'],
            ['First paint', '2.9 s', '2.3 s'],
            ['Page size', '5.0 MB', '0.8 MB'],
            ['Code per page', '234 KB', '8–18 KB'],
            ['Whole site', '50.5 MB', '6.5 MB'],
            ['Search score', '83/100', '100/100'],
            ['Words Google reads', '0', '12,946'],
            ['Outside calls', '9', '0'],
          ],
        },
        sections: [{ label: 'Impact', points: ['Pages show sooner and never freeze', 'Google and link previews see every page in full', '8× smaller site: less to store and serve'] }],
      },
      {
        id: 'resumetop-arch', name: 'One app, two rendering modes', type: 'Frontend', ...resumeTop,
        summary: 'Each part of the product rendered the way it’s used.',
        compare: {
          before: 'All React',
          after: 'What I built',
          rows: [
            ['Landing, pricing, blog', 'Built in browser', 'Pre-built HTML'],
            ['Resume editor', 'React', 'React'],
            ['JavaScript', 'Every page', 'Only where needed'],
          ],
        },
        sections: [{ label: 'Impact', points: ['Marketing pages load fast and are easy for Google to read', 'The editor stays fully interactive', 'JavaScript only ships where it earns its keep'] }],
      },
    ],
  },
];

/* ---------- partners ---------- */
// My party, as fan-made pixel sprites (data/sprites.ts). Each one has a base
// form and one or two Mega forms; with two, you pick the stone. Front-facing
// Pokémon suit the sprite style best.

export type PartnerId = 'charizard' | 'mewtwo' | 'rayquaza' | 'gengar';

export interface Form {
  name: string;
  types: string[];
  ability: string;
  sprite: SpriteName;
  /** Name colour, and the glow around the sprite. */
  colour: string;
  /** Rising flames and ember bursts, hottest first. */
  flames: [string, string, string, string];
  /** The Pokédex entry: plain for base forms, my own take for the Megas. */
  entry: string;
}

export interface MegaForm {
  /** Shown in <html data-mega>. */
  key: string;
  /** Short name when there's a choice, e.g. X. */
  label: string;
  form: Form;
}

export interface Partner {
  id: PartnerId;
  dex: string;
  /** The ball it waits in on the shelf, and the tag under it. */
  ball: { sprite: SpriteName; name: string };
  tag: string;
  legendary?: boolean;
  /** What triggers the Mega Evolution, when it isn't a Mega Stone. */
  via?: string;
  base: Form;
  megas: MegaForm[];
}

export const party: Partner[] = [
  {
    id: 'charizard',
    dex: '006',
    ball: { sprite: 'pokeball', name: 'Poké Ball' },
    tag: 'Favourite',
    base: {
      name: 'Charizard',
      types: ['Fire', 'Flying'],
      ability: 'Blaze',
      sprite: 'charizard',
      colour: '#ef7d57',
      flames: ['#ffe0a3', '#ffcd75', '#ef7d57', '#b13e53'],
      entry: 'It flies through the sky looking for strong opponents, and its fire is hot enough to melt rock. The flame on its tail flares up when it gets angry.',
    },
    megas: [
      {
        key: 'x',
        label: 'X',
        form: {
          name: 'Mega Charizard X',
          types: ['Fire', 'Dragon'],
          ability: 'Tough Claws',
          sprite: 'megaX',
          colour: '#73eff7',
          flames: ['#f4f4f4', '#73eff7', '#41a6f6', '#3b5dc9'],
          entry: 'Black scales, blue flames, and a Dragon type to match. Mega Charizard X is my all-time favourite, and no design has topped it yet.',
        },
      },
      {
        key: 'y',
        label: 'Y',
        form: {
          name: 'Mega Charizard Y',
          types: ['Fire', 'Flying'],
          ability: 'Drought',
          sprite: 'megaY',
          colour: '#ffcd75',
          flames: ['#fff1c9', '#ffcd75', '#f58a3a', '#e43b44'],
          entry: 'Bigger wings, sharper horns, and the sun comes out whenever it does. A great form, but X is still my pick.',
        },
      },
    ],
  },
  {
    id: 'mewtwo',
    dex: '150',
    ball: { sprite: 'masterball', name: 'Master Ball' },
    tag: 'Legendary',
    legendary: true,
    base: {
      name: 'Mewtwo',
      types: ['Psychic'],
      ability: 'Pressure',
      sprite: 'mewtwo',
      colour: '#c08ae8',
      flames: ['#f4eefc', '#c08ae8', '#9a64c8', '#5d3a8a'],
      entry: "Created in a lab from Mew's genes, it was made to be the strongest Pokémon of all. It keeps its power in check and rarely lets anyone close.",
    },
    megas: [
      {
        key: 'x',
        label: 'X',
        form: {
          name: 'Mega Mewtwo X',
          types: ['Psychic', 'Fighting'],
          ability: 'Steadfast',
          sprite: 'megaMewtwoX',
          colour: '#41a6f6',
          flames: ['#f4f4f4', '#9fd8ff', '#41a6f6', '#7d4fc0'],
          entry: 'All muscle: Psychic and Fighting, built to punch through anything. My mood when I decide to brute-force a bug.',
        },
      },
      {
        key: 'y',
        label: 'Y',
        form: {
          name: 'Mega Mewtwo Y',
          types: ['Psychic'],
          ability: 'Insomnia',
          sprite: 'megaMewtwoY',
          colour: '#e85aa0',
          flames: ['#f4f4f4', '#ff9ec0', '#c040a8', '#5d3a8a'],
          entry: 'Smaller, sleeker, and the strongest psychic power there is. The elegant solution, and my favourite of the two.',
        },
      },
    ],
  },
  {
    id: 'rayquaza',
    dex: '384',
    ball: { sprite: 'ultraball', name: 'Ultra Ball' },
    tag: 'Legendary',
    legendary: true,
    via: 'Dragon Ascent',
    base: {
      name: 'Rayquaza',
      types: ['Dragon', 'Flying'],
      ability: 'Air Lock',
      sprite: 'rayquaza',
      colour: '#3aa860',
      flames: ['#fff1c9', '#ffe066', '#3aa860', '#236b3c'],
      entry: 'It lives high in the ozone layer and almost never comes down. When Groudon and Kyogre clash, it descends to stop them.',
    },
    megas: [
      {
        key: 'mega',
        label: 'Mega',
        form: {
          name: 'Mega Rayquaza',
          types: ['Dragon', 'Flying'],
          ability: 'Delta Stream',
          sprite: 'megaRayquaza',
          colour: '#ffe066',
          flames: ['#f4f4f4', '#ffe066', '#6fd08a', '#247a48'],
          entry: "The only Mega that needs no stone, just Dragon Ascent. Those golden streamers make it the best-looking dragon after Mega Charizard X.",
        },
      },
    ],
  },
  {
    id: 'gengar',
    dex: '094',
    ball: { sprite: 'greatball', name: 'Great Ball' },
    tag: 'Spooky',
    base: {
      name: 'Gengar',
      types: ['Ghost', 'Poison'],
      ability: 'Cursed Body',
      sprite: 'gengar',
      colour: '#c08ae8',
      flames: ['#f4eefc', '#c08ae8', '#7d4fc0', '#2a1648'],
      entry: 'It hides in shadows and loves sneaking up on people. If you suddenly feel a chill, it may be grinning right behind you.',
    },
    megas: [
      {
        key: 'mega',
        label: 'Mega',
        form: {
          name: 'Mega Gengar',
          types: ['Ghost', 'Poison'],
          ability: 'Shadow Tag',
          sprite: 'megaGengar',
          colour: '#ff6f8a',
          flames: ['#f4f4f4', '#ff6f8a', '#7d4fc0', '#1a1028'],
          entry: 'Half of it sinks into another dimension and a third eye opens. Exactly how debugging at 3 a.m. feels.',
        },
      },
    ],
  },
];

export const findPartner = (id: string | null | undefined) => party.find((p) => p.id === id);

export interface Quest {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  status: 'cleared' | 'in-progress';
  /** Shown on the home page (at most two); every quest is listed on /quests. */
  featured?: boolean;
  desc: string;
  sprite: 'scroll' | 'database' | 'magnifier';
  objectives: { label: string; done: boolean }[];
  stack?: string[];
  links: { label: string; href: string }[];
}

export const quests: Quest[] = [
  {
    id: 'resumetop',
    number: '01',
    title: 'ResumeTop',
    subtitle: 'AI resume builder',
    status: 'cleared',
    featured: true,
    desc: 'A resume builder that writes with you. It drafts content with AI and exports clean, ready-to-send PDFs.',
    sprite: 'scroll',
    objectives: [
      { label: 'AI content generation', done: true },
      { label: 'PDF download', done: true },
      { label: 'Shipped to production', done: true },
    ],
    links: [{ label: 'Play it live', href: 'https://resumetop.net' }],
  },
  {
    id: 'lsm',
    number: '02',
    title: 'LSM-Tree Storage Engine',
    subtitle: 'Written in Rust',
    status: 'in-progress',
    featured: true,
    desc: 'A log-structured merge-tree storage engine, built from the ground up in Rust. Durability comes first, so the write-ahead log was the first thing built.',
    sprite: 'database',
    objectives: [
      { label: 'WAL v1: write-ahead log', done: true },
      { label: '??? Next chapter loading', done: false },
    ],
    stack: ['Rust'],
    links: [{ label: 'View WAL source', href: 'https://github.com/Sujal-Jariwala/wal' }],
  },
  {
    id: 'minigrep',
    number: '03',
    title: 'minigrep',
    subtitle: 'Command-line search in Rust',
    status: 'cleared',
    desc: 'A small command-line tool that searches a text file for a word and reports every match by line number and word position.',
    sprite: 'magnifier',
    objectives: [
      { label: 'Whole-word search, reported by line and word index', done: true },
      { label: 'Case-insensitive mode via IGNORE_CASE', done: true },
      { label: 'Errors on stderr with a non-zero exit code', done: true },
    ],
    stack: ['Rust'],
    links: [{ label: 'View source', href: 'https://github.com/Sujal-Jariwala/minigrep-rust' }],
  },
];

// `icon` is a simple-icons brand logo. Otherwise `glyph` picks a pixel drawing
// (see Hero.tsx): 'in' for LinkedIn (simple-icons has no LinkedIn logo) and a
// plain envelope for email.
export const contacts: { label: string; href: string; icon?: SimpleIcon; glyph?: 'in' | 'mail' }[] = [
  { label: 'GitHub', href: 'https://github.com/Sujal-Jariwala', icon: siGithub },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/sujal-jariwala-b9b814267/', glyph: 'in' },
  { label: 'Email', href: 'mailto:thisisjariwalasujal@gmail.com', glyph: 'mail' },
  { label: 'YouTube', href: 'https://www.youtube.com/@thebitpenguin', icon: siYoutube },
  { label: 'Medium', href: 'https://medium.com/@jariwalasujal668', icon: siMedium },
];

/* ---------- resume ---------- */
// The Trainer file section (components/Home/Resume.tsx). The PDF lives in
// public/; its size is read from the file at build time (pages/index.astro),
// the rest is written here: update it when the PDF changes.
export const resume = {
  href: '/Jariwala_Sujal_Resume.pdf',
  /** The name the browser saves it under. */
  fileName: 'Jariwala_Sujal_Resume.pdf',
  pages: 2,
  format: 'A4 · PDF',
  updated: 'Dec 2026',
  contents: ['Summary', 'Projects', 'Skills', 'Certificates', 'Education'],
};
