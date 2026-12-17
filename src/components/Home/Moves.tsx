import { useState, type CSSProperties } from 'react';
import SectionHead from '../common/SectionHead';
import { moveset, type Entry, type EntryType } from '../../data/portfolio';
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

export default function Moves() {
  const [tabIndex, setTabIndex] = useState(0);
  const [selected, setSelected] = useState(0);
  const tab = moveset[tabIndex];

  const switchTab = (i: number) => {
    setTabIndex(i);
    setSelected(0);
  };

  return (
    <section id="moves" className="section-pad">
      <div className="container-px">
        <SectionHead num="03" title="Moveset" lead="What I've built, what I've fixed, and how I design it. Pick a tab, then select an entry." />

        <div {...reveal('pop')}>
          <div role="tablist" aria-label="Moveset" className="mb-5 flex flex-wrap gap-3 max-sm:gap-2">
            {moveset.map((t, i) => (
              <button
                key={t.id}
                type="button"
                role="tab"
                id={`moves-tab-${t.id}`}
                aria-selected={i === tabIndex}
                aria-controls="moves-panel"
                onClick={() => switchTab(i)}
                className={`pixel-tile border-0 px-4 py-3 font-display text-[9px] uppercase max-sm:px-2.5 ${i === tabIndex ? 'bg-flame text-bg' : 'bg-panel text-muted hover:text-ink'}`}
              >
                {t.label} <span className="opacity-70">({t.entries.length})</span>
              </button>
            ))}
          </div>

          {/* A battle menu: the entries on the left, the selected one's details on the right. */}
          <div
            id="moves-panel"
            role="tabpanel"
            aria-labelledby={`moves-tab-${tab.id}`}
            className="pixel-box grid bg-panel/95 [--bc:var(--color-ink)] md:grid-cols-[minmax(0,0.75fr)_minmax(0,1.25fr)]"
          >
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
                visible, so the box is as tall as the longest and nothing shifts
                when you switch entries. */}
            <div key={tab.id} className="grid p-6 [grid-template-areas:'info']" aria-live="polite">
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
    </section>
  );
}
