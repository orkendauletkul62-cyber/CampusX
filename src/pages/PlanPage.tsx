import { useDataStore } from '@/hooks/useDataStore';
import { computeScheduleStatus, rescheduleMissed } from '@/services/schedule';
import { TopicCard } from '@/components/ui';
import { topics } from '@/data';
import type { StudyDay } from '@/types';

const DAY_STATUS_LABEL: Record<StudyDay['status'], string> = {
  planned: 'Запланировано',
  completed: 'Выполнено',
  missed: 'Пропущено',
  overdue: 'Просрочено',
  'in-progress': 'В процессе',
};

export default function PlanPage() {
  const { data, update } = useDataStore();
  const status = computeScheduleStatus(data);

  return (
    <div className="fade-up">
      <div className="page-head">
        <h1 className="page-title">Ваш план обучения</h1>
        <p className="page-sub">
          {status.completed} из {status.totalTopics} тем выполнено.
          {status.overdue > 0 ? ` ${status.overdue} тем просрочено.` : ' Всё в срок!'}
        </p>
      </div>

      <div style={{ marginBottom: 24 }}>
        <button className="btn btn-ghost" onClick={() => update(rescheduleMissed)}>
          Перенести просроченные
        </button>
      </div>

      <div className="grid">
        {status.days.map((d) => (
          <div key={d.date} className="card">
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 }}>
              <h3 className={d.status}>{new Date(d.date).toLocaleDateString('ru', { weekday: 'short', day: 'numeric', month: 'long' })}</h3>
              <span className={`badge badge-${d.status === 'completed' ? 'done' : 'intro'}`}>{DAY_STATUS_LABEL[d.status]}</span>
            </div>
            <div className="grid grid-2">
              {d.topicIds.map((tid) => {
                const t = topics.find((x) => x.id === tid);
                return t ? <TopicCard key={t.id} topic={t} /> : null;
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
