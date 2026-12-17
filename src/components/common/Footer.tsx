import PixelArt from './PixelArt';
import { megaX } from '../../data/sprites';
import { profile } from '../../data/portfolio';

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="container-px flex flex-wrap items-center justify-between gap-3 pt-16 pb-10 text-[19px] text-dim">
      <p>
        © {year} {profile.name} · Built with Preact + Astro · Fuelled by <span className="text-flame">blue flames</span>
      </p>
      <p className="tracking-[0.15em] opacity-50" title="try it">
        ↑↑↓↓←→←→BA
      </p>
      {/* Mega Charizard X gives you a lift back to the top of whatever page you're on.
          "#top" needs no matching id: browsers scroll to the top of the document for it. */}
      <a href="#top" className="group flex items-center gap-3 font-display text-[9px] text-muted uppercase no-underline hover:text-flame">
        <PixelArt sprite={megaX} scale={1} className="drop-shadow-[0_0_6px_rgb(65_166_246/0.7)] group-hover:animate-float" />
        Fly back to start
      </a>
    </footer>
  );
}
