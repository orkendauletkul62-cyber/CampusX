import { useState } from 'react';
import { searchTopics } from '@/services/search';
import { sections } from '@/data';
import { Icon } from '@/components/Icon';
import { Link } from 'react-router-dom';

const MATCH_FIELD_LABEL: Record<string, string> = {
  title: 'название',
  subtitle: 'подзаголовок',
  concepts: 'концепции',
  explanation: 'объяснение',
};

export default function SearchPage() {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<ReturnType<typeof searchTopics>>([]);
  const [filterSection, setFilterSection] = useState('all');

  const handleSearch = () => {
    if (!query.trim()) return;
    setResults(searchTopics(query, filterSection === 'all' ? undefined : filterSection));
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') handleSearch();
  };

  return (
    <div className="fade-up">
      <div className="page-head">
        <h1 className="page-title">Поиск по ERUDIT</h1>
      </div>

      <div className="search-bar">
        <Icon name="search" size={18} />
        <input
          type="text"
          placeholder="Поиск тем, разделов, концепций..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={handleKeyDown}
        />
        <button className="btn btn-primary btn-sm" onClick={handleSearch}>Искать</button>
      </div>

      <div className="chip-row">
        <button
          className={`chip${filterSection === 'all' ? ' active' : ''}`}
          onClick={() => setFilterSection('all')}
        >
          Все разделы
        </button>
        {sections.map((s) => (
          <button
            key={s.id}
            className={`chip${filterSection === s.id ? ' active' : ''}`}
            onClick={() => setFilterSection(s.id)}
          >
            {s.shortTitle}
          </button>
        ))}
      </div>

      {results.length > 0 ? (
        <div className="fade-up">
          <h3 style={{ marginBottom: 16 }}>
            {results.length} {results.length === 1 ? 'результат' : results.length < 5 ? 'результата' : 'результатов'} по запросу "{query}"
          </h3>
          <div className="grid">
            {results.slice(0, 30).map((r) => (
              <Link key={r.topic.id} to={`/topic/${r.topic.id}`} className="card card-hover">
                <div className="topic-card-title">{r.topic.title}</div>
                <p className="muted small" style={{ marginTop: 6 }}>
                  {r.topic.subtitle} · match: {MATCH_FIELD_LABEL[r.matchedField] ?? r.matchedField}
                </p>
              </Link>
            ))}
          </div>
        </div>
      ) : query ? (
        <div className="empty-state">
          <div className="empty-icon"><Icon name="search" size={36} /></div>
          <h3>Результатов по запросу "{query}" нет</h3>
          <p className="muted">Попробуйте другие ключевые слова или сбросьте фильтр.</p>
        </div>
      ) : (
        <div className="empty-state">
          <div className="empty-icon"><Icon name="search" size={36} /></div>
          <h3>Поиск по всем 191 теме</h3>
          <p className="muted">Введите запрос для поиска по названиям, концепциям и объяснениям.</p>
        </div>
      )}
    </div>
  );
}
