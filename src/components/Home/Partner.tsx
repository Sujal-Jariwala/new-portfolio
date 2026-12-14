import { useEffect, useRef, useState, type CSSProperties } from 'react';
import PixelArt from '../common/PixelArt';
import SectionHead from '../common/SectionHead';
import { charizard, megaX } from '../../data/sprites';
import { partner } from '../../data/portfolio';
import { isMega, setMega } from '../../scripts/mega';
import { reveal } from '../common/reveal';

type Phase = 'base' | 'evolving' | 'mega';

const EVOLVE_MS = 1900;
const SWAP_MS = 1330; // the white flash hides the swap from Charizard to Mega X

const flames = Array.from({ length: 14 }, (_, i) => ({
  left: 8 + ((i * 29) % 84),
  delay: (i * 0.41) % 3,
  time: 2.2 + ((i * 0.7) % 1.8),
}));

const typeColour: Record<string, string> = {
  Fire: '#e0612a',
  Flying: '#6d8ed8',
  Dragon: '#5d4fd8',
};

export default function Partner() {
  const [phase, setPhase] = useState<Phase>('base');
  const [showMega, setShowMega] = useState(false);
  const timers = useRef<number[]>([]);
  const sprite = useRef<HTMLButtonElement>(null);

  // Phase is mirrored in a ref so the event listener below sees the latest.
  const phaseRef = useRef(phase);
  phaseRef.current = phase;

  const evolve = () => {
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    setPhase('evolving');
    timers.current = [
      window.setTimeout(() => {
        setShowMega(true);
        // Blue flames burst out of the flash (drawn by scripts/motion.ts).
        const r = sprite.current?.getBoundingClientRect();
        if (r) dispatchEvent(new CustomEvent('ember-burst', { detail: { x: r.left + r.width / 2, y: r.top + r.height / 2, count: 90, power: 2.6 } }));
      }, reduce ? 0 : SWAP_MS),
      window.setTimeout(() => {
        setPhase('mega');
        // The rest of the site (hero card, footer, ...) follows, and remembers.
        if (!isMega()) setMega(true);
      }, reduce ? 0 : EVOLVE_MS),
    ];
  };

  const revert = () => {
    setPhase('base');
    setShowMega(false);
    if (isMega()) setMega(false);
  };

  useEffect(() => {
    // Evolved on an earlier visit: it stays a Mega.
    if (isMega()) {
      setPhase('mega');
      setShowMega(true);
    }
    // Evolved or reverted from elsewhere (the Mega Stone, the Konami code).
    const onChange = (e: Event) => {
      const on = (e as CustomEvent<boolean>).detail;
      if (on && phaseRef.current === 'base') evolve();
      if (!on && phaseRef.current === 'mega') revert();
    };
    addEventListener('mega-change', onChange);
    return () => {
      removeEventListener('mega-change', onChange);
      timers.current.forEach(clearTimeout);
    };
  }, []);

  const onClick = () => {
    if (phase === 'evolving') return;
    if (phase === 'mega') revert();
    else evolve();
  };

  const evolving = phase === 'evolving';
  const form = showMega ? partner.mega : partner.base;
  const flameColours = showMega ? ['#73eff7', '#41a6f6', '#3b5dc9'] : ['#ffcd75', '#ef7d57', '#b13e53'];

  return (
    <section id="partner" className="section-pad">
      <div className="container-px">
        <SectionHead num="01" title="Partner" lead="Every trainer has one. Mine is waiting for a Mega Stone." />

        <div className="grid items-stretch gap-10 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)]">
          {/* Stage */}
          <div
            {...reveal('left')}
            className={`pixel-box grid min-h-[420px] place-items-center overflow-hidden px-6 pt-12 pb-14 transition-colors max-lg:min-h-[360px] ${showMega ? '[--bc:var(--color-flame)]' : '[--bc:var(--color-orange)]'}`}
            style={{
              background: `radial-gradient(circle at 50% 62%, ${showMega ? 'rgb(65 166 246 / 0.28)' : 'rgb(239 125 87 / 0.25)'} 0 18%, ${showMega ? 'rgb(59 93 201 / 0.16)' : 'rgb(177 62 83 / 0.14)'} 18% 34%, transparent 34%), repeating-linear-gradient(0deg, #141831 0 8px, #171c3a 8px 16px)`,
            }}
          >
            {/* rising flames */}
            <div className="pointer-events-none absolute inset-0" aria-hidden="true">
              {flames.map((f, i) => (
                <span
                  key={i}
                  className="absolute bottom-10 size-2 animate-rise opacity-0"
                  style={{
                    left: `${f.left}%`,
                    animationDelay: `${f.delay}s`,
                    animationDuration: `${evolving ? 0.9 : f.time}s`,
                    background: flameColours[0],
                    boxShadow: `0 8px 0 0 ${flameColours[1]}, 0 16px 0 0 ${flameColours[2]}`,
                  }}
                />
              ))}
            </div>

            {/* rings that pulse out while evolving */}
            {evolving && (
              <div className="pointer-events-none absolute inset-0" aria-hidden="true">
                {[0, 0.3, 0.6].map((d) => (
                  <span
                    key={d}
                    className="absolute top-1/2 left-1/2 size-10 -translate-1/2 animate-ring opacity-0 shadow-[0_0_0_4px_var(--color-flame)]"
                    style={{ animationDelay: `${d}s` }}
                  />
                ))}
              </div>
            )}

            {/* platform */}
            <div
              className="absolute bottom-[52px] left-1/2 h-7 w-[260px] -translate-x-1/2 bg-[#232a4d] shadow-[0_-6px_0_0_#2b3466,16px_0_0_0_#232a4d,-16px_0_0_0_#232a4d,0_6px_0_0_#171c3a]"
              aria-hidden="true"
            />

            {!showMega && !evolving && (
              <p className="absolute top-5 left-1/2 z-[3] -translate-x-1/2 animate-blink font-display text-[9px] whitespace-nowrap text-gold uppercase">
                ▼ Click to Mega Evolve ▼
              </p>
            )}

            <button
              ref={sprite}
              type="button"
              onClick={onClick}
              disabled={evolving}
              aria-label={showMega ? 'Revert to Charizard' : 'Mega Evolve Charizard'}
              className={`relative z-[2] border-0 bg-transparent p-0 ${evolving ? 'animate-shake' : 'animate-hover hover:-translate-y-1'}`}
            >
              <span className={`block ${evolving ? 'animate-silhouette' : ''}`}>
                <PixelArt
                  sprite={showMega ? megaX : charizard}
                  scale={9}
                  label={`${form.name}, pixel art`}
                  className={`pixel-aura h-auto w-[min(288px,64vw)] ${showMega ? 'animate-aura' : '[--aura:#ef7d57]'}`}
                />
              </span>
            </button>

            {evolving && <div className="pointer-events-none absolute inset-0 z-[3] animate-flash bg-ink opacity-0" aria-hidden="true" />}
          </div>

          {/* Info card */}
          <div {...reveal('right')} className="pixel-box flex flex-col items-start gap-[18px] bg-panel/95 px-6 py-[26px] [--bc:var(--color-ink)]">
            <p className="font-display text-[9px] text-lime uppercase">Favourite Pokémon: Mega Charizard X</p>
            <h3
              className={`text-[clamp(16px,2.2vw,22px)] leading-normal uppercase ${showMega ? 'text-flame [text-shadow:3px_3px_0_var(--color-cobalt),6px_6px_0_var(--color-shadow)]' : 'text-orange [text-shadow:3px_3px_0_var(--color-red),6px_6px_0_var(--color-shadow)]'}`}
            >
              {form.name}
            </h3>
            <p className="flex gap-2.5">
              {form.types.map((t) => (
                <span key={t} className="chip" style={{ '--chip-bg': typeColour[t], '--chip-fg': '#f4f4f4' } as CSSProperties}>
                  {t}
                </span>
              ))}
            </p>

            <dl className="grid w-full gap-1.5 border-y-4 border-dashed border-panel-2 py-3.5">
              {[
                ['Ability', form.ability, 'text-ink'],
                ['Flames', form.flames, showMega ? 'text-flame' : 'text-orange'],
                ['Form', showMega ? 'Mega ✦' : 'Base', showMega ? 'text-gold' : 'text-muted'],
              ].map(([k, v, c]) => (
                <div key={k} className="flex justify-between gap-4">
                  <dt className="self-center font-display text-[10px] text-muted uppercase">{k}</dt>
                  <dd className={c}>{v}</dd>
                </div>
              ))}
            </dl>

            <p className="text-2xl">{partner.blurb}</p>

            <div className="min-h-[3.2em] w-full bg-bg-deep px-3.5 py-3 text-[21px] shadow-[inset_0_0_0_3px_var(--color-navy)]" aria-live="polite">
              {phase === 'base' && <span className="text-dim">▶ Click Charizard to Mega Evolve it…</span>}
              {phase === 'evolving' && <span>▶ Sujal's Charizard is reacting to the Mega Stone…</span>}
              {phase === 'mega' && (
                <span>
                  ▶ Charizard Mega Evolved into <span className="text-flame">Mega Charizard X</span>! Click again to revert.
                </span>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
