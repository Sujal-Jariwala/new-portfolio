import type { CSSProperties } from 'react';
import { spriteRects, type Sprite } from '../../data/sprites';

interface Props {
  sprite: Sprite;
  scale?: number;
  label?: string;
  className?: string;
  style?: CSSProperties;
}

export default function PixelArt({ sprite, scale = 4, label, className, style }: Props) {
  const { width, height, rects } = spriteRects(sprite);
  // One <path> per colour rather than a <rect> per run: the same pixels in a
  // fraction of the elements, which keeps the page's DOM small.
  const paths = new Map<string, string>();
  for (const r of rects) paths.set(r.fill, (paths.get(r.fill) ?? '') + `M${r.x} ${r.y}h${r.w}v1h-${r.w}z`);
  return (
    <svg
      className={['pixel-art', className].filter(Boolean).join(' ')}
      style={style}
      viewBox={`0 0 ${width} ${height}`}
      width={width * scale}
      height={height * scale}
      shapeRendering="crispEdges"
      role={label ? 'img' : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
    >
      {[...paths].map(([fill, d]) => (
        <path key={fill} fill={fill} d={d} />
      ))}
    </svg>
  );
}
