import { useDataStore } from '@/hooks/useDataStore';
import { topics } from '@/data';
import { TopicCard, EmptyState } from '@/components/ui';

export default function BookmarksPage() {
  const { data } = useDataStore();
  const bookmarked = topics.filter((t) => data.bookmarks.includes(t.id));

  return (
    <div className="fade-up">
      <div className="page-head">
        <h1 className="page-title">Закладки</h1>
        <p className="page-sub">Темы, которые вы сохранили для быстрого доступа.</p>
      </div>

      {bookmarked.length === 0 ? (
        <EmptyState icon="bookmark" title="Закладок пока нет" hint="Добавляйте темы в закладки на любой странице темы." />
      ) : (
        <div className="grid grid-2">
          {bookmarked.map((t) => <TopicCard key={t.id} topic={t} />)}
        </div>
      )}
    </div>
  );
}
