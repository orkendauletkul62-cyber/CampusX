// Core domain types for ERUDIT.

export type SectionId =
  | 'strategic-thinking'
  | 'global-finance'
  | 'neurobiology'
  | 'geopolitics';

export interface Section {
  id: string;
  title: string;
  shortTitle: string;
  description: string;
  direction: SectionId;
  icon: string;
  color: string;
  order: number;
  topicIds: string[];
}

export interface Topic {
  id: string;
  sectionId: string;
  title: string;
  subtitle: string;
  order: number;
  estMinutes: number;
  difficulty: 'intro' | 'intermediate' | 'advanced';
  objectives: string[];
  explanation: string[];
  concepts: string[];
  examples: string[];
  applications: string[];
  takeaways: string[];
  questions: string[];
  check: QuizQuestion[];
}

export interface QuizQuestion {
  q: string;
  options: string[];
  answer: number; // index of correct option
  explain?: string;
}

export interface TopicProgress {
  topicId: string;
  status: 'not-started' | 'in-progress' | 'completed';
  completedAt?: string; // ISO date
  quizBest?: number; // percentage
  quizAttempts?: number;
  lastStudiedAt?: string;
}

export interface QuizRecord {
  topicId: string;
  sectionId: string;
  score: number; // percentage
  total: number;
  correct: number;
  takenAt: string;
}

export interface Note {
  topicId: string;
  text: string;
  updatedAt: string;
}

/** Every selectable theme: 5 core + 6 cinematic + OS-following 'system'. */
export type ThemeChoice =
  | 'dark'
  | 'light'
  | 'forest'
  | 'lavender'
  | 'midnight'
  | 'sea-bio'
  | 'volcanic-amber'
  | 'cyber-grunge'
  | 'alpine-mist'
  | 'forest-lungs'
  | 'mountain-jade'
  | 'system';

export interface Settings {
  theme: ThemeChoice;
  dailyGoal: number; // topics per day
  startDate: string; // ISO yyyy-mm-dd
  autoReschedule: boolean;
  spacedRepetition: boolean;
  lastVisit: string;
}

export interface UserData {
  progress: Record<string, TopicProgress>;
  quizRecords: QuizRecord[];
  notes: Record<string, Note>;
  bookmarks: string[];
  favorites: string[];
  learningHistory: { topicId: string; at: string; action: string }[];
  settings: Settings;
  completedDates: string[]; // dates (yyyy-mm-dd) with a completed session
  rescheduledDates: string[]; // dates the plan was auto-shifted
  streak: number;
  lastStreakDate: string;
}

export interface StudyDay {
  date: string; // yyyy-mm-dd
  topicIds: string[];
  status: 'planned' | 'completed' | 'missed' | 'overdue' | 'in-progress';
}
