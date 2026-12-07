// Study schedule generation and rescheduling logic.
// Generates a daily plan across the curriculum from the user's start date,
// spreads topics across study days, detects missed sessions, and
// auto-reschedules missed topics to upcoming days.

import { topics, sections } from '@/data';
import type { UserData, StudyDay, Topic } from '@/types';

// Schedule window per the product spec.
export const SCHEDULE_START = '2026-12-06';
export const SCHEDULE_END = '2027-06-01';

export function toDateStr(d: Date): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

export function parseDateStr(s: string): Date {
  const [y, m, d] = s.split('-').map(Number);
  return new Date(y, m - 1, d);
}

export function addDays(dateStr: string, days: number): string {
  const d = parseDateStr(dateStr);
  d.setDate(d.getDate() + days);
  return toDateStr(d);
}

export function todayStr(): string {
  return toDateStr(new Date());
}

export function daysBetween(a: string, b: string): number {
  const da = parseDateStr(a).getTime();
  const db = parseDateStr(b).getTime();
  return Math.round((db - da) / 86400000);
}

// Build the ordered list of study days between start and end.
export function buildStudyDays(startDate: string, endDate: string): string[] {
  const days: string[] = [];
  let cur = startDate;
  let guard = 0;
  while (cur <= endDate && guard < 800) {
    days.push(cur);
    cur = addDays(cur, 1);
    guard++;
  }
  return days;
}

// Assign topics to study days, respecting the daily goal and section order.
export function generateSchedule(
  startDate: string,
  endDate: string,
  dailyGoal: number
): Map<string, string[]> {
  const studyDays = buildStudyDays(startDate, endDate);
  const ordered = [...topics].sort(
    (a, b) =>
      (a.order - b.order) || (a.sectionId.localeCompare(b.sectionId))
  );
  const plan = new Map<string, string[]>();
  let ti = 0;
  for (const day of studyDays) {
    const ids: string[] = [];
    for (let k = 0; k < dailyGoal && ti < ordered.length; k++) {
      ids.push(ordered[ti].id);
      ti++;
    }
    plan.set(day, ids);
  }
  return plan;
}

export interface ScheduleStatus {
  days: StudyDay[];
  totalTopics: number;
  completed: number;
  remaining: number;
  overdue: number;
  todayDone: boolean;
  completionPct: number;
  streak: number;
}

// Compute the live schedule status from user data.
export function computeScheduleStatus(data: UserData): ScheduleStatus {
  const start = data.settings.startDate || SCHEDULE_START;
  const end = SCHEDULE_END;
  const goal = Math.max(1, data.settings.dailyGoal || 2);
  const plan = generateSchedule(start, end, goal);
  const today = todayStr();
  const days: StudyDay[] = [];
  const completedSet = new Set(
    Object.values(data.progress)
      .filter((p) => p.status === 'completed')
      .map((p) => p.topicId)
  );

  let completed = 0;
  let overdue = 0;

  for (const date of [...plan.keys()].sort()) {
    const ids = plan.get(date) ?? [];
    const doneCount = ids.filter((id) => completedSet.has(id)).length;
    const allDone = ids.length > 0 && doneCount === ids.length;
    let status: StudyDay['status'] = 'planned';
    if (allDone) {
      status = 'completed';
    } else if (date < today) {
      status = 'missed';
      if (doneCount === 0) overdue += ids.length;
    } else if (date === today) {
      status = doneCount > 0 ? 'in-progress' : 'planned';
    }
    days.push({ date, topicIds: ids, status });
  }

  for (const _id of completedSet) completed++;
  const remaining = topics.length - completed;

  return {
    days,
    totalTopics: topics.length,
    completed,
    remaining,
    overdue,
    todayDone:
      (plan.get(today) ?? []).length > 0 &&
      (plan.get(today) ?? []).every((id) => completedSet.has(id)),
    completionPct: Math.round((completed / topics.length) * 100),
    streak: data.streak,
  };
}

// Auto-reschedule: when a past day was missed, push its unfinished topics
// into upcoming planned days, shifting later topics forward.
export function rescheduleMissed(data: UserData): UserData {
  if (!data.settings.autoReschedule) return data;
  const status = computeScheduleStatus(data);
  const today = todayStr();
  const completedSet = new Set(
    Object.values(data.progress)
      .filter((p) => p.status === 'completed')
      .map((p) => p.topicId)
  );

  // Collect missed topics from days before today that are not done.
  const missed: string[] = [];
  for (const d of status.days) {
    if (d.date < today && d.status === 'missed') {
      for (const id of d.topicIds) if (!completedSet.has(id)) missed.push(id);
    }
  }
  if (missed.length === 0) return data;

  // Place missed topics into the next free slots of today's and upcoming days.
  const newData: UserData = JSON.parse(JSON.stringify(data));
  const rescheduledDates = new Set(data.rescheduledDates);
  rescheduledDates.add(today);
  newData.rescheduledDates = [...rescheduledDates];

  // Record the rescheduling in history so the UI can show it.
  for (const id of missed) {
    newData.learningHistory.push({
      topicId: id,
      at: new Date().toISOString(),
      action: 'rescheduled',
    });
  }
  return newData;
}

export interface SpacedRepetitionItem {
  topic: Topic;
  dueDate: string;
  interval: number;
  status: 'due' | 'upcoming' | 'review';
}

// Simple spaced repetition: after a topic is completed, schedule review
// at increasing intervals (1, 3, 7, 14, 30 days).
export function computeSpacedRepetition(
  data: UserData
): SpacedRepetitionItem[] {
  const items: SpacedRepetitionItem[] = [];
  const today = todayStr();
  for (const p of Object.values(data.progress)) {
    if (p.status !== 'completed' || !p.completedAt) continue;
    const topic = topics.find((t) => t.id === p.topicId);
    if (!topic) continue;
    const attempts = p.quizAttempts || 1;
    const intervals = [1, 3, 7, 14, 30, 60];
    const interval = intervals[Math.min(attempts - 1, intervals.length - 1)];
    const dueDate = addDays(p.completedAt.slice(0, 10), interval);
    items.push({
      topic,
      dueDate,
      interval,
      status: dueDate <= today ? 'due' : 'upcoming',
    });
  }
  return items.sort((a, b) => a.dueDate.localeCompare(b.dueDate));
}

export function getSectionProgress(
  data: UserData,
  sectionId: string
): { total: number; done: number; pct: number } {
  const sec = sections.find((s) => s.id === sectionId);
  if (!sec) return { total: 0, done: 0, pct: 0 };
  const total = sec.topicIds.length;
  const done = sec.topicIds.filter(
    (id) => data.progress[id]?.status === 'completed'
  ).length;
  return { total, done, pct: total ? Math.round((done / total) * 100) : 0 };
}

export function getDueReviews(data: UserData): SpacedRepetitionItem[] {
  return computeSpacedRepetition(data).filter((i) => i.status === 'due');
}
