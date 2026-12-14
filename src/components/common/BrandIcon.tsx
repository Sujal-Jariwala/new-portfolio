import type { SimpleIcon } from 'simple-icons';

interface Props {
  icon: SimpleIcon;
  color?: string;
  size?: number;
  className?: string;
}

/** An official brand logo from simple-icons, drawn in its brand colour. */
export default function BrandIcon({ icon, color, size = 32, className }: Props) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill={color ?? `#${icon.hex}`}
      role="img"
      aria-label={`${icon.title} logo`}
    >
      <path d={icon.path} />
    </svg>
  );
}
