import { Link } from 'react-router-dom';
import { useDataStore } from '@/hooks/useDataStore';
import { sections, getTopicsForSection } from '@/data';
import { getSectionProgress } from '@/services/schedule';
import { ProgressBar } from '@/components/ui';
import { Icon } from '@/components/Icon';

export default function SectionsPage() {
  const { data } = useDataStore();
  return (
    <div className="fade-up">
      <div className="page-head">
        <span className="eyebrow">Куркулум</span>
        <h1 className="page-title">15 разделов широких знаний</h1>
        <p className="page-sub">
          Четыре приоритетных направления: стратегическое мышление, глобальная финансовая мощь,
          нейробиология и геополитические стратегии.
        </p>
      </div>

      <div className="grid grid-2">
        {sections.map((s) => {
          const p = getSectionProgress(data, s.id);
          const topicCount = getTopicsForSection(s.id).length;
          return (
            <Link key={s.id} to={`/section/${s.id}`} className="section-card">
              <div className="section-icon" style={{ background: s.color }}>
                <Icon name={s.icon} size={22} />
              </div>
              <h3 style={{ marginBottom: 6 }}>{s.title}</h3>
              <p className="muted small" style={{ marginBottom: 12 }}>{s.description}</p>
              <div className="topic-meta" style={{ marginBottom: 10 }}>
                <span>{topicCount} тем</span>
                <span>·</span>
                <span>{p.done} готово</span>
              </div>
              <ProgressBar value={p.pct} />
            </Link>
          );
        })}
      </div>
    </div>
  );
}
