/**
 * The bits of motion CSS can't do on its own. The animations themselves live in
 * global.css (and the starfield is pure CSS in starfield.css). Loaded once by
 * Layout.astro.
 *
 * - [data-reveal]: marked data-revealed once it scrolls into view, which starts
 *                  its CSS entrance animation (played once, in full)
 * - section, article: animations inside pause while far off screen, so
 *                  hidden embers and demos cost nothing
 * - [data-tilt]:   leans towards the pointer
 * - .btn:          drifts slightly towards the pointer
 * - embers:        blue pixel embers trail the cursor and burst on click.
 *                  Anything can trigger a burst with
 *                  dispatchEvent(new CustomEvent('ember-burst', { detail: { x, y, count, power } }))
 */

const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const finePointer = matchMedia('(hover: hover) and (pointer: fine)').matches;

/* ---------- scroll reveal ---------- */

function setupReveal() {
  const pending = document.querySelectorAll<HTMLElement>('[data-reveal]:not([data-revealed])');
  if (reduce || !('IntersectionObserver' in window)) {
    pending.forEach((el) => el.setAttribute('data-revealed', ''));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      // Elements that arrive together come in one after another, top-left first.
      entries
        .filter((e) => e.isIntersecting)
        .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top || a.boundingClientRect.left - b.boundingClientRect.left)
        .forEach((e, i) => {
          const el = e.target as HTMLElement;
          el.style.setProperty('--d', `${Math.min(i, 8) * 90}ms`);
          el.setAttribute('data-revealed', '');
          observer.unobserve(el);
        });
    },
    { threshold: 0.1, rootMargin: '0px 0px -5% 0px' },
  );
  pending.forEach((el) => observer.observe(el));

  // Islands can put reveal elements back later (the Poké Ball shelf after
  // "Return", the bag after "Close"): watch those too, or they'd stay hidden.
  new MutationObserver((records) => {
    for (const r of records) {
      for (const node of r.addedNodes) {
        if (!(node instanceof HTMLElement)) continue;
        const found = node.matches('[data-reveal]:not([data-revealed])') ? [node] : [];
        found.push(...node.querySelectorAll<HTMLElement>('[data-reveal]:not([data-revealed])'));
        found.forEach((el) => observer.observe(el));
      }
    }
  }).observe(document.body, { childList: true, subtree: true });
}

/* ---------- tilt cards and magnetic buttons ---------- */

function setupPointerEffects() {
  if (reduce || !finePointer) return;

  let tilted: HTMLElement | null = null;
  let pulled: HTMLElement | null = null;

  const resetTilt = (el: HTMLElement) => {
    el.style.removeProperty('--rx');
    el.style.removeProperty('--ry');
  };

  // Pointer events can fire several times per frame; only the latest one
  // matters, so the work runs once per animation frame, reading every
  // position before writing any style (no forced layouts).
  let latest: PointerEvent | null = null;
  let queued = false;

  const update = () => {
    queued = false;
    const e = latest;
    if (!e) return;
    const target = e.target instanceof Element ? e.target : null;
    const card = target?.closest<HTMLElement>('[data-tilt]') ?? null;
    const btn = target?.closest<HTMLElement>('.btn') ?? null;

    // Reads
    const cardRect = card?.getBoundingClientRect();
    const btnRect = btn?.getBoundingClientRect();

    // Writes
    if (tilted && tilted !== card) resetTilt(tilted);
    tilted = card;
    if (card && cardRect) {
      const x = (e.clientX - cardRect.left) / cardRect.width;
      const y = (e.clientY - cardRect.top) / cardRect.height;
      card.style.setProperty('--rx', `${((0.5 - y) * 6).toFixed(2)}deg`);
      card.style.setProperty('--ry', `${((x - 0.5) * 8).toFixed(2)}deg`);
      card.style.setProperty('--gx', `${(x * 100).toFixed(1)}%`);
      card.style.setProperty('--gy', `${(y * 100).toFixed(1)}%`);
    }

    if (pulled && pulled !== btn) pulled.style.translate = '';
    pulled = btn;
    if (btn && btnRect) {
      const dx = e.clientX - (btnRect.left + btnRect.width / 2);
      const dy = e.clientY - (btnRect.top + btnRect.height / 2);
      btn.style.translate = `${(dx * 0.2).toFixed(1)}px ${(dy * 0.3).toFixed(1)}px`;
    }
  };

  document.addEventListener(
    'pointermove',
    (e) => {
      latest = e;
      if (!queued) {
        queued = true;
        requestAnimationFrame(update);
      }
    },
    { passive: true },
  );

  // Pointer left the window: let everything settle.
  document.addEventListener('pointerout', (e) => {
    if (e.relatedTarget) return;
    if (tilted) resetTilt(tilted);
    if (pulled) pulled.style.translate = '';
    tilted = pulled = null;
    latest = null;
  });
}

/* ---------- hello, fellow dev ---------- */

// A note in the console for anyone who opens DevTools, once per visit.
function greet() {
  try {
    if (sessionStorage.getItem('greeted')) return;
    sessionStorage.setItem('greeted', '1');
  } catch {
    return;
  }
  const title = 'font: 700 15px monospace; color: #73eff7; background: #10111d; padding: 8px 12px; text-shadow: 2px 2px 0 #3b5dc9;';
  const body = 'font: 13px monospace; color: #94b0c2;';
  console.log('%c✦ A wild developer appeared! ✦', title);
  console.log(
    '%cPeeking under the hood? This site is Astro + React islands, and the motion is mostly plain CSS.\n' +
      'Mega Charizard X is my favourite Pokémon. Try ↑↑↓↓←→←→BA, or open the Poké Ball on the home page.\n' +
      'Say hi: thisisjariwalasujal@gmail.com',
    body,
  );
}

