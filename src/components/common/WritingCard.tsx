export interface WritingSummary {
  href: string;
  title: string;
  description: string;
  category: string;
  readTime: string;
  /** ISO date string; Dates don't survive being passed to a component as props. */
  pubDate: string;
  /** Already run through Astro's image optimizer (see lib/writings.ts). */
  image?: { src: string; srcSet?: string; sizes?: string; width: number; height: number };
}

import type { CSSProperties } from 'react';
import { reveal } from './reveal';

export function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' });
}

/** A post preview, styled like a scroll in an RPG item menu. */
export default function WritingCard({ post }: { post: WritingSummary }) {
  return (
    <a
      href={post.href}
      {...reveal()}
      data-tilt
      className="group pixel-box flex flex-col bg-panel/95 text-ink no-underline hover:[--bc:var(--color-flame)]"
    >
      {post.image && (
        <div className="overflow-hidden border-b-4 border-shadow">
          <img
            src={post.image.src}
            srcSet={post.image.srcSet}
            sizes={post.image.sizes}
            alt=""
            loading="lazy"
            decoding="async"
            width={post.image.width}
            height={post.image.height}
            // Same name as the hero image on the post page, so it morphs between the two.
            style={{ viewTransitionName: `post-${post.href.split('/').pop()}` } as CSSProperties}
            className="aspect-[1200/630] w-full object-cover transition-[scale] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
          />
        </div>
      )}
      <div className="flex flex-1 flex-col gap-4 p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span className="chip [--chip-bg:var(--color-flame)]">{post.category}</span>
          <span className="text-lg text-muted">
            <time dateTime={post.pubDate}>{formatDate(post.pubDate)}</time> · {post.readTime}
          </span>
        </div>
        <h3 className="text-[clamp(13px,1.6vw,16px)] leading-[1.6] group-hover:text-flame">{post.title}</h3>
        <p className="text-[22px] text-[#dfe7ee]">{post.description}</p>
        <span className="mt-auto font-display text-[10px] text-gold uppercase">
          <span className="inline-block transition-transform duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover:translate-x-1.5">▶</span> Read scroll
        </span>
      </div>
    </a>
  );
}
