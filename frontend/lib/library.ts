// WIVVI's research library: papers, concepts, associations, findings, topics,
// approved investigations and weekly questions, converted from the old Wix CMS
// (see tools in the PR description). Private fields were removed at conversion.
import papersJson from "../data/library/papers.json";
import conceptsJson from "../data/library/concepts.json";
import associationsJson from "../data/library/associations.json";
import topicsJson from "../data/library/topics.json";
import findingsJson from "../data/library/findings.json";
import investigationsJson from "../data/library/investigations.json";
import weeklyJson from "../data/library/weekly.json";
import eriJson from "../data/library/eri.json";

export interface Paper { id: string; slug: string; title: string; doi: string; authors: string; date: string; url: string; source: string; domains: string[]; keywords: string[]; sourceType: string[]; summary: string[]; keyFindings: string[]; limitations: string[]; methods: string[]; conceptIds: string[]; associationIds: string[]; topicIds: string[]; }
export interface Concept { id: string; slug: string; title: string; types: string[]; definition: string[]; aliases: string[]; paperIds: string[]; topicIds: string[]; findingIds: string[]; }
export interface Association { id: string; slug: string; title: string; conceptA: string; conceptB: string; relationshipTypes: string[]; evidenceStrength: number | null; novelty: number | null; interdisciplinary: number | null; confidence: number | null; crossDomain: number | null; reviewStatus: string; summary: string[]; reviewNotes: string[]; paperIds: string[]; topicIds: string[]; findingIds: string[]; }
export interface Topic { id: string; slug: string; title: string; summary: string; source: string; sourceUrl: string; keywords: string[]; evidenceStatus: string; paperIds: string[]; conceptIds: string[]; associationIds: string[]; }
export interface Finding { id: string; slug: string; title: string; statement: string[]; paperId: string; conceptIds: string[]; wivvi: string[]; authorsView: string[]; types: string[]; associationIds: string[]; projectIds: string[]; }
export type ReviewBlock = { h: string } | { p: string };
export interface Review { completedAt: string; blocks: ReviewBlock[]; sources: { title: string; url: string }[]; }
export interface Investigation { id: string; slug: string; title: string; question: string; date: string; areas: string[]; sources: string[]; depth: string; assessment: string[]; concepts: string[]; novelty: number | null; confidence: number | null; relationship: string[]; fields: string[]; overlap: string[]; fingerprint: { domain: string; score: number }[]; projectIds: string[]; review: Review | null; }
export interface WeeklyQuestion { question: string; why: string; date: string; }

export const papers = papersJson as unknown as Paper[];
export const concepts = conceptsJson as unknown as Concept[];
export const associations = associationsJson as unknown as Association[];
export const topics = topicsJson as unknown as Topic[];
export const findings = findingsJson as unknown as Finding[];
export const investigations = investigationsJson as unknown as Investigation[];
export const weekly = weeklyJson as unknown as WeeklyQuestion[];
export const eri = eriJson as unknown as { id: string; investigationIds: string[]; findingIds: string[]; associationIds: string[]; topicIds: string[] };

function pick<T extends { id: string }>(list: T[], ids: string[] | undefined): T[] {
  const set = new Set(ids ?? []);
  return list.filter((item) => set.has(item.id));
}
export const byId = {
  paper: (id: string) => papers.find((p) => p.id === id),
  concept: (id: string) => concepts.find((c) => c.id === id),
};
export const pickPapers = (ids?: string[]) => pick(papers, ids);
export const pickConcepts = (ids?: string[]) => pick(concepts, ids);
export const pickAssociations = (ids?: string[]) => pick(associations, ids);
export const pickTopics = (ids?: string[]) => pick(topics, ids);
export const pickFindings = (ids?: string[]) => pick(findings, ids);
export const pickInvestigations = (ids?: string[]) => pick(investigations, ids);

/** Short citation, e.g. "Grant, Raulin & Freund (2015)". */
export function citation(paper: Paper): string {
  const names = paper.authors.split(",").map((a) => a.trim()).filter(Boolean).map((a) => a.split(" ").pop() ?? a);
  const who = names.length > 2 ? `${names[0]} et al.` : names.join(" & ");
  return `${who} (${paper.date.slice(0, 4)})`;
}
