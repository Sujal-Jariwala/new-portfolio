import { useEffect, useRef, useState, type CSSProperties, type MouseEvent } from "react";
// Imported (not in public/) so Astro fingerprints it and it can be cached forever.
import logo from "../../assets/logo.svg";
import logoDay from "../../assets/logo-day.svg";
import { resume } from "../../data/portfolio";

// No "Start": the logo takes you back to the top. The hero is still watched
// (below), so while you're there nothing is highlighted and the area name
// reads "Start".
const links = [
  { id: "partner", label: "Partner" },
  { id: "inventory", label: "Inventory" },
  { id: "moves", label: "Moves" },
  { id: "quests", label: "Quests" },
  { id: "writing", label: "Writing" },
  { id: "contact", label: "Contact" },
];

/** Three pixel bars, or a pixel X while the menu is open (a 7×7 grid). */
function MenuIcon({ open }: { open: boolean }) {
  const cells = open
    ? [
        [0, 0],
        [1, 1],
        [2, 2],
        [3, 3],
        [4, 4],
        [5, 5],
        [6, 6],
        [6, 0],
        [5, 1],
        [4, 2],
        [2, 4],
        [1, 5],
        [0, 6],
      ]
    : [0, 1, 2, 3, 4, 5, 6].flatMap((x) => [
        [x, 0],
        [x, 3],
        [x, 6],
      ]);
  return (
    <svg
      viewBox="0 0 7 7"
      width="14"
      height="14"
      shapeRendering="crispEdges"
      fill="currentColor"
      aria-hidden="true"
    >
      {cells.map(([x, y]) => (
        <rect key={`${x}-${y}`} x={x} y={y} width="1" height="1" />
      ))}
    </svg>
  );
}

/** 7×7 pixel icons for the day/night switch. */
const SUN = ['...#...', '.#...#.', '..###..', '#.###.#', '..###..', '.#...#.', '...#...'];
const MOON = ['..####.', '.###...', '###....', '###....', '###....', '.###...', '..####.'];
/** An arrow dropping into a tray, for the resume download. */
const DOWNLOAD = ['...#...', '...#...', '.#.#.#.', '..###..', '...#...', '#.....#', '#######'];

/** The resume download also sets off a burst of embers (scripts/motion.ts). */
function burst(e: MouseEvent<HTMLElement>) {
  const r = e.currentTarget.getBoundingClientRect();
  dispatchEvent(new CustomEvent("ember-burst", { detail: { x: r.left + r.width / 2, y: r.top + r.height / 2, count: 28, power: 1.4 } }));
}

function PixelIcon({ rows, className }: { rows: string[]; className?: string }) {
  return (
    <svg viewBox="0 0 7 7" width="14" height="14" shapeRendering="crispEdges" fill="currentColor" aria-hidden="true" className={className}>
      {rows.flatMap((row, y) => [...row].map((c, x) => (c === '#' ? <rect key={`${x}-${y}`} x={x} y={y} width="1" height="1" /> : null)))}
    </svg>
  );
}

/**
 * Day/night switch: the label for the #theme-toggle checkbox in Layout.astro.
 * CSS reads that checkbox and swaps the theme (global.css).
 */
function ThemeToggle() {
  return (
    <label htmlFor="theme-toggle" className="theme-toggle" title="Day / night">
      <PixelIcon rows={MOON} className="theme-track-moon" />
      <PixelIcon rows={SUN} className="theme-track-sun" />
      <span className="theme-knob" aria-hidden="true">
        <PixelIcon rows={MOON} className="theme-knob-moon" />
        <PixelIcon rows={SUN} className="theme-knob-sun" />
      </span>
    </label>
  );
}

