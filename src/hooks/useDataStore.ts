// Central state hook: loads and persists all user data (progress, notes,
// bookmarks, settings, quiz records, streak). Backed by IndexedDB via the
// storage layer, with localStorage fallback.

import { useCallback, useEffect, useRef, useState } from 'react';
import {
  defaultUserData,
  exportAllData,
  importAllData,
  storageGet,
  storageSet,
} from '@/storage/db';
import type { UserData, TopicProgress, QuizRecord, Settings } from '@/types';
import { todayStr, addDays } from '@/services/schedule';

const DATA_KEY = 'userData';

export interface DataStore {
  data: UserData;
  loaded: boolean;
  update: (fn: (d: UserData) => UserData) => void;
  markTopicProgress: (topicId: string, status: TopicProgress['status']) => void;
  recordQuiz: (record: QuizRecord) => void;
  saveNote: (topicId: string, text: string) => void;
  toggleBookmark: (topicId: string) => void;
  toggleFavorite: (topicId: string) => void;
  setSettings: (patch: Partial<Settings>) => void;
  resetAll: () => void;
  importData: (data: UserData) => Promise<void>;
  exportData: () => Promise<UserData | null>;
}

export function useDataStore(): DataStore {
  const [data, setData] = useState<UserData>(defaultUserData);
  const [loaded, setLoaded] = useState(false);
  const dataRef = useRef(data);
  dataRef.current = data;

  // Load on mount.
  useEffect(() => {
    let cancelled = false;
    (async () => {
      const stored = await storageGet<UserData>(DATA_KEY, defaultUserData());
      if (cancelled) return;
      // Ensure all expected fields exist (handles older/corrupt data).
      const merged = { ...defaultUserData(), ...stored } as UserData;
      merged.settings = { ...defaultUserData().settings, ...stored.settings };
      setData(merged);
      setLoaded(true);
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  // Persist on every change.
  const saveTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(() => {
    if (!loaded) return;
    if (saveTimer.current) clearTimeout(saveTimer.current);
    saveTimer.current = setTimeout(() => {
      storageSet(DATA_KEY, dataRef.current);
    }, 150);
  }, [data, loaded]);

  const update = useCallback((fn: (d: UserData) => UserData) => {
    setData((prev) => fn(JSON.parse(JSON.stringify(prev))));
  }, []);

  const markTopicProgress = useCallback(
    (topicId: string, status: TopicProgress['status']) => {
      update((d) => {
        const now = new Date().toISOString();
        const existing = d.progress[topicId];
        d.progress[topicId] = {
          topicId,
          status,
          lastStudiedAt: now,
          completedAt:
            status === 'completed'
              ? existing?.completedAt || now
              : existing?.completedAt,
          quizBest: existing?.quizBest,
          quizAttempts: existing?.quizAttempts,
        };
        d.learningHistory.push({ topicId, at: now, action: status });
        // Streak tracking: a completed topic today starts/extends the streak.
        if (status === 'completed') {
          const today = todayStr();
          const last = d.lastStreakDate;
          if (last === today) {
            // already counted today
          } else if (last === addDays(today, -1)) {
            d.streak += 1;
          } else if (!last) {
            d.streak = 1;
          } else {
            d.streak = 1; // broke the chain, restart
          }
          d.lastStreakDate = today;
          if (!d.completedDates.includes(today)) d.completedDates.push(today);
        }
        return d;
      });
    },
    [update]
  );

  const recordQuiz = useCallback(
    (record: QuizRecord) => {
      update((d) => {
        d.quizRecords.push(record);
        const p = d.progress[record.topicId];
        const attempts = (p?.quizAttempts || 0) + 1;
        d.progress[record.topicId] = {
          topicId: record.topicId,
          status: p?.status || 'in-progress',
          lastStudiedAt: new Date().toISOString(),
          completedAt: p?.completedAt,
          quizAttempts: attempts,
          quizBest: Math.max(p?.quizBest || 0, record.score),
        };
        d.learningHistory.push({
          topicId: record.topicId,
          at: record.takenAt,
          action: 'quiz',
        });
        return d;
      });
    },
    [update]
  );

  const saveNote = useCallback(
    (topicId: string, text: string) => {
      update((d) => {
        d.notes[topicId] = { topicId, text, updatedAt: new Date().toISOString() };
        return d;
      });
    },
    [update]
  );

  const toggleBookmark = useCallback(
    (topicId: string) => {
      update((d) => {
        d.bookmarks = d.bookmarks.includes(topicId)
          ? d.bookmarks.filter((x) => x !== topicId)
          : [...d.bookmarks, topicId];
        return d;
      });
    },
    [update]
  );

  const toggleFavorite = useCallback(
    (topicId: string) => {
      update((d) => {
        d.favorites = d.favorites.includes(topicId)
          ? d.favorites.filter((x) => x !== topicId)
          : [...d.favorites, topicId];
        return d;
      });
    },
    [update]
  );

  const setSettings = useCallback(
    (patch: Partial<Settings>) => {
      update((d) => {
        d.settings = { ...d.settings, ...patch, lastVisit: new Date().toISOString() };
        return d;
      });
    },
    [update]
  );

  const resetAll = useCallback(() => {
    const fresh = defaultUserData();
    fresh.settings = { ...dataRef.current.settings };
    fresh.settings.lastVisit = new Date().toISOString();
    setData(fresh);
  }, []);

  const importData = useCallback(async (incoming: UserData) => {
    const merged = { ...defaultUserData(), ...incoming };
    merged.settings = { ...defaultUserData().settings, ...incoming.settings };
    await importAllData(merged);
    setData(merged);
  }, []);

  const exportData = useCallback(async () => {
    return exportAllData();
  }, []);

  return {
    data,
    loaded,
    update,
    markTopicProgress,
    recordQuiz,
    saveNote,
    toggleBookmark,
    toggleFavorite,
    setSettings,
    resetAll,
    importData,
    exportData,
  };
}
