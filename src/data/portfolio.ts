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

// The key item at the bottom of the inventory: using it Mega Evolves Charizard.
export const keyItem = {
  name: 'Charizardite X',
  type: 'Key item',
  desc: 'A Mega Stone. Hold it up to Charizard and it Mega Evolves into Mega Charizard X: black scales, blue flames, Dragon type. Not a skill, but the most important thing in this bag.',
};

// My partner: Charizard, until you click it and it Mega Evolves into X.
export const partner = {
  base: { name: 'Charizard', types: ['Fire', 'Flying'], ability: 'Blaze', flames: 'Orange' },
  mega: { name: 'Mega Charizard X', types: ['Fire', 'Dragon'], ability: 'Tough Claws', flames: 'Blue' },
  blurb: 'Black scales, blue flames, and a Dragon type to match. Mega Charizard X is my all-time favourite, and no design has topped it yet.',
};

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
