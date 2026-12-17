import { useEffect, useRef, useState, type CSSProperties } from 'react';
import PixelArt from './PixelArt';
import type { Quest } from '../../data/portfolio';
import { database, magnifier, scroll } from '../../data/sprites';
import { reveal } from './reveal';

const spriteFor = { scroll, database, magnifier };

const screen = 'bg-bg-deep p-4 shadow-[inset_0_0_0_3px_var(--color-shadow),inset_0_0_0_6px_var(--color-panel-2)]';
const kicker = 'mb-3 font-display text-[9px] text-lime uppercase';

/**
 * Quest cards in a two-column grid, each with its little live demo. Used by the
 * home page (featured quests) and /quests (all of them).
 */
export default function QuestGrid({ quests }: { quests: Quest[] }) {
  return (
    // auto-rows-fr: every row is as tall as the tallest card, so all cards are
    // the same size and none looks more important than another.
    <div className="grid items-stretch gap-10 lg:auto-rows-fr lg:grid-cols-2">
      {quests.map((q, i) => (
        <QuestCard key={q.id} quest={q} from={i % 2 ? 'right' : 'left'} />
      ))}
    </div>
  );
}

function QuestCard({ quest: q, from }: { quest: Quest; from: 'left' | 'right' }) {
  const cleared = q.status === 'cleared';
  return (
    <article
      {...reveal(from)}
      data-tilt
      className="pixel-box flex flex-col gap-[22px] bg-panel/95 p-6 hover:[--bc:var(--color-flame)] max-[420px]:p-[18px]"
    >
      <div className="flex items-center justify-between gap-3">
        <span className="font-display text-[10px] text-muted uppercase">Quest {q.number}</span>
        <span className={`chip ${cleared ? '[--chip-bg:var(--color-gold)]' : 'animate-pulse-blue [--chip-bg:var(--color-flame)]'}`}>
          {cleared ? '★ Cleared' : '◆ In progress'}
        </span>
      </div>

      <div className="flex items-center gap-5">
        <PixelArt
          sprite={spriteFor[q.sprite]}
          scale={5}
          className="shrink-0 drop-shadow-[4px_4px_0_var(--color-shadow)] max-[420px]:h-auto max-[420px]:w-[50px]"
        />
        <div>
          <h3 className="text-[clamp(14px,1.9vw,19px)] leading-normal">{q.title}</h3>
          <p className="mt-1.5 text-flame uppercase">{q.subtitle}</p>
        </div>
      </div>

      <p className="text-[23px] text-body">{q.desc}</p>

      {q.id === 'resumetop' && <ResumeDemo />}
      {q.id === 'lsm' && <WalDemo />}
      {q.id === 'minigrep' && <GrepDemo />}

      <div>
        <p className={kicker}>{cleared ? 'Objectives' : 'Chapters'}</p>
        <ul className="grid gap-2.5">
          {q.objectives.map((o) => (
            <li key={o.label} className={`flex items-center gap-3 ${o.done ? '' : 'animate-blink text-dim [animation-duration:1.6s]'}`}>
              <span
                aria-hidden="true"
                className={`grid size-[22px] shrink-0 place-items-center text-xl leading-none shadow-[inset_0_0_0_3px_currentColor] ${o.done ? 'text-lime' : ''}`}
              >
                {o.done ? '✓' : '?'}
              </span>
              <span>
                {o.label}
                <span className="sr-only">{o.done ? ' (done)' : ' (not yet)'}</span>
              </span>
            </li>
          ))}
        </ul>
      </div>

      {(q.stack?.length || q.links.length > 0) && (
        <div className="mt-auto flex flex-wrap items-center justify-between gap-4 pt-1.5">
          {q.stack && (
            <p className="flex gap-2">
              {q.stack.map((s) => (
                <span key={s} className="chip">
                  {s}
                </span>
              ))}
            </p>
          )}
          {q.links.map((l) => (
            <a key={l.href} className="btn btn-primary" href={l.href} target="_blank" rel="noopener">
              <span className="arrow">▶</span> {l.label}
            </a>
          ))}
        </div>
      )}
    </article>
  );
}

