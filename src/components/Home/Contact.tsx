import PixelArt from '../common/PixelArt';
import SectionHead from '../common/SectionHead';
import { mail, star } from '../../data/sprites';
import { contacts } from '../../data/portfolio';
import { reveal } from '../common/reveal';

export default function Contact() {
  return (
    <section id="contact" className="section-pad">
      <div className="container-px">
        <SectionHead num="06" title="Save point" />

        <div {...reveal('pop')} className="pixel-box flex flex-col items-center gap-5 overflow-hidden bg-panel/95 px-6 pt-14 pb-8 text-center [--bc:var(--color-ink)]">
          <PixelArt sprite={star} scale={4} className="absolute top-7 left-[12%] animate-blink [animation-duration:1.6s]" />
          <PixelArt sprite={star} scale={3} className="absolute top-[60%] right-[10%] animate-blink [animation-delay:.5s] [animation-duration:1.6s]" />
          <PixelArt sprite={star} scale={3} className="absolute bottom-6 left-[22%] animate-blink [animation-delay:1s] [animation-duration:1.6s]" />
          {/* Your partner keeping watch in the corner (or its Poké Ball, if it's still inside: see lib/partner-css.ts). */}
          <span className="partner-sprite absolute right-5 bottom-4 h-[90px] w-[96px] max-sm:hidden" aria-hidden="true" />

          <PixelArt sprite={mail} scale={7} className="animate-hover drop-shadow-[5px_5px_0_var(--color-shadow)]" />
          <h3 className="text-[clamp(14px,2.4vw,22px)] leading-[1.6] text-flame [text-shadow:4px_4px_0_var(--color-shadow)]">
            Want to team up on a quest?
          </h3>
          <p className="max-w-[46ch] text-2xl text-muted">
            I'm always up for talking about interesting problems, from front-end polish to storage internals.
          </p>
          <div className="mt-2 flex flex-wrap justify-center gap-4">
            {contacts.map((c, i) => {
              const external = c.href.startsWith('http');
              return (
                <a
                  key={c.label}
                  className={`btn ${i === 0 ? 'btn-primary' : ''}`}
                  href={c.href}
                  target={external ? '_blank' : undefined}
                  rel={external ? 'noopener' : undefined}
                >
                  <span className="arrow">▶</span> {c.label}
                </a>
              );
            })}
          </div>
          <p className="mt-2 font-display text-[9px] text-lime uppercase">
            <span className="animate-blink">■</span> Progress saved
          </p>
        </div>
      </div>
    </section>
  );
}
