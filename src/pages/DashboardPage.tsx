import { Link } from 'react-router-dom';
import { useDataStore } from '@/hooks/useDataStore';
import { computeScheduleStatus } from '@/services/schedule';
import { sections, topics } from '@/data';
import { getSectionProgress } from '@/services/schedule';
import { ProgressBar } from '@/components/ui';
import { Icon } from '@/components/Icon';

export default function DashboardPage() {
  const { data } = useDataStore();
  const status = computeScheduleStatus(data);
  const today = new Date().toISOString().slice(0, 10);

  // Today's planned topics from the generated schedule.
  const todayTopics = status.days.find((d) => d.date === today)?.topicIds ?? [];
  const doneToday = todayTopics.filter((id) => data.progress[id]?.status === 'completed').length;

  const recent = [...data.learningHistory]
    .sort((a, b) => b.at.localeCompare(a.at))
    .slice(0, 5);

  return (
    <div className="fade-up">
      <div className="page-head">
        <span className="eyebrow">С возвращением</span>
        <h1 className="page-title">Ваш путь к широкому мышлению</h1>
        <p className="page-sub">
          Стратегическое мышление, глобальная финансовая грамотность, нейробиология и геополитика —
          одна сфокусированная тема за раз.
        </p>
      </div>

      <div className="stat-grid" style={{ marginBottom: 24 }}>
        <div className="stat-tile">
          <span className="stat-value">{status.completed}</span>
          <span className="stat-label">Завершено тем</span>
        </div>
        <div className="stat-tile">
          <span className="stat-value">{status.remaining}</span>
          <span className="stat-label">Осталось</span>
        </div>
        <div className="stat-tile">
          <span className="stat-value">{data.streak}</span>
          <span className="stat-label">Дневная серия</span>
        </div>
        <div className="stat-tile">
          <span className="stat-value">{status.overdue}</span>
          <span className="stat-label">Задержано</span>
        </div>
      </div>

      <div className="card" style={{ marginBottom: 24 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
          <h3>Overall progress</h3>
          <span className="muted small">{status.completionPct}%</span>
        </div>
        <ProgressBar value={status.completionPct} success={status.completionPct === 100} />
      </div>

      <div className="grid grid-2" style={{ marginBottom: 24 }}>
        <div className="card">
          <h3 style={{ marginBottom: 12 }}>Today's plan</h3>
          {todayTopics.length === 0 ? (
            <p className="muted">Nothing scheduled for today.</p>
          ) : (
            <>
              <div className="topic-meta" style={{ marginBottom: 10 }}>
                {doneToday} of {todayTopics.length} done
              </div>
              {todayTopics.map((id) => {
                const t = topics.find((x) => x.id === id);
                if (!t) return null;
                const done = data.progress[id]?.status === 'completed';
                return (
                  <Link
                    key={id}
                    to={`/topic/${id}`}
                    style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '10px 0', borderBottom: '1px solid var(--border)' }}
                  >
                    <Icon name={done ? 'check' : 'arrowRight'} size={16} />
                    <span style={{ flex: 1, textDecoration: done ? 'line-through' : 'none', color: done ? 'var(--text-3)' : 'var(--text)' }}>{t.title}</span>
                  </Link>
                );
              })}
              <Link to="/plan" className="btn btn-ghost btn-sm" style={{ marginTop: 12 }}>
                Open plan
              </Link>
            </>
          )}
        </div>

        <div className="card">
          <h3 style={{ marginBottom: 12 }}>Recent activity</h3>
          {recent.length === 0 ? (
            <p className="muted">No activity yet. Start with your first topic.</p>
          ) : (
            <ul style={{ listStyle: 'none', display: 'grid', gap: 10 }}>
              {recent.map((h, i) => {
                const t = topics.find((x) => x.id === h.topicId);
                return (
                  <li key={i} style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                    <Icon name={h.action === 'completed' ? 'check' : 'arrowRight'} size={14} />
                    <span className="small" style={{ flex: 1 }}>{t?.title ?? h.topicId}</span>
                    <span className="muted small">{new Date(h.at).toLocaleDateString()}</span>
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      </div>

      <h3 style={{ marginBottom: 12 }}>Explore sections</h3>
      <div className="grid grid-2">
        {sections.map((s) => {
          const p = getSectionProgress(data, s.id);
          return (
            <Link key={s.id} to={`/section/${s.id}`} className="section-card">
              <div className="section-icon" style={{ background: s.color }}>
                <Icon name={s.icon} size={22} />
              </div>
              <h4>{s.shortTitle}</h4>
              <p className="muted small" style={{ marginBottom: 10 }}>{p.done}/{p.total} topics</p>
              <ProgressBar value={p.pct} />
            </Link>
          );
        })}
      </div>
    </div>
  );
}
