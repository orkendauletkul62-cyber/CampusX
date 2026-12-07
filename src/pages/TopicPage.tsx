import { useParams, Link } from 'react-router-dom';
import { useState } from 'react';
import { useDataStore } from '@/hooks/useDataStore';
import { getTopic, getSection, topics } from '@/data';
import { DifficultyBadge, EmptyState } from '@/components/ui';
import { Icon } from '@/components/Icon';

export default function TopicPage() {
  const { topicId } = useParams();
  const { data, markTopicProgress, recordQuiz, saveNote, toggleBookmark, toggleFavorite } = useDataStore();
  const [noteText, setNoteText] = useState('');
  const [noteSaved, setNoteSaved] = useState(false);
  const [quizState, setQuizState] = useState<{
    qIndex: number;
    selected: number | null;
    correctCount: number;
    done: boolean;
    score: number;
  }>({ qIndex: 0, selected: null, correctCount: 0, done: false, score: 0 });

  const topic = topicId ? getTopic(topicId) : undefined;
  if (!topic) {
    return <EmptyState icon="alertTriangle" title="Тема не найдена" hint="Вернитесь в раздел." />;
  }

  const section = getSection(topic.sectionId);
  const prog = data.progress[topic.id];
  const isDone = prog?.status === 'completed';
  const isBookmarked = data.bookmarks.includes(topic.id);
  const isFavorite = data.favorites.includes(topic.id);
  const note = data.notes[topic.id];

  const questions = topic.check;
  const current = questions[quizState.qIndex];

  const handleAnswer = (i: number) => {
    if (quizState.selected !== null) return;
    const correct = i === current.answer;
    const newCorrect = quizState.correctCount + (correct ? 1 : 0);
    setQuizState((s) => ({ ...s, selected: i, correctCount: newCorrect }));
  };

  const handleNext = () => {
    if (quizState.qIndex + 1 < questions.length) {
      setQuizState((s) => ({ ...s, qIndex: s.qIndex + 1, selected: null }));
    } else {
      const total = questions.length;
      const correct = quizState.correctCount;
      const score = Math.round((correct / total) * 100);
      setQuizState((s) => ({ ...s, done: true, score }));
      recordQuiz({
        topicId: topic.id,
        sectionId: topic.sectionId,
        score,
        total,
        correct,
        takenAt: new Date().toISOString(),
      });
      if (score >= 80 && !isDone) {
        markTopicProgress(topic.id, 'completed');
      }
    }
  };

  const handleMarkComplete = () => {
    markTopicProgress(topic.id, isDone ? 'in-progress' : 'completed');
  };

  const handleSaveNote = () => {
    saveNote(topic.id, noteText);
    setNoteSaved(true);
    setTimeout(() => setNoteSaved(false), 1500);
  };

  const idx = topics.findIndex((t) => t.id === topic.id);
  const prev = topics[idx - 1];
  const next = topics[idx + 1];

  return (
    <div className="fade-up">
      <Link to={`/section/${topic.sectionId}`} className="muted small" style={{ display: 'inline-flex', alignItems: 'center', gap: 6, marginBottom: 16 }}>
        <Icon name="arrowLeft" size={16} /> {section?.title}
      </Link>

      <div className="topic-hero">
        <div className="topic-meta" style={{ marginBottom: 8 }}>
          <DifficultyBadge level={topic.difficulty} />
          <span>·</span>
          <span>{topic.estMinutes} мин чтения</span>
          {isDone && <span className="badge badge-done">Выполнено</span>}
        </div>
        <h1>{topic.title}</h1>
        <p className="muted">{topic.subtitle}</p>
        <div style={{ display: 'flex', gap: 8, marginTop: 16, flexWrap: 'wrap' }}>
          <button className="btn btn-ghost btn-sm" onClick={() => toggleBookmark(topic.id)}>
            <Icon name="bookmark" size={15} />
            {isBookmarked ? 'В закладках' : 'В закладки'}
          </button>
          <button className="btn btn-ghost btn-sm" onClick={() => toggleFavorite(topic.id)}>
            <Icon name="star" size={15} />
            {isFavorite ? 'В избранном' : 'В избранное'}
          </button>
          <button className="btn btn-primary btn-sm" onClick={handleMarkComplete}>
            <Icon name="check" size={15} />
            {isDone ? 'Вернуть в работу' : 'Отметить выполненной'}
          </button>
        </div>
      </div>

      <div className="topic-body">
        <div style={{ display: 'grid', gap: 16 }}>
          <div className="content-block">
            <h3><Icon name="target" size={18} /> Цели обучения</h3>
            <ul>
              {topic.objectives.map((o, i) => <li key={i}>{o}</li>)}
            </ul>
          </div>

          <div className="content-block">
            <h3><Icon name="brain" size={18} /> Объяснение</h3>
            {topic.explanation.map((p, i) => <p key={i}>{p}</p>)}
          </div>

          <div className="content-block">
            <h3><Icon name="layers" size={18} /> Ключевые концепции</h3>
            <ul>
              {topic.concepts.map((c, i) => <li key={i}>{c}</li>)}
            </ul>
          </div>

          <div className="content-block">
            <h3><Icon name="compass" size={18} /> Практические примеры</h3>
            <ul>
              {topic.examples.map((e, i) => <li key={i}>{e}</li>)}
            </ul>
          </div>

          <div className="content-block">
            <h3><Icon name="trendingUp" size={18} /> Real-world applications</h3>
            <ul>
              {topic.applications.map((a, i) => <li key={i}>{a}</li>)}
            </ul>
          </div>

          <div className="content-block">
            <h3><Icon name="check" size={18} /> Key takeaways</h3>
            <ul>
              {topic.takeaways.map((t, i) => <li key={i}>{t}</li>)}
            </ul>
          </div>

          <div className="content-block">
            <h3><Icon name="alertTriangle" size={18} /> Вопросы для самопроверки</h3>
            <ul>
              {topic.questions.map((q, i) => <li key={i}>{q}</li>)}
            </ul>
          </div>

          {/* Quiz */}
          <div className="content-block">
            <h3><Icon name="zap" size={18} /> Проверка знаний</h3>
            {quizState.done ? (
              <div style={{ textAlign: 'center', padding: 16 }}>
                <div className="stat-value" style={{ fontSize: 40 }}>{quizState.score}%</div>
                <p className="muted" style={{ marginBottom: 16 }}>
                  {quizState.score >= 80 ? 'Отлично! Тема освоена.' : quizState.score >= 50 ? 'Хорошая попытка — повторите и попробуйте снова.' : 'Продолжайте учиться и попробуйте ещё раз.'}
                </p>
                {prog?.quizBest !== undefined && (
                  <p className="small muted" style={{ marginBottom: 16 }}>Лучший результат: {prog.quizBest}%</p>
                )}
                <button className="btn btn-ghost" onClick={() => setQuizState({ qIndex: 0, selected: null, correctCount: 0, done: false, score: 0 })}>
                  Пройти тест заново
                </button>
              </div>
            ) : current ? (
              <div>
                <div className="topic-meta" style={{ marginBottom: 12 }}>
                  Вопрос {quizState.qIndex + 1} из {questions.length}
                </div>
                <p style={{ fontWeight: 700, marginBottom: 16 }}>{current.q}</p>
                <div style={{ display: 'grid', gap: 10 }}>
                  {current.options.map((opt, i) => {
                    let cls = 'quiz-option';
                    if (quizState.selected !== null) {
                      if (i === current.answer) cls += ' correct';
                      else if (i === quizState.selected) cls += ' wrong';
                    }
                    return (
                      <button key={i} className={cls} disabled={quizState.selected !== null} onClick={() => handleAnswer(i)}>
                        <span className="small muted">{String.fromCharCode(65 + i)}.</span>
                        {opt}
                      </button>
                    );
                  })}
                </div>
                {quizState.selected !== null && (
                  <div style={{ marginTop: 14 }}>
                    {current.explain && (
                      <p className="small muted" style={{ marginBottom: 12 }}>{current.explain}</p>
                    )}
                    <button className="btn btn-primary" onClick={handleNext}>
                      {quizState.qIndex + 1 < questions.length ? 'Следующий вопрос' : 'Завершить тест'}
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <p className="muted">Вопросы недоступны.</p>
            )}
          </div>

          {/* Notes */}
          <div className="content-block">
            <h3><Icon name="notes" size={18} /> Личные заметки</h3>
            <textarea
              className="textarea"
              placeholder="Напишите свои заметки по этой теме…"
              defaultValue={note?.text ?? ''}
              onChange={(e) => setNoteText(e.target.value)}
            />
            <button className="btn btn-ghost btn-sm" style={{ marginTop: 10 }} onClick={handleSaveNote}>
              {noteSaved ? 'Сохранено ✓' : 'Сохранить заметку'}
            </button>
          </div>
        </div>

        <div className="side-stack">
          <div className="card">
            <h4 style={{ marginBottom: 10 }}>Статус</h4>
            <div className="topic-meta" style={{ marginBottom: 8 }}>
              <span className={`badge ${isDone ? 'badge-done' : 'badge-intro'}`}>
                {isDone ? 'Выполнено' : prog?.status === 'in-progress' ? 'В процессе' : 'Не начато'}
              </span>
            </div>
            {prog?.quizBest !== undefined && (
              <p className="small muted">Лучший тест: {prog.quizBest}% ({prog.quizAttempts} поп.)</p>
            )}
          </div>
          <div className="card">
            <h4 style={{ marginBottom: 10 }}>Навигация</h4>
            <div style={{ display: 'grid', gap: 8 }}>
              {prev && (
                <Link to={`/topic/${prev.id}`} className="btn btn-ghost btn-sm" style={{ justifyContent: 'flex-start' }}>
                  <Icon name="arrowLeft" size={15} /> Назад
                </Link>
              )}
              {next && (
                <Link to={`/topic/${next.id}`} className="btn btn-ghost btn-sm" style={{ justifyContent: 'flex-start' }}>
                  Вперед <Icon name="arrowRight" size={15} />
                </Link>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
