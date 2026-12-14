import SectionHead from '../common/SectionHead';
import WritingCard, { type WritingSummary } from '../common/WritingCard';

interface Props {
  posts: WritingSummary[];
}

/** The latest posts from src/content/writings, passed in by the page. */
export default function Writings({ posts }: Props) {
  return (
    <section id="writing" className="section-pad">
      <div className="container-px">
        <SectionHead num="04" title="Writing" lead="Notes from the build log: what I'm making and what I learn along the way." />

        {posts.length === 0 ? (
          <p className="text-muted">No scrolls yet. Check back soon.</p>
        ) : (
          <div className="grid gap-10 lg:grid-cols-2">
            {posts.map((p) => (
              <WritingCard key={p.href} post={p} />
            ))}
          </div>
        )}

        <div className="mt-12 flex flex-wrap justify-center gap-4">
          <a className="btn" href="/writings">
            <span className="arrow">▶</span> All writing
          </a>
          <a className="btn" href="https://medium.com/@jariwalasujal668" target="_blank" rel="noopener">
            <span className="arrow">▶</span> On Medium
          </a>
        </div>
      </div>
    </section>
  );
}
