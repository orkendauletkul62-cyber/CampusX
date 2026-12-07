// Reusable UI bits: ProgressBar, TopicCard, EmptyState.
import { Link } from 'react-router-dom';
import { Icon } from './Icon';
import type { Topic } from '@/types';
import { useDataStore } from '@/hooks/useDataStore';

export function ProgressBar({
  value,
  className = '',
  success = false,
}: {
  value: number;
  className?: string;
  success?: boolean;
}) {
  return (
    <div className={`progress ${className}`} role="progressbar" aria-valuenow={value} aria-valuemin={0} aria-valuemax={100}>
      <div className={`progress-fill${success ? ' success' : ''}`} style={{ width: `${Math.min(100, Math.max(0, value))}%` }} />
    </div>
  );
}

const DIFFICULTY_LABEL: Record<Topic['difficulty'], string> = {
  intro: 'Начальный',
  intermediate: 'Средний',
  advanced: 'Продвинутый',
};

export function DifficultyBadge({ level }: { level: Topic['difficulty'] }) {
  return <span className={`badge badge-${level}`}>{DIFFICULTY_LABEL[level]}</span>;
}

export function TopicCard({ topic }: { topic: Topic }) {
  const { data } = useDataStore();
  const prog = data.progress[topic.id];
  const isDone = prog?.status === 'completed';
  const isBookmarked = data.bookmarks.includes(topic.id);
  return (
    <Link to={`/topic/${topic.id}`} className="topic-card">
      <div className="topic-card-top">
        <div style={{ flex: 1 }}>
          <div className="topic-card-title">{topic.title}</div>
          <div className="topic-card-sub">{topic.subtitle}</div>
        </div>
        {isDone && (
          <span className="badge badge-done">
            <Icon name="check" size={12} /> Выполнено
          </span>
        )}
      </div>
      <div className="topic-meta">
        <DifficultyBadge level={topic.difficulty} />
        <span>·</span>
        <span>{topic.estMinutes} мин</span>
        {isBookmarked && (
          <>
            <span>·</span>
            <Icon name="bookmark" size={13} />
          </>
        )}
      </div>
    </Link>
  );
}

export function EmptyState({ icon, title, hint }: { icon: string; title: string; hint?: string }) {
  return (
    <div className="empty-state">
      <div className="empty-icon">
        <Icon name={icon} size={40} />
      </div>
      <h3>{title}</h3>
      {hint && <p className="muted">{hint}</p>}
    </div>
  );
}

export function SectionBadge({ color }: { color: string }) {
  return <span style={{ background: color }} className="badge" />;
}
