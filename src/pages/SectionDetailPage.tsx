import { useParams, Link } from 'react-router-dom';
import { useDataStore } from '@/hooks/useDataStore';
import { getTopicsForSection, getSection } from '@/data';
import { getSectionProgress } from '@/services/schedule';
import { TopicCard, ProgressBar, EmptyState } from '@/components/ui';
import { Icon } from '@/components/Icon';

export default function SectionDetailPage() {
  const { sectionId } = useParams();
  const { data } = useDataStore();
  const section = sectionId ? getSection(sectionId) : undefined;

  if (!section) {
    return <EmptyState icon="alertTriangle" title="Section not found" hint="Return to the sections list." />;
  }

  const sectionTopics = getTopicsForSection(section.id);
  const p = getSectionProgress(data, section.id);

  return (
    <div className="fade-up">
      <Link to="/sections" className="muted small" style={{ display: 'inline-flex', alignItems: 'center', gap: 6, marginBottom: 16 }}>
        <Icon name="arrowLeft" size={16} /> All sections
      </Link>

      <div className="topic-hero">
        <div className="section-icon" style={{ background: section.color, marginBottom: 12 }}>
          <Icon name={section.icon} size={24} />
        </div>
        <span className="eyebrow">Section {section.order} of 15</span>
        <h1>{section.title}</h1>
        <p className="muted" style={{ marginBottom: 16 }}>{section.description}</p>
        <div className="topic-meta" style={{ marginBottom: 12 }}>
          <span>{p.total} topics</span>
          <span>·</span>
          <span>{p.done} completed</span>
        </div>
        <ProgressBar value={p.pct} />
      </div>

      <div className="grid grid-2">
        {sectionTopics.map((t) => (
          <TopicCard key={t.id} topic={t} />
        ))}
      </div>
    </div>
  );
}
