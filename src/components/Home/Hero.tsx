import { useEffect, useState, type CSSProperties, type ReactNode } from "react";
import PixelArt from "../common/PixelArt";
import BrandIcon from "../common/BrandIcon";
import { avatar, heart, megaX } from "../../data/sprites";
import { contacts, profile } from "../../data/portfolio";

// Blue embers drifting up from the ground. Positions come from the index so the
// server and the client agree.
const embers = Array.from({ length: 22 }, (_, i) => ({
  left: (i * 37 + 11) % 100,
  delay: (i * 0.73) % 6,
  time: 4 + ((i * 1.3) % 4),
  size: i % 3 === 0 ? 8 : 4,
}));

/** A pixel envelope outline in the current text colour, for the email link. */
function Envelope() {
  return (
    <svg
      viewBox="0 0 12 9"
      width={24}
      height={18}
      fill="currentColor"
      shapeRendering="crispEdges"
      aria-hidden="true"
    >
      <path d="M0 0h12v1H0zM0 8h12v1H0zM0 1h1v7H0zM11 1h1v7h-1zM1 1h1v1H1zM10 1h1v1h-1zM2 2h1v1H2zM9 2h1v1H9zM3 3h1v1H3zM8 3h1v1H8zM4 4h1v1H4zM7 4h1v1H7zM5 5h2v1H5z" />
    </svg>
  );
}

/** Splits a word into letters that drop in one after another. */
function dropLetters(word: string, startMs: number) {
  return word.split("").map((ch, i) => (
    <span
      key={i}
      className="inline-block animate-drop"
      style={{ animationDelay: `${startMs + i * 55}ms` }}
    >
      {ch}
    </span>
  ));
}

const panel = "pixel-box bg-panel/95 [--bc:var(--color-ink)]";
const label = "block min-w-6 font-display text-[10px] uppercase text-muted";

/**
 * `children` is the pixel landscape along the bottom. index.astro passes it in
 * as static HTML, so React never hydrates or re-renders its hundreds of rects.
 */
