import { useDataStore } from '@/hooks/useDataStore';
import { topics } from '@/data';
import { Icon } from '@/components/Icon';

const ACTION_LABEL: Record<string, string> = {
  completed: 'Выполнено',
  quiz: 'Тест',
  'in-progress': 'Начато',
  'not-started': 'Не начато',
};

export default function HistoryPage() {
  const { data } = useDataStore();
  const recent = [...data.learningHistory]
    .sort((a, b) => b.at.localeCompare(a.at))
    .slice(0, 20);

  return (
    <div className="fade-up">
      <div className="page-head">
        <h1 className="page-title">История обучения</h1>
      </div>

      {recent.length === 0 ? (
        <p className="muted">Пока нет активности. Начните с первой темы.</p>
      ) : (
        <div style={{ display: 'grid', gap: 10 }}>
          {recent.map((h, i) => {
            const t = topics.find((x) => x.id === h.topicId);
            const d = new Date(h.at);
            return (
              <div
                key={i}
                style={{
                  display: 'flex',
                  gap: 8,
                  alignItems: 'center',
                  padding: 10,
                  borderRadius: 6,
                  background: 'var(--surface)',
                  border: '1px solid var(--border)',
                }}
              >
                <Icon name={h.action === 'completed' ? 'check' : 'arrowRight'} size={14} />
                <span style={{ flex: 1, textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                  {t?.title ?? h.topicId} {d.toLocaleDateString('ru')}
                </span>
                <small className="muted">{ACTION_LABEL[h.action] ?? h.action}</small>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
