import QuestGrid from '../common/QuestGrid';
import SectionHead from '../common/SectionHead';
import { quests } from '../../data/portfolio';

// The home page shows at most two featured quests; the rest live on /quests.
const featured = quests.filter((q) => q.featured).slice(0, 2);

export default function Quests() {
  return (
    <section id="quests" className="section-pad">
      <div className="container-px">
        <SectionHead num="04" title="Quest log" lead="Things I've built, and the one I'm building now." />
        <QuestGrid quests={featured} />
        <div className="mt-12 flex justify-center">
          <a className="btn" href="/quests">
            <span className="arrow">▶</span> All quests ({quests.length})
          </a>
        </div>
      </div>
    </section>
  );
}
