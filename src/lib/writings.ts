import { getImage } from 'astro:assets';
import { getCollection, type CollectionEntry } from 'astro:content';
import type { WritingSummary } from '../components/common/WritingCard';

export type Writing = CollectionEntry<'writings'>;

/** Published posts, newest first. Drafts show up in `astro dev` only. */
export async function getWritings() {
  const posts = await getCollection('writings', ({ data }) => import.meta.env.DEV || !data.draft);
  return posts.sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());
}

/** Card images fill a column at most ~540px wide (two columns on large screens). */
const CARD_WIDTHS = [400, 600, 800, 1080];
const CARD_SIZES = '(min-width: 1024px) 540px, (min-width: 640px) calc(100vw - 48px), calc(100vw - 32px)';

/**
 * Runs a post's hero image through Astro's image optimizer for the cards.
 * Photos and other raster images become WebP in several widths, so each
 * screen downloads only the size it needs. SVGs are vector and already tiny
 * (4 to 7 KB here), so they keep their format: rasterising them would make
 * them 5 to 20 times bigger.
 */
async function cardImage(src: ImageMetadata | undefined): Promise<WritingSummary['image']> {
  if (!src) return undefined;
  const isSvg = src.format === 'svg';
  const img = await getImage(isSvg ? { src } : { src, widths: CARD_WIDTHS, sizes: CARD_SIZES, format: 'webp' });
  return {
    src: img.src,
    srcSet: img.srcSet.attribute || undefined,
    sizes: isSvg ? undefined : CARD_SIZES,
    width: src.width,
    height: src.height,
  };
}

/** The plain, serialisable bits of a post that the React cards need. */
export async function toSummary(post: Writing): Promise<WritingSummary> {
  return {
    href: `/writings/${post.id}`,
    title: post.data.title,
    description: post.data.description,
    category: post.data.category,
    readTime: post.data.readTime,
    pubDate: post.data.pubDate.toISOString(),
    image: await cardImage(post.data.heroImage),
  };
}
