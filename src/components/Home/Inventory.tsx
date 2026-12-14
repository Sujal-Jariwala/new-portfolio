import { useEffect, useState } from 'react';
import BrandIcon from '../common/BrandIcon';
import PixelArt from '../common/PixelArt';
import SectionHead from '../common/SectionHead';
import { keyItem, skills } from '../../data/portfolio';
import { megaStone } from '../../data/sprites';
import { isMega, setMega } from '../../scripts/mega';
import { reveal } from '../common/reveal';

// Dark bevelled tile that holds a real brand logo.
const tile = 'pixel-tile grid shrink-0 place-items-center bg-[#2e3660]';

export default function Inventory() {
  // A skill's index, or 'key' for the Mega Stone.
  const [selected, setSelected] = useState<number | 'key'>(0);
  const [mega, setMegaState] = useState(false);
  const isKey = selected === 'key';
  const item = isKey ? { ...keyItem, id: 'key' } : skills[selected];

  useEffect(() => {
    setMegaState(isMega());
    const onChange = (e: Event) => setMegaState((e as CustomEvent<boolean>).detail);
    addEventListener('mega-change', onChange);
    return () => removeEventListener('mega-change', onChange);
  }, []);

  // Using the stone: fly to the partner section, then Mega Evolve there.
  const applyStone = () => {
    document.getElementById('partner')?.scrollIntoView();
    window.setTimeout(() => setMega(true), matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 700);
  };

  return (
    <section id="inventory" className="section-pad">
      <div className="container-px">
        <SectionHead num="02" title="Inventory" lead="The tools I reach for. Hover or select an item to inspect it." />

        <div className="grid items-start gap-10 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)]">
          <div className="pixel-box grid grid-cols-3 gap-3 bg-panel/95 p-4 max-[420px]:gap-2 max-[420px]:p-2.5" role="group" aria-label="Skills">
            {skills.map((s, i) => (
              <button
                key={s.id}
                type="button"
                {...reveal('pop')}
                aria-pressed={i === selected}
                onClick={() => setSelected(i)}
                onMouseEnter={() => setSelected(i)}
                onFocus={() => setSelected(i)}
                className="group pixel-inset flex aspect-square min-w-0 flex-col items-center justify-center gap-3 border-0 bg-bg-deep px-1.5 py-2.5 font-body text-xl text-muted outline-none hover:text-ink focus-visible:text-ink aria-pressed:bg-[#161a30] aria-pressed:text-ink aria-pressed:shadow-[inset_0_0_0_3px_var(--color-flame),inset_0_0_0_6px_var(--color-shadow)] max-[420px]:text-[17px]"
              >
                <span className={`${tile} size-16 group-aria-pressed:animate-float max-[420px]:size-12`}>
                  <BrandIcon icon={s.icon} color={s.color} size={40} className="max-[420px]:size-7" />
                </span>
                <span className="max-w-full truncate">{s.name}</span>
              </button>
            ))}

            {/* The key item gets its own slot along the bottom. */}
            <button
              type="button"
              {...reveal('pop')}
              aria-pressed={isKey}
              onClick={() => setSelected('key')}
              onMouseEnter={() => setSelected('key')}
              onFocus={() => setSelected('key')}
              className="group pixel-inset col-span-3 flex min-w-0 items-center gap-4 border-0 bg-bg-deep px-4 py-3 text-left font-body text-xl text-muted outline-none hover:text-ink focus-visible:text-ink aria-pressed:bg-[#161a30] aria-pressed:text-ink aria-pressed:shadow-[inset_0_0_0_3px_var(--color-flame),inset_0_0_0_6px_var(--color-shadow)] max-[420px]:text-[17px]"
            >
              <span className={`${tile} size-16 group-aria-pressed:animate-float max-[420px]:size-12`}>
                <PixelArt sprite={megaStone} scale={3} className="drop-shadow-[0_0_8px_rgb(115_239_247/0.6)] max-[420px]:size-[30px]" />
              </span>
              <span className="min-w-0">
                <span className="block truncate">{keyItem.name}</span>
                <span className="font-display text-[8px] text-flame uppercase">✦ Key item</span>
              </span>
            </button>
          </div>

          <div {...reveal('right')} className="pixel-box bg-panel/95 p-6 [--bc:var(--color-ink)] max-lg:order-first lg:sticky lg:top-[100px]" aria-live="polite">
            <p className="mb-5 font-display text-[9px] text-lime uppercase">Item info</p>
            <div className="mb-5 flex items-center gap-5">
              {/* Keyed on the item so the swap animation replays for each one.
                  Sibling keys must differ, or React keeps the old elements around. */}
              <span key={`icon-${item.id}`} className={`${tile} size-[88px] animate-pop-in`}>
                {isKey ? (
                  <PixelArt sprite={megaStone} scale={4} className="drop-shadow-[0_0_10px_rgb(115_239_247/0.6)]" />
                ) : (
                  <BrandIcon icon={skills[selected].icon} color={skills[selected].color} size={54} />
                )}
              </span>
              <div key={`name-${item.id}`} className="animate-swap">
                <h3 className="mb-2 text-[clamp(14px,1.8vw,18px)]">{item.name}</h3>
                <p className="text-muted uppercase">
                  Type: <span className="text-flame">{item.type}</span>
                </p>
              </div>
            </div>
            <p key={`desc-${item.id}`} className="min-h-[3.9em] animate-swap border-t-4 border-dashed border-panel-2 pt-4 text-2xl">{item.desc}</p>
            {isKey ? (
              <div className="mt-5 flex flex-wrap items-center gap-3">
                {mega ? (
                  <span className="chip [--chip-bg:var(--color-flame)]">✦ Mega Evolved</span>
                ) : (
                  <button type="button" onClick={applyStone} className="btn btn-primary">
                    <span className="arrow">▶</span> Use on Charizard
                  </button>
                )}
              </div>
            ) : (
              <p className="mt-5 flex items-center gap-3 text-[19px] text-dim">
                <span className="chip [--chip-bg:var(--color-lime)]">Equipped</span> {skills.length} items + 1 key item in bag
              </p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
