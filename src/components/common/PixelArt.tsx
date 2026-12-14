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
      {rects.map((r, i) => (
        <rect key={i} x={r.x} y={r.y} width={r.w} height={1} fill={r.fill} />
      ))}
    </svg>
  );
}
