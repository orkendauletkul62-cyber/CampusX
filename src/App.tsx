import { HashRouter, Routes, Route } from 'react-router-dom';
import { useDataStore } from '@/hooks/useDataStore';
import { useTheme } from '@/hooks/useTheme';
import { AppLayout } from '@/components/AppLayout';
import DashboardPage from '@/pages/DashboardPage';
import SectionsPage from '@/pages/SectionsPage';
import SectionDetailPage from '@/pages/SectionDetailPage';
import TopicPage from '@/pages/TopicPage';
import PlanPage from '@/pages/PlanPage';
import CalendarPage from '@/pages/CalendarPage';
import SearchPage from '@/pages/SearchPage';
import BookmarksPage from '@/pages/BookmarksPage';
import NotesPage from '@/pages/NotesPage';
import HistoryPage from '@/pages/HistoryPage';
import SettingsPage from '@/pages/SettingsPage';
import NotFoundPage from '@/pages/NotFoundPage';

export default function App() {
  const store = useDataStore();
  const { active } = useTheme(store.data.settings.theme, (t) =>
    store.setSettings({ theme: t })
  );

  return (
    <div data-theme={active} style={{ minHeight: '100dvh', display: 'flex', flexDirection: 'column' }}>
      <HashRouter>
        <Routes>
          <Route element={<AppLayout />}>
            <Route path="/" element={<DashboardPage />} />
            <Route path="/sections" element={<SectionsPage />} />
            <Route path="/section/:sectionId" element={<SectionDetailPage />} />
            <Route path="/topic/:topicId" element={<TopicPage />} />
            <Route path="/plan" element={<PlanPage />} />
            <Route path="/calendar" element={<CalendarPage />} />
            <Route path="/search" element={<SearchPage />} />
            <Route path="/bookmarks" element={<BookmarksPage />} />
            <Route path="/notes" element={<NotesPage />} />
            <Route path="/history" element={<HistoryPage />} />
            <Route path="/settings" element={<SettingsPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Route>
        </Routes>
      </HashRouter>
    </div>
  );
}
