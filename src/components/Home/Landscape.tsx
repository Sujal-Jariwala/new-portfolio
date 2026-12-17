// A stepped pixel landscape built from a few sine waves. Deterministic, so the
// server and client render the same thing.
const COLS = 200;
const ROWS = 56;

// `fill` is a class from global.css (land-*), so day and night can repaint it.
type Rect = { x: number; y: number; w: number; h: number; fill: string };

function ridge(fn: (x: number) => number) {
  return Array.from({ length: COLS }, (_, x) => Math.max(0, Math.round(fn(x))));
}

function build() {
  const rects: Rect[] = [];

  // Merge neighbouring columns of equal height into one rect.
  const addColumns = (heights: number[], fill: string, cap?: { min: number; fill: string }) => {
    let x = 0;
    while (x < COLS) {
      let run = 1;
      while (x + run < COLS && heights[x + run] === heights[x]) run++;
      const h = heights[x];
      rects.push({ x, y: ROWS - h, w: run, h, fill });
      if (cap && h >= cap.min) rects.push({ x, y: ROWS - h, w: run, h: Math.min(3, h - cap.min + 1), fill: cap.fill });
      x += run;
    }
  };

  const far = ridge((x) => 26 + 9 * Math.sin(x * 0.055 + 1.2) + 6 * Math.sin(x * 0.17) + 3 * Math.sin(x * 0.41));
  const mid = ridge((x) => 15 + 5 * Math.sin(x * 0.09 + 3) + 3 * Math.sin(x * 0.23 + 1));
  const near = ridge((x) => 7 + 2 * Math.sin(x * 0.13 + 0.5) + 1.5 * Math.sin(x * 0.37));

  // Night: blue-flame glow on the snow caps, for the partner's sake.
  // Day: hazy peaks, green hills and a scatter of flowers.
  addColumns(far, 'land-far', { min: 35, fill: 'land-cap' });
  addColumns(mid, 'land-mid');
  addColumns(near, 'land-near');
  near.forEach((h, x) => rects.push({ x, y: ROWS - h, w: 1, h: 1, fill: x % 7 === 0 ? 'land-spark' : 'land-edge' }));
  rects.push({ x: 0, y: ROWS - 2, w: COLS, h: 2, fill: 'land-ground' });
  return rects;
}

// One <path> per colour class rather than hundreds of <rect>s.
const paths = new Map<string, string>();
for (const r of build()) paths.set(r.fill, (paths.get(r.fill) ?? '') + `M${r.x} ${r.y}h${r.w}v${r.h}h-${r.w}z`);

export default function Landscape() {
  return (
    <svg
      className="pointer-events-none absolute inset-x-0 bottom-0 h-[clamp(180px,26vh,300px)] w-full"
      viewBox={`0 0 ${COLS} ${ROWS}`}
      preserveAspectRatio="xMidYMax slice"
      shapeRendering="crispEdges"
      aria-hidden="true"
    >
      {[...paths].map(([fill, d]) => (
        <path key={fill} className={fill} d={d} />
      ))}
    </svg>
  );
}
