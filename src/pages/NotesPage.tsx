import { useDataStore } from '@/hooks/useDataStore';
import { topics } from '@/data';
import { EmptyState } from '@/components/ui';
import { Link } from 'react-router-dom';

export default function NotesPage() {
  const { data } = useDataStore();
  const notes = Object.values(data.notes).sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));

  return (
    <div className="fade-up">
      <div className="page-head">
        <h1 className="page-title">Личные заметки</h1>
        <p className="page-sub">Заметки, которые вы записали, сгруппированные по темам.</p>
      </div>

      {notes.length === 0 ? (
        <EmptyState icon="notes" title="Заметок пока нет" hint="Записывайте заметки на любой странице темы." />
      ) : (
        <div className="grid">
          {notes.map((n) => {
            const t = topics.find((x) => x.id === n.topicId);
            return (
              <div key={n.topicId} className="card">
                <Link to={`/topic/${n.topicId}`} style={{ fontWeight: 700, display: 'block', marginBottom: 8 }}>
                  {t?.title ?? n.topicId}
                </Link>
                <p className="muted" style={{ whiteSpace: 'pre-wrap' }}>{n.text}</p>
                <p className="muted small" style={{ marginTop: 10 }}>
                  Обновлено {new Date(n.updatedAt).toLocaleDateString('ru')}
                </p>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
