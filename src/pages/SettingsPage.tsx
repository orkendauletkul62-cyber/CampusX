import { useDataStore } from '@/hooks/useDataStore';
import { THEMES } from '@/hooks/useTheme';
import { Icon } from '@/components/Icon';
import { exportAllData, importAllData } from '@/storage/db';

export default function SettingsPage() {
  const store = useDataStore();
  const { data, setSettings, resetAll } = store;

  const handleReset = () => {
    if (confirm('Сбросить весь прогресс, заметки, закладки и настройки?')) {
      resetAll();
    }
  };

  const handleExport = async () => {
    const d = await exportAllData();
    if (!d) return;
    const blob = new Blob([JSON.stringify(d, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'campusx-backup.json';
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImport = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const text = await file.text();
    try {
      const parsed = JSON.parse(text);
      await importAllData(parsed);
      alert('Данные успешно импортированы. Обновление…');
      window.location.reload();
    } catch {
      alert('Неверный файл резервной копии.');
    }
  };

  return (
    <div className="fade-up">
      <div className="page-head">
        <h1 className="page-title">Настройки</h1>
      </div>

      <div className="card" style={{ marginBottom: 24 }}>
        <h3 style={{ marginBottom: 12 }}>Тема</h3>
        <div className="grid grid-2">
          {THEMES.map((t) => (
            <label
              key={t.name}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 8,
                padding: 12,
                borderRadius: 8,
                cursor: 'pointer',
                transition: 'all 0.3s ease-in-out',
                background: data.settings.theme === t.name ? 'var(--accent-soft)' : 'var(--surface-2)',
                color: data.settings.theme === t.name ? 'var(--accent)' : 'var(--text)',
              }}
            >
              <input
                type="radio"
                name="theme"
                checked={data.settings.theme === t.name}
                onChange={() => setSettings({ theme: t.name })}
                style={{ display: 'none' }}
              />
              <Icon name={t.icon} size={18} />
              <span>{t.label}</span>
            </label>
          ))}
        </div>
        <p className="muted small" style={{ marginTop: 12 }}>
          «Система» следует за настройками вашей ОС. Ручные темы сохраняются между сессиями.
        </p>
      </div>

      <div className="card" style={{ marginBottom: 24 }}>
        <h3 style={{ marginBottom: 12 }}>Настройки обучения</h3>
        <div className="field">
          <label>Ежедневная цель (тем в день)</label>
          <input
            className="input"
            type="number"
            value={data.settings.dailyGoal ?? 2}
            onChange={(e) => setSettings({ dailyGoal: Number(e.target.value) })}
            min={1}
            max={10}
          />
        </div>
        <div className="field" style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
          <input
            type="checkbox"
            checked={data.settings.autoReschedule ?? true}
            onChange={(e) => setSettings({ autoReschedule: e.target.checked })}
          />
          <label style={{ marginBottom: 0 }}>Авто-перенос пропущенных занятий</label>
        </div>
        <div className="field" style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
          <input
            type="checkbox"
            checked={data.settings.spacedRepetition ?? true}
            onChange={(e) => setSettings({ spacedRepetition: e.target.checked })}
          />
          <label style={{ marginBottom: 0 }}>Интервальное повторение</label>
        </div>
      </div>

      <div className="card">
        <h3 style={{ marginBottom: 12 }}>Управление данными</h3>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 12 }}>
          <button className="btn btn-ghost" onClick={handleExport}>
            <Icon name="download" size={16} /> Экспорт JSON
          </button>
          <label className="btn btn-ghost">
            <Icon name="upload" size={16} /> Импорт JSON
            <input type="file" accept="application/json" onChange={handleImport} style={{ display: 'none' }} />
          </label>
        </div>
        <button className="btn btn-danger btn-sm" onClick={handleReset}>
          Сбросить все данные
        </button>
        <p className="muted small" style={{ marginTop: 12 }}>
          Данные хранятся локально через IndexedDB с запасным вариантом localStorage.
          Экспорт создаёт JSON-резервную копию; импорт восстанавливает её.
        </p>
      </div>
    </div>
  );
}
