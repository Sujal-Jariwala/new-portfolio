import type { APIRoute, GetStaticPaths } from 'astro';
import { party } from '../../data/portfolio';
import { sprites, spriteSvg, type SpriteName } from '../../data/sprites';

// The partner sprites as plain SVG files (/sprites/charizard.svg, ...), for
// places that show the current partner with CSS (lib/partner-css.ts).
const names: SpriteName[] = ['pokeball', ...party.flatMap((p) => [p.base.sprite, ...p.megas.map((m) => m.form.sprite)])];

export const getStaticPaths = (() => names.map((name) => ({ params: { name } }))) satisfies GetStaticPaths;

export const GET: APIRoute = ({ params }) =>
  new Response(spriteSvg(sprites[params.name as SpriteName]), { headers: { 'Content-Type': 'image/svg+xml' } });
