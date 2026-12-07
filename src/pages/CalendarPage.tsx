import { useDataStore } from '@/hooks/useDataStore';
import { computeScheduleStatus } from '@/services/schedule';
import { topics } from '@/data';

export default function CalendarPage() {
  const { data } = useDataStore();
  const status = computeScheduleStatus(data);
  const today = new Date().toISOString().slice(0, 10);

  // Build a 7-column week grid for the current month view.
  const now = new Date();
  const year = now.getFullYear();
  const month = now.getMonth();
  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const cells: (string | null)[] = [];
  for (let i = 0; i < firstDay; i++) cells.push(null);
  for (let d = 1; d <= daysInMonth; d++) {
    cells.push(`${year}-${String(month + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`);
  }

  const dayByDate = new Map(status.days.map((d) => [d.date, d]));

  const weekdays = ['Вс', 'Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб'];

  return (
    <div className="fade-up">
      <div className="page-head">
        <h1 className="page-title">Календарь</h1>
        <p className="page-sub">
          Ежедневный план обучения на {now.toLocaleDateString('ru', { month: 'long', year: 'numeric' })}.
          Зелёный = выполнено, красный = пропущено, синий = запланировано.
        </p>
      </div>

      <div className="cal-wrap">
        <div className="card">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: 4, marginBottom: 8 }}>
            {weekdays.map((w) => (
              <div key={w} className="small muted" style={{ textAlign: 'center' }}>{w}</div>
            ))}
          </div>
          <div className="cal-grid">
            {cells.map((date, i) => {
              if (!date) return <div key={`e${i}`} className="cal-cell empty" />;
              const day = dayByDate.get(date);
              let cls = 'cal-cell';
              if (day?.status === 'completed') cls += ' done';
              else if (day?.status === 'missed') cls += ' missed';
              else if (day?.status === 'planned' || day?.status === 'in-progress') cls += ' planned';
              if (date === today) cls += ' today';
              const count = day?.topicIds.length ?? 0;
              return (
                <div key={date} className={cls} title={`${count} ${count === 1 ? 'тема' : count < 5 ? 'темы' : 'тем'}`}>
                  <span>{Number(date.slice(8))}</span>
                  {count > 0 && (
                    <div className="cal-dots">
                      {day?.topicIds.slice(0, 3).map((id) => {
                        const done = data.progress[id]?.status === 'completed';
                        return <div key={id} className="cal-dot" style={{ background: done ? 'var(--success)' : 'var(--accent)' }} />;
                      })}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        <div className="side-stack">
          <div className="card">
            <h3 style={{ marginBottom: 12 }}>Сегодня</h3>
            <div className="stat-value" style={{ marginBottom: 8 }}>
              {status.completed}
            </div>
            <p className="muted small" style={{ marginBottom: 12 }}>
              из {status.totalTopics} тем выполнено
            </p>
            <div className="topic-meta" style={{ marginBottom: 8 }}>
              <span className="badge badge-done">{status.overdue === 0 ? 'По графику' : `${status.overdue} просрочено`}</span>
            </div>
          </div>

          <div className="card">
            <h3 style={{ marginBottom: 12 }}>Предстоящее</h3>
            {status.days
              .filter((d) => d.date >= today && d.date <= today)
              .flatMap((d) => d.topicIds)
              .slice(0, 5)
              .map((id) => {
                const t = topics.find((x) => x.id === id);
                return t ? <div key={id} className="small" style={{ padding: '6px 0' }}>{t.title}</div> : null;
              })}
            <p className="muted small">Нажмите на тему, чтобы изучить её.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
