import { useEffect, useRef, useState, type CSSProperties, type MouseEvent } from 'react';
import PixelArt from '../common/PixelArt';
import SectionHead from '../common/SectionHead';
import { moveset, profile, resume, type Entry, type EntryType } from '../../data/portfolio';
import { pokeball, star } from '../../data/sprites';
import { reveal } from '../common/reveal';

const typeColour: Record<EntryType, string> = {
  Data: '#3b5dc9',
  LLM: '#b13e53',
  Pipeline: '#38b764',
  Rendering: '#ef7d57',
  Layout: '#7d4fc0',
  Frontend: '#41a6f6',
};

/** One entry's details: where it's from, the summary, then the bullet groups. */
function Details({ entry, where, visible }: { entry: Entry; where: string; visible: boolean }) {
  return (
    <>
      <p className="mb-2 text-xl text-muted uppercase">
        {where} <span aria-hidden="true">▶</span>{' '}
        {entry.href ? (
          <a href={entry.href} tabIndex={visible ? undefined : -1} className="text-flame">
            {entry.project}
          </a>
        ) : (
          <span className="text-flame">{entry.project}</span>
        )}
      </p>
      <p className="mb-4 text-2xl text-gold">{entry.summary}</p>
      {entry.compare && (
        <table className="mb-5 w-full border-collapse text-left text-[21px] leading-tight">
          <thead>
            <tr className="border-b-4 border-panel-2">
              <th scope="col" className="pb-2 font-normal">
                <span className="sr-only">Metric</span>
              </th>
              <th scope="col" className="pb-2 pl-3 font-display text-[9px] font-normal text-orange uppercase">
                Before: {entry.compare.before}
              </th>
              <th scope="col" className="pb-2 pl-3 font-display text-[9px] font-normal text-flame uppercase">
                After: {entry.compare.after}
              </th>
            </tr>
          </thead>
          <tbody>
            {entry.compare.rows.map(([metric, before, after]) => (
              <tr key={metric} className="border-b-2 border-dashed border-panel-2 last:border-b-0">
                <th scope="row" className="py-1.5 pr-3 font-normal text-muted">
                  {metric}
                </th>
                <td className="py-1.5 pl-3 text-orange">{before}</td>
                <td className="py-1.5 pl-3 text-flame">{after}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
      <div className="grid gap-y-4">
        {entry.sections.map((sec, i) => (
          <div key={sec.label ?? i}>
            {sec.label && <p className="mb-1.5 font-display text-[9px] text-lime uppercase">{sec.label}</p>}
            <ul className="grid gap-1">
              {sec.points.map((pt) => (
                <li key={pt} className="flex gap-2.5 text-[21px] leading-tight">
                  <span aria-hidden="true" className="shrink-0 text-flame">
                    ▸
                  </span>
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </>
  );
}

type Phase = 'idle' | 'saving' | 'saved';
const CELLS = 12;

/**
 * The trainer file: a folder with the moveset filed inside. Its index tabs
 * are the moveset's tabs, each one a sheet of moves (the entries on the left,
 * the selected one's details on the right), and its front flap carries the
 * resume download. Styles under "the trainer file" in global.css.
 *
 * `resumeSize` is the PDF's size, read at build time by index.astro.
 */
export default function Moves({ resumeSize }: { resumeSize: string }) {
  const [tabIndex, setTabIndex] = useState(0);
  const [selected, setSelected] = useState(0);
  const tab = moveset[tabIndex];

  // The resume download: hovering it tips the front flap open; taking it
  // plays a save. Every link is a plain <a download>, so the file downloads
  // with or without JavaScript; this only adds the show.
  const [phase, setPhase] = useState<Phase>('idle');
  const [peek, setPeek] = useState(false);
  const timers = useRef<number[]>([]);
  useEffect(() => () => timers.current.forEach((t) => clearTimeout(t)), []);

  const switchTab = (i: number) => {
    setTabIndex(i);
    setSelected(0);
  };

  const take = (e: MouseEvent<HTMLAnchorElement>) => {
    const day = getComputedStyle(document.documentElement).getPropertyValue('--day').trim() === '1';
    const r = e.currentTarget.getBoundingClientRect();
    dispatchEvent(
      new CustomEvent('ember-burst', {
        detail: {
          x: e.clientX || r.left + r.width / 2,
          y: e.clientY || r.top + r.height / 2,
          count: 36,
          power: 1.6,
          ramp: day ? ['#fffbe6', '#ffcd75', '#ef7d57', '#a85d08'] : undefined,
        },
      }),
    );
    if (phase === 'saving') return;
    timers.current.forEach((t) => clearTimeout(t));
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    setPhase('saving');
    timers.current = [
      window.setTimeout(() => setPhase('saved'), reduce ? 0 : 1500),
      window.setTimeout(() => setPhase('idle'), reduce ? 5000 : 6500),
    ];
  };

  const hover = {
    onMouseEnter: () => setPeek(true),
    onMouseLeave: () => setPeek(false),
    onFocus: () => setPeek(true),
    onBlur: () => setPeek(false),
  };

  const first = profile.first.toUpperCase();
  const downloadLabel = `Download ${profile.name}'s resume (PDF, ${resume.pages} pages, ${resumeSize})`;

  return (
    <section id="moves" className="section-pad">
      <div className="container-px">
        <SectionHead
          num="03"
          title="Trainer file"
          lead="My moveset, filed away: what I've built, what I've fixed, and how I design it. Pick a tab, select an entry, or take the whole file with you."
        />

        <div {...reveal('pop')} className="tf" data-open={peek || undefined} data-phase={phase}>
          <PixelArt sprite={star} scale={3} className="tf-twinkle -top-3 right-[6%]" />
          <PixelArt sprite={star} scale={2} className="tf-twinkle top-[38%] -left-4 [animation-delay:.7s] max-sm:hidden" />
          <PixelArt sprite={star} scale={2} className="tf-twinkle -right-4 bottom-[22%] [animation-delay:1.3s] max-sm:hidden" />

          {/* The folder's index tabs. */}
          <div role="tablist" aria-label="Moveset" className="tf-tabs">
            {moveset.map((t, i) => (
              <button
                key={t.id}
                type="button"
                role="tab"
                id={`moves-tab-${t.id}`}
                aria-selected={i === tabIndex}
                aria-controls="moves-panel"
                onClick={() => switchTab(i)}
                className="tf-tab"
              >
                {t.label} <span className="opacity-70 max-sm:hidden">({t.entries.length})</span>
              </button>
            ))}
          </div>

          <div className="tf-folder">
            {/* The sheet for the current tab, with the others stacked behind. */}
            <div className="tf-sheets">
              <div
                key={tab.id}
                id="moves-panel"
                role="tabpanel"
                aria-labelledby={`moves-tab-${tab.id}`}
                className="tf-paper"
              >
                <div className="flex items-center justify-between gap-4 border-b-4 border-dashed border-panel-2 px-5 pt-4 pb-3 max-sm:px-4">
                  <p className="font-display text-[8px] text-dim uppercase">
                    <span className="text-flame">■</span> {profile.name} <span className="max-sm:hidden">· {tab.label}</span>
                  </p>
                  <span className="tf-stamp" aria-hidden="true">
                    Rare
                  </span>
                </div>

                {/* A battle menu: the entries on the left, the selected one's details on the right. */}
                <div className="grid md:grid-cols-[minmax(0,0.75fr)_minmax(0,1.25fr)]">
                  <div
                    role="group"
                    aria-label={tab.label}
                    className="grid content-start gap-y-1 border-b-4 border-dashed border-panel-2 p-4 md:border-r-4 md:border-b-0 md:p-5"
                  >
                    {tab.entries.map((e, i) => (
                      <button
                        key={e.id}
                        type="button"
                        aria-pressed={i === selected}
                        onClick={() => setSelected(i)}
                        onFocus={() => setSelected(i)}
                        className="group flex min-w-0 items-center gap-2.5 border-0 bg-transparent px-1 py-2 text-left font-body text-2xl leading-none text-muted outline-none hover:text-ink focus-visible:text-ink aria-pressed:text-ink"
                      >
                        <span aria-hidden="true" className="w-3 shrink-0 text-flame opacity-0 group-aria-pressed:animate-nudge group-aria-pressed:opacity-100">
                          ▶
                        </span>
                        <span aria-hidden="true" className="size-2.5 shrink-0" style={{ background: typeColour[e.type] }} />
                        <span className="min-w-0">{e.name}</span>
                      </button>
                    ))}
                  </div>

                  {/* Every entry sits in the same grid cell and only the selected one is
                      visible, so the sheet is as tall as the longest and nothing shifts
                      when you switch entries. */}
                  <div className="grid p-6 [grid-template-areas:'info'] max-sm:p-4" aria-live="polite">
                    {tab.entries.map((e, i) => (
                      <div key={e.id} aria-hidden={i !== selected} className={`[grid-area:info] ${i === selected ? 'animate-swap' : 'invisible'}`}>
                        <p className="mb-3 font-display text-[9px] text-lime uppercase">{tab.info}</p>
                        <div className="mb-4 flex flex-wrap items-center gap-x-4 gap-y-2">
                          <h3 className="text-[clamp(13px,1.6vw,16px)] leading-normal">{e.name}</h3>
                          <span className="chip" style={{ '--chip-bg': typeColour[e.type], '--chip-fg': '#f4f4f4' } as CSSProperties}>
                            {e.type}
                          </span>
                        </div>
                        <div className="border-t-4 border-dashed border-panel-2 pt-4">
                          <Details entry={e} where={tab.where} visible={i === selected} />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* A copy of the file, flying off to your downloads. */}
            <span className="tf-ghost" aria-hidden="true">
              <i /><i /><i /><i /><i />
            </span>

            {/* The front flap: who the file belongs to, and the resume. */}
            <div className="tf-front">
              <div className="flex min-w-0 items-center gap-4">
                <PixelArt sprite={pokeball} scale={2} className="tf-emblem shrink-0" />
                <span className="tf-sticker">
                  <span className="tf-sticker-name">{profile.name}</span>
                  <span className="tf-sticker-meta">
                    {profile.role} <span className="tf-sticker-no">· No.001</span>
                  </span>
                </span>
              </div>

              <div className="tf-status" aria-live="polite">
                {phase === 'saving' ? (
                  <div key="saving" className="animate-swap">
                    <p className="mb-2 flex items-center justify-between font-display text-[8px] uppercase">
                      <span>
                        Saving<span className="animate-blink">…</span>
                      </span>
                      <span className="tf-percent" aria-hidden="true" />
                    </p>
                    <span className="tf-bar" aria-hidden="true">
                      {Array.from({ length: CELLS }, (_, i) => (
                        <i key={i} style={{ animationDelay: `${120 + i * 95}ms` }} />
                      ))}
                    </span>
                  </div>
                ) : phase === 'saved' ? (
                  <p key="saved" className="animate-swap">
                    <span className="block font-display text-[9px] leading-[1.7] text-[color:light-dark(#337a26,#a7f070)] uppercase">You got {first}'s resume!</span>
                    <span className="tf-status-sub">It's tucked away in your downloads.</span>
                  </p>
                ) : (
                  <p key="idle" className="animate-swap">
                    <span className="block font-display text-[9px] leading-[1.7] uppercase">Resume · {resume.pages} pages</span>
                    <span className="tf-status-sub">
                      {resume.format} · {resumeSize} · updated {resume.updated}
                    </span>
                  </p>
                )}
              </div>

              <div className="flex flex-wrap gap-4">
                <a className="btn btn-primary" href={resume.href} download={resume.fileName} aria-label={downloadLabel} onClick={take} {...hover}>
                  <span className="arrow">▼</span> Download resume
                </a>
                <a className="btn" href={resume.href} target="_blank" rel="noopener">
                  <span className="arrow">▶</span> Open
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