/** A resume whose lines write themselves, with AI and PDF badges. Decorative. */
function ResumeDemo() {
  const lines = [
    ['88%', '0s'],
    ['72%', '.4s'],
    ['94%', '.8s'],
    ['60%', '1.2s'],
  ];
  return (
    <div className={`${screen} flex items-stretch gap-4`} aria-hidden="true">
      <div className="grid flex-1 gap-2 bg-[#f4f4f4] p-3">
        <span className="block h-2.5 w-[45%] bg-red" />
        {lines.map(([w, d]) => (
          <span key={d} className="block h-1.5 w-0 animate-write bg-muted" style={{ '--w': w, animationDelay: d } as CSSProperties} />
        ))}
      </div>
      <div className="flex flex-col justify-between gap-2.5 font-display text-[9px]">
        <span className="animate-blink bg-gold p-2 text-center text-bg">✦ AI</span>
        <span className="bg-red p-2 text-center text-[#f4f4f4]">PDF ↓</span>
      </div>
    </div>
  );
}

/** A terminal that runs minigrep and prints the matches (README sample). Decorative. */
function GrepDemo() {
  const hit = 'text-flame';
  return (
    <div className={`${screen} font-body text-[19px] leading-[1.35] max-[420px]:text-[16px]`} aria-hidden="true">
      <div className="mb-3 flex gap-1.5">
        <span className="size-2.5 bg-red" />
        <span className="size-2.5 bg-gold" />
        <span className="size-2.5 bg-grass" />
      </div>
      <p className="flex text-ink">
        <span className="mr-2 text-lime">$</span>
        <span className="inline-block w-0 animate-write overflow-hidden whitespace-nowrap" style={{ '--w': '29ch' } as CSSProperties}>
          cargo run -- <span className={hit}>rust</span> poem.txt
        </span>
      </p>
      <p className="mt-1.5 text-muted [animation:grep-out-1_4s_steps(1)_infinite]">
        The word <span className={hit}>rust</span> exists on line 2 at index 5
      </p>
      <p className="text-muted [animation:grep-out-2_4s_steps(1)_infinite]">
        The word <span className={hit}>rust</span> exists on line 7 at index 1
      </p>
    </div>
  );
}

const CELLS = 14;
const COLORS = ['#a7f070', '#73eff7', '#ffcd75', '#41a6f6', '#ef7d57'];

/** Records append to a log, then a sync marks them durable. Decorative. */
function WalDemo() {
  const [cells, setCells] = useState<string[]>([]);
  const [total, setTotal] = useState(0);
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let filled: string[] = [];
    let count = 0;
    let id = 0;
    const step = () => {
      if (filled.length === CELLS) filled = [];
      filled = [...filled, COLORS[count % COLORS.length]];
      count++;
      setCells(filled);
      setTotal(count);
    };
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
      for (let i = 0; i < 8; i++) step();
      return;
    }
    // Only tick while on (or near) screen; it picks up where it left off.
    const observer = new IntersectionObserver(
      ([e]) => {
        clearInterval(id);
        if (e.isIntersecting) id = window.setInterval(step, 420);
      },
      { rootMargin: '200px 0px' },
    );
    if (root.current) observer.observe(root.current);
    return () => {
      observer.disconnect();
      clearInterval(id);
    };
  }, []);

  // Every fourth record triggers a sync that makes everything before it durable.
  const synced = Math.floor(cells.length / 4) * 4;
  const justSynced = cells.length > 0 && cells.length % 4 === 0;

  return (
    <div ref={root} className={screen} aria-hidden="true">
      <div className="flex items-center gap-3">
        <span className="bg-orange p-1.5 font-display text-[9px] text-bg">WAL</span>
        <div className="grid flex-1 grid-cols-[repeat(14,1fr)] gap-[3px] bg-shadow p-[3px]">
          {Array.from({ length: CELLS }, (_, i) => (
            <span
              key={i}
              className={`h-[18px] ${i < cells.length ? 'shadow-[inset_0_-3px_0_0_rgb(0_0_0/0.3)]' : ''}`}
              style={{ background: i < synced ? '#3b5dc9' : i < cells.length ? cells[i] : 'light-dark(#dfe7f2, #1c2038)' }}
            />
          ))}
        </div>
      </div>
      <p className="mt-2.5 flex justify-between text-[19px] text-muted">
        <span className={justSynced ? 'text-flame' : undefined}>{justSynced ? 'fsync ✓ durable' : 'append-only log'}</span>
        <span>records: {total}</span>
      </p>
    </div>
  );
}
