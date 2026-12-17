/**
 * The sky behind the whole page, all CSS (styles/starfield.css), so this
 * renders to plain HTML and ships no JavaScript.
 *
 * - Night: a banded night sky with a blue-flame aurora, a haloed pixel moon,
 *          moonlit clouds, and a twinkling starfield with parallax and the
 *          odd shooting star.
 * - Day:   a banded pixel sky with a sun and drifting pixel clouds.
 *
 * Both are always in the page; the theme (--day in global.css) crossfades them.
 * The pixel art lives in assets/sky/*.svg: as images, the browser caches it
 * once for every page, instead of each page carrying it as inline SVG.
 */
import sun from '../../assets/sky/sun.svg';
import moon from '../../assets/sky/moon.svg';
import smallDay from '../../assets/sky/cloud-small-day.svg';
import wideDay from '../../assets/sky/cloud-wide-day.svg';
import puffDay from '../../assets/sky/cloud-puff-day.svg';
import smallNight from '../../assets/sky/cloud-small-night.svg';
import wideNight from '../../assets/sky/cloud-wide-night.svg';
import puffNight from '../../assets/sky/cloud-puff-night.svg';

const art = {
  day: { small: smallDay, wide: wideDay, puff: puffDay },
  night: { small: smallNight, wide: wideNight, puff: puffNight },
};
type CloudShape = keyof typeof art.day;
type Cloud = { shape: CloudShape; top: string; width: number; delay: string; speed: string };

// Where each day cloud sits: depth (parallax group), height, size, and how far
// into its drift it starts, so they're spread across the sky from the start.
const dayClouds: (Cloud & { depth: 1 | 2 | 3 })[] = [
  { shape: 'wide', depth: 1, top: '9%', width: 180, delay: '-40s', speed: '210s' },
  { shape: 'small', depth: 1, top: '27%', width: 90, delay: '-150s', speed: '240s' },
  { shape: 'puff', depth: 2, top: '18%', width: 140, delay: '-95s', speed: '170s' },
  { shape: 'wide', depth: 2, top: '46%', width: 220, delay: '-20s', speed: '190s' },
  { shape: 'small', depth: 3, top: '62%', width: 110, delay: '-120s', speed: '150s' },
  { shape: 'puff', depth: 3, top: '78%', width: 160, delay: '-60s', speed: '160s' },
];

// Fewer, slower clouds at night, a shade lighter than the sky, moonlit on top.
const nightClouds: Cloud[] = [
  { shape: 'wide', top: '24%', width: 230, delay: '-70s', speed: '300s' },
  { shape: 'puff', top: '52%', width: 170, delay: '-200s', speed: '260s' },
  { shape: 'small', top: '70%', width: 120, delay: '-30s', speed: '230s' },
];

function CloudImg({ c, tone, className = 'cloud' }: { c: Cloud; tone: 'day' | 'night'; className?: string }) {
  const img = art[tone][c.shape];
  return (
    <img
      src={img.src}
      alt=""
      width={img.width}
      height={img.height}
      decoding="async"
      className={className}
      style={{ top: c.top, width: c.width, animationDelay: c.delay, animationDuration: c.speed }}
    />
  );
}

export default function Starfield() {
  return (
    <div className="starfield" aria-hidden="true">
      <div className="sky-day">
        <img src={sun.src} alt="" width={sun.width} height={sun.height} decoding="async" className="sun" />
        {([1, 2, 3] as const).map((depth) => (
          <div key={depth} className={`star-depth star-depth-${depth}`}>
            {dayClouds
              .filter((c) => c.depth === depth)
              .map((c, i) => (
                <CloudImg key={i} c={c} tone="day" />
              ))}
          </div>
        ))}
      </div>

      <div className="sky-night">
        <div className="aurora" />
        {[1, 2, 3].map((depth) => (
          <div key={depth} className={`star-depth star-depth-${depth}`}>
            <i className={`stars stars-${depth}a`} />
            <i className={`stars stars-${depth}b`} />
            {depth === 3 && <i className="stars stars-big" />}
          </div>
        ))}
        <img src={moon.src} alt="" width={moon.width} height={moon.height} decoding="async" className="moon" />
        {nightClouds.map((c, i) => (
          <CloudImg key={i} c={c} tone="night" className="cloud night-cloud" />
        ))}
        <i className="shooting-star" />
        <i className="shooting-star shooting-star-2" />
      </div>
    </div>
  );
}