export default function Nav() {
  const [active, setActive] = useState<string | null>(null);
  const [hovered, setHovered] = useState<string | null>(null);
  const [bar, setBar] = useState<{ x: number; w: number } | null>(null);
  // Small screens: the links live in a pause-menu box behind a MENU button.
  const [open, setOpen] = useState(false);
  const list = useRef<HTMLUListElement>(null);
  const menu = useRef<HTMLUListElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  const target = hovered ?? active;
  const activeIndex = links.findIndex((l) => l.id === active);

  // Slide the pixel bar under the hovered link, or the current section's.
  useEffect(() => {
    const measure = () => {
      const ul = list.current;
      const link = target
        ? ul?.querySelector<HTMLElement>(`[data-id="${target}"]`)
        : null;
      if (!ul || !link || !link.offsetParent) return setBar(null);
      const a = link.getBoundingClientRect();
      setBar({ x: a.left - ul.getBoundingClientRect().left, w: a.width });
    };
    measure();
    document.fonts?.ready.then(measure);
    addEventListener("resize", measure);
    return () => removeEventListener("resize", measure);
  }, [target]);

  useEffect(() => {
    // The writing and quest pages have no home sections; highlight their link instead.
    if (location.pathname.startsWith("/writings")) {
      setActive("writing");
      return;
    }
    if (location.pathname.startsWith("/quests")) {
      setActive("quests");
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries)
          if (entry.isIntersecting) setActive(entry.target.id);
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    for (const id of ["start", ...links.map((l) => l.id)]) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }
    return () => observer.disconnect();
  }, []);

  // While the menu is open: put focus on the current entry, close on Escape.
  useEffect(() => {
    if (!open) return;
    const current =
      menu.current?.querySelector<HTMLElement>("[aria-current]") ??
      menu.current?.querySelector("a");
    current?.focus({ preventScroll: true });
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      toggle.current?.focus();
    };
    addEventListener("keydown", onKey);
    return () => removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      <header
        // Stays put while the rest of the page transitions between pages.
        style={{ viewTransitionName: "site-nav" } as CSSProperties}
        className="fixed inset-x-0 top-0 z-50 border-b-4 border-shadow bg-bg-deep/90 shadow-[0_4px_0_0_var(--color-navy)] backdrop-blur-sm"
      >
        <div className="container-px relative flex h-[68px] items-center justify-between gap-4">
          <a
            className="group flex items-center gap-3 text-ink no-underline"
            href="/#start"
            aria-label="Sujal Jariwala, back to top"
          >
            {/* assets/logo.svg: a pixel blue flame with an S in its core. By
                day it burns orange (logo-day.svg); CSS crossfades the two. */}
            <span className="nav-logo grid h-11 w-8 shrink-0 group-hover:animate-float">
              <img src={logo.src} alt="" width={32} height={44} className="nav-logo-night h-11 w-8 [image-rendering:pixelated]" />
              <img src={logoDay.src} alt="" width={32} height={44} className="nav-logo-day h-11 w-8 [image-rendering:pixelated]" />
            </span>
            <span className="flex flex-col">
              <span className="text-2xl leading-none text-muted group-hover:text-ink">
                sujal<span className="text-[color:light-dark(#b84a24,#73eff7)]">.exe</span>
              </span>
              {/* Small screens: where you are, like a game's area name. */}
              <span
                key={active ?? "none"}
                aria-hidden="true"
                className="mt-1.5 animate-swap font-display text-[8px] uppercase text-dim lg:hidden"
              >
                <span className="text-flame">▸</span>{" "}
                {activeIndex < 0 ? "Start" : links[activeIndex].label}
              </span>
            </span>
          </a>

          {/* Wide screens: the links sit in the bar. */}
          <nav aria-label="Sections" className="max-lg:hidden">
            <ul
              ref={list}
              className="relative flex gap-1"
              onMouseLeave={() => setHovered(null)}
            >
              {links.map((l) => {
                const isActive = active === l.id;
                return (
                  <li key={l.id}>
                    <a
                      href={`/#${l.id}`}
                      data-id={l.id}
                      onMouseEnter={() => setHovered(l.id)}
                      onFocus={() => setHovered(l.id)}
                      onBlur={() => setHovered(null)}
                      aria-current={isActive ? "true" : undefined}
                      className={`group flex items-center gap-1.5 px-2 py-2.5 font-display text-[10px] uppercase no-underline hover:text-ink focus-visible:text-ink ${isActive ? "text-ink" : "text-muted"}`}
                    >
                      <span
                        aria-hidden="true"
                        className={`animate-nudge text-flame group-hover:visible ${isActive ? "visible" : "invisible"}`}
                      >
                        ▶
                      </span>
                      {l.label}
                    </a>
                  </li>
                );
              })}
              <li
                aria-hidden="true"
                className="pointer-events-none absolute bottom-0 left-0 h-1 shadow-[0_0_10px_rgb(65_166_246/0.8)] transition-[translate,width,opacity] duration-500 ease-[cubic-bezier(0.65,0,0.35,1)] [background:repeating-linear-gradient(90deg,var(--color-flame)_0_8px,var(--color-azure)_8px_12px)]"
                style={{
                  width: bar?.w ?? 0,
                  translate: `${bar?.x ?? 0}px 0`,
                  opacity: bar ? 1 : 0,
                }}
              />
            </ul>
          </nav>

          <div className="flex items-center gap-4">
          {/* Wide screens: the resume, one click to download. Just the icon
              until there's room for its label too. */}
          <a
            href={resume.href}
            download={resume.fileName}
            onClick={burst}
            aria-label="Download resume (PDF)"
            title="Download resume (PDF)"
            className="group pixel-tile flex h-8 items-center gap-2.5 bg-gold px-[11px] font-display text-[9px] text-bg uppercase no-underline transition-[translate,background-color] duration-200 hover:-translate-y-0.5 hover:bg-[color:light-dark(#8f4e06,#ffe0a3)] focus-visible:-translate-y-0.5 max-lg:hidden"
          >
            <PixelIcon rows={DOWNLOAD} className="shrink-0 group-hover:animate-nudge-down" />
            <span className="max-xl:hidden">Resume</span>
          </a>
          <ThemeToggle />

          {/* Small screens: a pause menu. */}
          <button
            ref={toggle}
            type="button"
            aria-expanded={open}
            aria-controls="pause-menu"
            onClick={() => setOpen((o) => !o)}
            className={`pixel-tile mr-[3px] flex items-center gap-2.5 px-3 py-2.5 font-display text-[9px] uppercase lg:hidden ${open ? "bg-flame text-bg" : "bg-panel text-ink"}`}
          >
            <MenuIcon open={open} />
            Menu
          </button>
          </div>

          {open && (
            <nav
              id="pause-menu"
              aria-label="Sections"
              className="pixel-box absolute top-[calc(100%+16px)] right-0 w-[min(250px,calc(100%-8px))] animate-menu-open bg-panel [--bc:var(--color-flame)] lg:hidden"
            >
              <p className="flex items-center justify-between border-b-4 border-shadow bg-bg-deep px-4 py-3 font-display text-[8px] uppercase text-dim">
                <span>
                  <span className="text-flame">■</span> Menu
                </span>
                <span>
                  {String(activeIndex + 1).padStart(2, "0")}/
                  {String(links.length).padStart(2, "0")}
                </span>
              </p>
              <ul ref={menu} className="py-2">
                {links.map((l, i) => {
                  const isActive = active === l.id;
                  return (
                    <li
                      key={l.id}
                      className="animate-menu-item"
                      style={{ animationDelay: `${120 + i * 45}ms` }}
                    >
                      <a
                        href={`/#${l.id}`}
                        onClick={() => setOpen(false)}
                        aria-current={isActive ? "true" : undefined}
                        className={`group flex items-center gap-3 px-4 py-3.5 font-display text-[11px] uppercase no-underline outline-none focus-visible:bg-panel-2 focus-visible:text-ink active:bg-panel-2 ${isActive ? "text-ink" : "text-muted"}`}
                      >
                        <span
                          aria-hidden="true"
                          className={`animate-nudge text-flame group-focus-visible:visible group-active:visible ${isActive ? "visible" : "invisible"}`}
                        >
                          ▶
                        </span>
                        <span className="flex-1">{l.label}</span>
                        <span
                          aria-hidden="true"
                          className="text-[8px] text-dim"
                        >
                          {String(i + 1).padStart(2, "0")}
                        </span>
                      </a>
                    </li>
                  );
                })}
              </ul>
              {/* The resume: downloads, rather than jumping to a section. */}
              <a
                href={resume.href}
                download={resume.fileName}
                onClick={(e) => {
                  burst(e);
                  setOpen(false);
                }}
                className="animate-menu-item flex items-center gap-3 border-t-4 border-shadow bg-gold px-4 py-3.5 font-display text-[11px] text-bg uppercase no-underline outline-none focus-visible:bg-[color:light-dark(#8f4e06,#ffe0a3)]"
                style={{ animationDelay: `${120 + links.length * 45}ms` }}
              >
                <PixelIcon rows={DOWNLOAD} />
                <span className="flex-1">Resume</span>
                <span aria-hidden="true" className="text-[8px] opacity-70">PDF</span>
              </a>
            </nav>
          )}
        </div>
      </header>

      {/* Tap anywhere outside the menu to close it. */}
      {open && (
        <div
          aria-hidden="true"
          onClick={() => setOpen(false)}
          className="fixed inset-0 z-40 bg-bg-deep/55 lg:hidden"
        />
      )}
    </>
  );
}
