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
  role: 'Software Engineer',
  intro:
    "Hi! I build software across the stack: React and TypeScript on the front, Go and PostgreSQL on the back, deployed on Cloudflare. Lately I've been writing an LSM-tree storage engine in Rust. Powered by blue flames.",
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
