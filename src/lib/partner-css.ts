import { party, type Form } from '../data/portfolio';

/**
 * CSS custom properties for each partner and form, keyed on
 * <html data-partner data-mega> (see scripts/partner.ts). Anything static can
 * then show the current partner without JavaScript:
 *
 *   .partner-sprite   the sprite, as a background (from /sprites/*.svg)
 *   .partner-name     the name, as generated content
 *   .partner-note     a short line under it
 *
 * Generated from data/portfolio.ts, so adding a partner there is enough.
 */
const quote = (s: string) => `'${s.replace(/'/g, "\\'")}'`;

const vars = (form: Pick<Form, 'name' | 'sprite' | 'colour'>, note: string) =>
  `--partner-sprite: url('/sprites/${form.sprite}.svg'); --partner-name: ${quote(form.name)}; --partner-note: ${quote(note)}; --partner-colour: ${form.colour};`;

export function partnerCss() {
  const rules = [`html { ${vars({ name: 'Poké Ball', sprite: 'pokeball', colour: '#ff6f6f' }, 'Something is inside…')} }`];
  for (const p of party) {
    const ready = p.megas.length > 1 ? p.megas.map((m) => `Mega ${m.label}`).join(' · ') : p.via ? `${p.via} ready ✦` : 'Mega ready ✦';
    rules.push(`html[data-partner='${p.id}'] { ${vars(p.base, ready)} }`);
    for (const m of p.megas) {
      rules.push(`html[data-partner='${p.id}'][data-mega='${m.key}'] { ${vars(m.form, 'Mega Evolved ✦')} }`);
    }
  }
  return rules.join('\n');
}
