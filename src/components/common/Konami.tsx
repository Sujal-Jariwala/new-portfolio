import { useEffect, useState, type CSSProperties } from 'react';
import { setMega } from '../../scripts/mega';

const CODE = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];

type Ember = { id: number; left: number; delay: number; time: number };

/** ↑ ↑ ↓ ↓ ← → ← → B A rains blue flames, and Mega Evolves your partner for good. */
export default function Konami() {
  const [toast, setToast] = useState(false);
  const [embers, setEmbers] = useState<Ember[]>([]);

  useEffect(() => {
    let pos = 0;
    let timer = 0;
    const onKey = (e: KeyboardEvent) => {
      const key = e.key.length === 1 ? e.key.toLowerCase() : e.key;
      pos = key === CODE[pos] ? pos + 1 : key === CODE[0] ? 1 : 0;
      if (pos < CODE.length) return;
      pos = 0;

      setToast(true);
      setMega(true);
      clearTimeout(timer);
      timer = window.setTimeout(() => setToast(false), 2400);

      if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      const now = Date.now();
      setEmbers(
        Array.from({ length: 44 }, (_, i) => ({
          id: now + i,
          left: Math.random() * 100,
          delay: Math.random() * 0.8,
          time: 1.4 + Math.random() * 1.2,
        })),
      );
    };
    addEventListener('keydown', onKey);
    return () => {
      removeEventListener('keydown', onKey);
      clearTimeout(timer);
    };
  }, []);

  return (
    <>
      <div
        role="status"
        aria-live="polite"
        className={`fixed top-24 left-1/2 z-[120] bg-flame px-[18px] py-3.5 font-display text-[11px] whitespace-nowrap text-bg shadow-[0_0_0_4px_var(--color-ink),4px_4px_0_4px_var(--color-shadow)] transition-transform duration-200 ease-[steps(4)] ${toast ? 'visible -translate-x-1/2 translate-y-0' : 'invisible -translate-x-1/2 -translate-y-[400%]'}`}
      >
        {toast ? '★ MEGA EVOLUTION UNLOCKED ★' : ''}
      </div>
      {embers.map((e) => (
        // A falling blue flame: three stacked pixels of heat.
        <span
          key={e.id}
          className="pointer-events-none fixed -top-6 z-[110] size-3 animate-fall bg-flame shadow-[0_-12px_0_0_var(--color-azure),0_-24px_0_0_var(--color-cobalt),inset_0_0_0_3px_#b8f8ff]"
          style={{ left: `${e.left}vw`, animationDelay: `${e.delay}s`, '--t': `${e.time}s` } as CSSProperties}
          onAnimationEnd={() => setEmbers((all) => all.filter((x) => x.id !== e.id))}
        />
      ))}
    </>
  );
}