/* ---------- your partner, following along ---------- */

// The partner in the bottom-right corner (Layout.astro) hops when it changes,
// and steps aside when the footer's links scroll into view.
function setupFollower() {
  const follower = document.querySelector<HTMLElement>('.partner-follower');
  if (!follower) return;
  addEventListener('partner-change', () => {
    follower.classList.remove('hop');
    void follower.offsetWidth; // restart the animation
    follower.classList.add('hop');
  });
  follower.addEventListener('animationend', (e) => {
    if (e.animationName === 'follower-hop') follower.classList.remove('hop');
  });
  const footer = document.querySelector('body > footer, footer');
  if (footer) {
    new IntersectionObserver(([entry]) => document.documentElement.classList.toggle('footer-in-view', entry.isIntersecting)).observe(footer);
  }
}

/* ---------- pause what can't be seen ---------- */

// CSS animations keep running (and costing style work) even when scrolled far
// away. When a section or card is more than 200px off screen, its looping
// animations are paused through the Web Animations API, and the same ones
// resume before it comes back into view, so nothing looks different. (A CSS
// rule like `[paused] * { animation-play-state: paused }` would restyle the
// whole subtree on every toggle, which made scrolling stutter.)
function setupOffscreenPause() {
  if (!('IntersectionObserver' in window) || !Element.prototype.getAnimations) return;
  const paused = new WeakMap<Element, Animation[]>();
  const observer = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        const el = e.target;
        if (e.isIntersecting) {
          paused.get(el)?.forEach((a) => a.play());
          paused.delete(el);
        } else if (!paused.has(el)) {
          // Only endless loops (embers, blinking, demos). One-shot entrances
          // are left alone so they always finish, and never replay.
          const running = el
            .getAnimations({ subtree: true })
            .filter((a) => a.playState === 'running' && a.effect?.getComputedTiming().iterations === Infinity);
          running.forEach((a) => a.pause());
          paused.set(el, running);
        }
      }
    },
    { rootMargin: '200px 0px' },
  );
  document.querySelectorAll('section, article').forEach((el) => observer.observe(el));
}

/* ---------- blue embers ---------- */

/** Colours an ember cools through, hottest first. */
type Ramp = [string, string, string, string];
type Ember = { x: number; y: number; vx: number; vy: number; life: number; decay: number; size: number; ramp?: Ramp };

const P = 3; // one canvas pixel = 3 CSS pixels, like the starfield

function setupEmbers() {
  if (reduce) return;

  const canvas = document.createElement('canvas');
  canvas.className = 'ember-layer';
  canvas.setAttribute('aria-hidden', 'true');
  document.body.append(canvas);
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  let embers: Ember[] = [];
  let raf = 0;

  const resize = () => {
    canvas.width = Math.ceil(innerWidth / P);
    canvas.height = Math.ceil(innerHeight / P);
  };
  resize();
  addEventListener('resize', resize);

  // By default a hot white core, cooling through cyan and blue: blue flames.
  // A burst can bring its own ramp (a partner's colours, say).
  const BLUE: Ramp = ['#f4f4f4', '#73eff7', '#41a6f6', '#3b5dc9'];
  const colour = (life: number, [a, b, c, d]: Ramp = BLUE) => (life > 0.8 ? a : life > 0.55 ? b : life > 0.3 ? c : d);

  const tick = () => {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    embers = embers.filter((p) => (p.life -= p.decay) > 0);
    for (const p of embers) {
      p.x += p.vx;
      p.y += p.vy;
      p.vx *= 0.94;
      p.vy = p.vy * 0.94 - 0.025; // flames rise
      ctx.globalAlpha = Math.min(1, p.life * 1.6);
      ctx.fillStyle = colour(p.life, p.ramp);
      ctx.fillRect(Math.round(p.x), Math.round(p.y), p.size, p.size);
    }
    ctx.globalAlpha = 1;
    raf = embers.length ? requestAnimationFrame(tick) : 0;
  };
  const start = () => {
    if (!raf) raf = requestAnimationFrame(tick);
  };

  const burst = (cx: number, cy: number, count: number, power = 1, ramp?: Ramp) => {
    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = (0.5 + Math.random() * 1.3) * power;
      embers.push({
        x: cx / P,
        y: cy / P,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 0.3,
        life: 1,
        decay: 0.018 + Math.random() * 0.02,
        size: Math.random() < 0.3 ? 2 : 1,
        ramp,
      });
    }
    start();
  };

  // A trail while the mouse moves, roughly one ember every 14px of travel.
  if (finePointer) {
    let lastX = -100;
    let lastY = -100;
    addEventListener(
      'pointermove',
      (e) => {
        if (e.pointerType !== 'mouse' || Math.hypot(e.clientX - lastX, e.clientY - lastY) < 14) return;
        lastX = e.clientX;
        lastY = e.clientY;
        embers.push({
          x: e.clientX / P,
          y: e.clientY / P,
          vx: (Math.random() - 0.5) * 0.3,
          vy: -0.15 - Math.random() * 0.3,
          life: 0.9,
          decay: 0.03 + Math.random() * 0.02,
          size: 1,
        });
        start();
      },
      { passive: true },
    );
  }

  addEventListener('pointerdown', (e) => burst(e.clientX, e.clientY, 12), { passive: true });
  addEventListener('ember-burst', (e) => {
    const { x, y, count = 40, power = 2, ramp } = (e as CustomEvent).detail ?? {};
    if (typeof x === 'number' && typeof y === 'number') burst(x, y, count, power, Array.isArray(ramp) && ramp.length === 4 ? (ramp as Ramp) : undefined);
  });
}

greet();
setupFollower();
setupReveal();
setupOffscreenPause();
setupPointerEffects();
setupEmbers();
