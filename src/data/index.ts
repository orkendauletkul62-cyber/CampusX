import type { Section, Topic } from '@/types';
import { section1, section1Topics } from './section1';
import { section2, section2Topics } from './section2';
import { section3, section3Topics } from './section3';
import { section4, section4Topics } from './section4';
import { section5, section5Topics } from './section5';
import { section6, section6Topics } from './section6';
import { section7, section7Topics } from './section7';
import { section8, section8Topics } from './section8';
import { section9, section9Topics } from './section9';
import { section10, section10Topics } from './section10';
import { section11, section11Topics } from './section11';
import { section12, section12Topics } from './section12';
import { section13, section13Topics } from './section13';
import { section14, section14Topics } from './section14';
import { section15, section15Topics } from './section15';

export const sections: Section[] = [
  section1, section2, section3, section4, section5, section6, section7, section8,
  section9, section10, section11, section12, section13, section14, section15,
];

export const topics: Topic[] = [
  ...section1Topics, ...section2Topics, ...section3Topics, ...section4Topics,
  ...section5Topics, ...section6Topics, ...section7Topics, ...section8Topics,
  ...section9Topics, ...section10Topics, ...section11Topics, ...section12Topics,
  ...section13Topics, ...section14Topics, ...section15Topics,
];

// Backfill each section's topicIds from its topics (keeps data in sync).
for (const s of sections) {
  s.topicIds = topics
    .filter((t) => t.sectionId === s.id)
    .sort((a, b) => a.order - b.order)
    .map((t) => t.id);
}

export const topicsBySection = new Map<string, Topic[]>();
for (const s of sections) {
  topicsBySection.set(
    s.id,
    topics.filter((t) => t.sectionId === s.id).sort((a, b) => a.order - b.order)
  );
}

export const topicMap = new Map<string, Topic>(topics.map((t) => [t.id, t]));
export const sectionMap = new Map<string, Section>(sections.map((s) => [s.id, s]));

export function getTopic(id: string): Topic | undefined {
  return topicMap.get(id);
}

export function getSection(id: string): Section | undefined {
  return sectionMap.get(id);
}

export function getTopicsForSection(sectionId: string): Topic[] {
  return topicsBySection.get(sectionId) ?? [];
}
