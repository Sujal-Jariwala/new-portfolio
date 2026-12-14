import PixelArt from './PixelArt';
import { pokeball } from '../../data/sprites';
import { reveal } from './reveal';

interface Props {
  num: string;
  title: string;
  lead?: string;
}

export default function SectionHead({ num, title, lead }: Props) {
  return (
    <>
      <header {...reveal()} className="mb-12 flex items-center gap-[18px]">
        <PixelArt sprite={pokeball} scale={1} className="reveal-pop -mr-1.5 shrink-0" />
        <span className="reveal-pop bg-gold px-2 pt-2 pb-[7px] font-display text-xs text-bg">{num}</span>
        <h2 className="text-[clamp(18px,3vw,28px)] uppercase [text-shadow:4px_4px_0_var(--color-shadow)]">{title}</h2>
        <span className="pixel-rule reveal-rule flex-1" aria-hidden="true" />
      </header>
      {lead && <p {...reveal()} className="-mt-7 mb-10 max-w-[60ch] text-muted">{lead}</p>}
    </>
  );
}