export default function Hero({ children }: { children?: ReactNode }) {
  const [typed, setTyped] = useState(profile.role);
  const [jumps, setJumps] = useState(0);

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const text = profile.role;
    let i = 0;
    let timer = 0;
    setTyped("");
    const tick = () => {
      setTyped(text.slice(0, ++i));
      if (i < text.length) timer = window.setTimeout(tick, 70);
    };
    timer = window.setTimeout(tick, 900);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section
      id="start"
      className="relative flex min-h-svh items-center overflow-hidden pt-[120px] pb-[clamp(220px,30vh,340px)]"
    >
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        {embers.map((e, i) => (
          <span
            key={i}
            className="absolute bottom-[60px] animate-rise bg-flame opacity-0 shadow-[0_0_0_2px_rgb(65_166_246/0.5)]"
            style={
              {
                left: `${e.left}%`,
                width: e.size,
                height: e.size,
                animationDelay: `${e.delay}s`,
                animationDuration: `${e.time}s`,
              } as CSSProperties
            }
          />
        ))}
      </div>

      {/* Every so often, Mega Charizard X glides across the sky (CSS in global.css). */}
      <div className="flyby" aria-hidden="true">
        <span className="flyby-bob">
          <PixelArt sprite={megaX} scale={2} />
        </span>
      </div>

      <div className="container-px relative z-[1] grid items-center gap-14 lg:grid-cols-[1.35fr_1fr] max-lg:gap-12">
        <div>
          <p className="mb-6 animate-enter-up font-display text-[11px] uppercase text-lime">
            <span className="animate-blink">■</span> Player 1 ready
          </p>

          <h1
            aria-label={profile.name}
            className="flex flex-col gap-2.5 text-[clamp(30px,6.2vw,64px)] leading-[1.1] uppercase"
          >
            <span
              aria-hidden="true"
              className="[text-shadow:4px_4px_0_var(--color-navy),8px_8px_0_var(--color-shadow)]"
            >
              {dropLetters(profile.first, 150)}
            </span>
            <span
              aria-hidden="true"
              className="animate-flicker text-flame [text-shadow:4px_4px_0_var(--color-cobalt),8px_8px_0_var(--color-shadow)]"
            >
              {dropLetters(profile.last, 150 + profile.first.length * 55)}
            </span>
          </h1>

          <p
            className="mt-7 mb-8 min-h-[1.4em] animate-enter-up font-display [animation-delay:750ms] text-[clamp(11px,1.6vw,15px)] uppercase text-flame"
            aria-label={`Class: ${profile.role}`}
          >
            <span className="mr-2 text-muted" aria-hidden="true">
              Class:
            </span>
            <span aria-hidden="true">{typed}</span>
            <span className="animate-blink text-gold" aria-hidden="true">
              _
            </span>
          </p>

          <div
            className={`${panel} max-w-[580px] animate-enter-up px-6 [animation-delay:900ms] pt-[22px] pb-[30px] text-2xl`}
          >
            <p className="absolute -top-[18px] left-4 bg-cobalt px-2 py-1.5 font-display text-[9px] shadow-[0_0_0_3px_var(--color-ink)]">
              SUJAL
            </p>
            <p>{profile.intro}</p>
            <span
              className="absolute right-4 bottom-1.5 animate-blink text-base text-flame"
              aria-hidden="true"
            >
              ▼
            </span>
          </div>

          <div className="mt-9 flex animate-enter-up flex-wrap gap-4 [animation-delay:1050ms]">
            <a className="btn btn-primary" href="#quests">
              <span className="arrow">▶</span> View quests
            </a>
            <a className="btn" href="#partner">
              Meet my partner
            </a>
          </div>

          {/* Quick links */}
          <div className="mt-8 flex animate-enter-up flex-wrap items-center gap-4 [animation-delay:1200ms]">
            <span className="font-display text-[9px] text-muted uppercase">
              Find me:
            </span>
            <ul className="flex flex-wrap gap-3">
              {contacts.map((c) => {
                const external = c.href.startsWith("http");
                return (
                  <li key={c.label}>
                    <a
                      href={c.href}
                      target={external ? "_blank" : undefined}
                      rel={external ? "noopener" : undefined}
                      aria-label={c.label}
                      className="group pixel-tile relative grid size-11 place-items-center bg-[#2e3660] text-muted no-underline transition-[translate,color,background-color] duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] hover:-translate-y-1.5 hover:bg-navy hover:text-flame focus-visible:-translate-y-1.5 focus-visible:text-flame"
                    >
                      {c.icon ? (
                        <BrandIcon
                          icon={c.icon}
                          color="currentColor"
                          size={22}
                          className="pointer-events-none"
                        />
                      ) : c.glyph === "mail" ? (
                        <Envelope />
                      ) : (
                        <span
                          className="pt-0.5 font-display text-[13px]"
                          aria-hidden="true"
                        >
                          {c.glyph}
                        </span>
                      )}
                      {/* Pixel tooltip */}
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-x-0 -top-9 flex justify-center"
                      >
                        <span className="translate-y-1 bg-ink px-2 pt-1.5 pb-1 font-display text-[8px] whitespace-nowrap text-bg uppercase opacity-0 shadow-[3px_3px_0_0_var(--color-shadow)] transition-[opacity,translate] duration-200 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100">
                          {c.label}
                        </span>
                      </span>
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>

        {/* Trainer card */}
        <div
          className={`${panel} w-full max-w-[320px] animate-enter-right justify-self-center [animation-delay:450ms] px-5 pt-[18px] pb-4`}
        >
          <div className="mb-3.5 flex justify-between font-display text-[9px] uppercase text-flame">
            <span>Trainer card</span>
            <span className="text-muted">{profile.role}</span>
          </div>
          <button
            type="button"
            aria-label="Make Sujal jump"
            onClick={() => setJumps((n) => n + 1)}
            className="relative grid w-full place-items-center border-0 pt-[18px] pb-2.5 shadow-[inset_0_0_0_4px_var(--color-shadow)] [background:linear-gradient(transparent_82%,var(--color-navy)_82%_86%,transparent_86%),repeating-linear-gradient(90deg,#262c4c_0_12px,#20243d_12px_24px)]"
          >
            {/* The key restarts the jump animation on every click. */}
            <span
              key={jumps}
              className={jumps ? "animate-jump" : "animate-bob"}
            >
              <PixelArt
                sprite={avatar}
                scale={13}
                className="h-auto w-[min(208px,60vw)]"
              />
            </span>
            {jumps > 0 && (
              <span
                key={`p${jumps}`}
                className="absolute top-3.5 right-[18px] animate-plus font-display text-[11px] text-lime [text-shadow:2px_2px_0_var(--color-shadow)]"
                aria-hidden="true"
              >
                +1UP
              </span>
            )}
          </button>

          <div className="mt-4 grid gap-2.5">
            <div className="flex items-center gap-3">
              <span className={label}>HP</span>
              <span className="flex gap-[5px]">
                {Array.from({ length: 5 }, (_, i) => (
                  <PixelArt key={i} sprite={heart} scale={3} />
                ))}
              </span>
            </div>
            <div className="flex items-center gap-3">
              <span className={label}>XP</span>
              <span className="h-3.5 flex-1 bg-shadow p-0.5 shadow-[0_0_0_2px_var(--color-line)]">
                <span className="block h-full w-0 animate-xp [background:repeating-linear-gradient(90deg,var(--color-flame)_0_6px,var(--color-azure)_6px_8px)]" />
              </span>
            </div>
            <a
              href="#partner"
              className="mt-1 flex items-center gap-3 bg-bg-deep p-2 text-ink no-underline shadow-[inset_0_0_0_2px_var(--color-navy)] hover:shadow-[inset_0_0_0_2px_var(--color-flame)]"
            >
              {/* Whoever is out of the Poké Ball, in its current form: plain CSS
                  from <html data-partner data-mega> (lib/partner-css.ts). */}
              <span
                className="partner-sprite h-[60px] w-16 shrink-0"
                aria-hidden="true"
              />
              <span>
                <span className={label}>Partner</span>
                <span className="partner-name mt-1.5 block text-xl" />
                <span className="partner-note block text-base text-gold" />
              </span>
            </a>
          </div>
          <p className="mt-3 text-center text-lg text-dim">click me to jump</p>
        </div>
      </div>

      <div className="pointer-events-none absolute inset-x-0 bottom-[clamp(70px,9vh,110px)] z-[2] flex justify-center">
        <a
          className="pointer-events-auto animate-blink font-display text-xs uppercase text-ink no-underline [animation-duration:1.2s] [text-shadow:3px_3px_0_var(--color-shadow)]"
          href="#partner"
        >
          Press start
        </a>
      </div>
      {children}
    </section>
  );
}
