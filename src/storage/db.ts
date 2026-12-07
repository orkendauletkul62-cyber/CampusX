// Storage layer: IndexedDB primary, localStorage fallback.
// Stores all user data (progress, notes, bookmarks, settings, etc.)
// in a single JSON document per key.

import { openDB, type IDBPDatabase } from 'idb';
import type { UserData, Settings } from '@/types';

const DB_NAME = 'campusx-erudit';
const DB_VERSION = 1;
const STORE = 'kv';

export const defaultSettings: Settings = {
  theme: 'system',
  dailyGoal: 2,
  startDate: new Date().toISOString().slice(0, 10),
  autoReschedule: true,
  spacedRepetition: true,
  lastVisit: new Date().toISOString(),
};

export function defaultUserData(): UserData {
  return {
    progress: {},
    quizRecords: [],
    notes: {},
    bookmarks: [],
    favorites: [],
    learningHistory: [],
    settings: { ...defaultSettings },
    completedDates: [],
    rescheduledDates: [],
    streak: 0,
    lastStreakDate: '',
  };
}

let dbPromise: Promise<IDBPDatabase> | null = null;

function getDB(): Promise<IDBPDatabase> {
  if (!dbPromise) {
    dbPromise = openDB(DB_NAME, DB_VERSION, {
      upgrade(db) {
        if (!db.objectStoreNames.contains(STORE)) {
          db.createObjectStore(STORE);
        }
      },
    });
  }
  return dbPromise;
}

// ---- localStorage fallback keys ----
const LS_PREFIX = 'campusx:';

function lsAvailable(): boolean {
  try {
    const k = LS_PREFIX + '__test__';
    window.localStorage.setItem(k, '1');
    window.localStorage.removeItem(k);
    return true;
  } catch {
    return false;
  }
}

async function idbGet<T>(key: string): Promise<T | undefined> {
  const db = await getDB();
  return db.get(STORE, key) as Promise<T | undefined>;
}

async function idbSet(key: string, value: unknown): Promise<void> {
  const db = await getDB();
  await db.put(STORE, value, key);
}

async function idbDelete(key: string): Promise<void> {
  const db = await getDB();
  await db.delete(STORE, key);
}

// Public API — every operation tries IndexedDB, falls back to localStorage.

export async function storageGet<T>(key: string, fallback: T): Promise<T> {
  try {
    if (await idbSupported()) {
      const v = await idbGet<T>(key);
      return v === undefined ? fallback : v;
    }
  } catch {
    // fall through to localStorage
  }
  try {
    if (lsAvailable()) {
      const raw = window.localStorage.getItem(LS_PREFIX + key);
      return raw ? (JSON.parse(raw) as T) : fallback;
    }
  } catch {
    // ignore
  }
  return fallback;
}

export async function storageSet(key: string, value: unknown): Promise<boolean> {
  let ok = false;
  try {
    if (await idbSupported()) {
      await idbSet(key, value);
      ok = true;
    }
  } catch {
    // fall through
  }
  try {
    if (lsAvailable()) {
      window.localStorage.setItem(LS_PREFIX + key, JSON.stringify(value));
      ok = true;
    }
  } catch {
    // ignore
  }
  return ok;
}

export async function storageDelete(key: string): Promise<void> {
  try {
    if (await idbSupported()) {
      await idbDelete(key);
    }
  } catch {
    // ignore
  }
  try {
    if (lsAvailable()) {
      window.localStorage.removeItem(LS_PREFIX + key);
    }
  } catch {
    // ignore
  }
}

let idbOk: boolean | null = null;
async function idbSupported(): Promise<boolean> {
  if (idbOk !== null) return idbOk;
  try {
    const db = await getDB();
    idbOk = db !== null;
  } catch {
    idbOk = false;
  }
  return idbOk;
}

export async function exportAllData(): Promise<UserData | null> {
  return storageGet<UserData>('userData', defaultUserData());
}

export async function importAllData(data: UserData): Promise<boolean> {
  return storageSet('userData', data);
}

export async function clearAllData(): Promise<void> {
  await storageDelete('userData');
}
