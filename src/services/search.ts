// Full-text search across topics and sections.
import { topics, sections, topicMap } from '@/data';
import type { Topic } from '@/types';

export interface SearchResult {
  topic: Topic;
  score: number;
  matchedField: string;
}

function normalize(s: string): string {
  return s.toLowerCase().replace(/[^\p{L}\p{N}\s]/gu, ' ').trim();
}

export function searchTopics(query: string, filterSection?: string): SearchResult[] {
  const q = normalize(query);
  if (!q) return [];
  const terms = q.split(/\s+/).filter(Boolean);
  const results: SearchResult[] = [];

  for (const t of topics) {
    if (filterSection && t.sectionId !== filterSection) continue;
    const title = normalize(t.title);
    const subtitle = normalize(t.subtitle);
    const explanation = normalize(t.explanation.join(' '));
    const concepts = normalize(t.concepts.join(' '));

    let score = 0;
    let matchedField = '';

    for (const term of terms) {
      if (title.includes(term)) {
        score += 10;
        matchedField = 'title';
      }
      if (subtitle.includes(term)) {
        score += 5;
        matchedField = matchedField || 'subtitle';
      }
      if (concepts.includes(term)) {
        score += 3;
        matchedField = matchedField || 'concepts';
      }
      if (explanation.includes(term)) {
        score += 1;
        matchedField = matchedField || 'explanation';
      }
    }

    if (score > 0) results.push({ topic: t, score, matchedField });
  }

  return results.sort((a, b) => b.score - a.score);
}

export function getTopicById(id: string): Topic | undefined {
  return topicMap.get(id);
}

export function getSectionTitle(sectionId: string): string {
  return sections.find((s) => s.id === sectionId)?.title ?? sectionId;
}
