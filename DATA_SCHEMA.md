# DATA_SCHEMA.md — TypeScript Contracts for xplore

All data files in `src/data/` must strictly match these interfaces. If a schema change is required, update this document in the same commit.

## 1. Glossary Terms (`src/types/term.ts`)

```ts
export type Category =
  | "Frontend"
  | "Backend"
  | "Networking"
  | "DevOps"
  | "AI & Data"
  | "Core CS";

export type ExternalLinkType =
  | "Docs"
  | "Reference"
  | "Q&A"
  | "Guide"
  | "Interactive";

export interface ExternalLink {
  name: string;             // e.g., "MDN Web Docs", "Wikipedia", "Stack Overflow"
  url: string;              // Valid HTTPS URL
  type: ExternalLinkType;
  description: string;      // 1 short sentence explaining why to visit
}

export interface TermEntry {
  slug: string;                   // Lowercase kebab-case URL id, e.g., "api"
  term: string;                   // Short display name, e.g., "API"
  fullForm: string;               // Expansion or plain subtitle, e.g., "Application Programming Interface"
  category: Category;
  eli5: string;                   // 1–2 sentences understandable by a complete beginner
  technicalDefinition: string;    // Crisp, accurate, interview-ready definition
  realWorldAnalogy: string;       // Memorable everyday comparison
  relatedSlugs: string[];         // Must match valid slugs in TERMS
  officialSites: ExternalLink[];  // 2–4 curated external resources
}
```

## 2. AI Agents & Models Hub (`src/types/aiHub.ts`)

```ts
export type AIKind = "model" | "agent" | "workflow";

export type AILicense = "Open Source" | "Open Weights" | "Proprietary";

export type AISurfaceTag =
  | "Browser"
  | "Self-Hosted"
  | "CLI"
  | "Desktop"
  | "API"
  | "Cloud";

export interface AIItem {
  slug: string;                   // Lowercase kebab-case id, e.g., "n8n", "hermes-agent"
  name: string;                   // Display name
  kind: AIKind;
  creator: string;                // Organization or team
  license: AILicense;
  surfaceTags: AISurfaceTag[];
  oneLiner: string;               // Short card summary (under 120 chars)
  eli5: string;                   // Plain-English explanation of what it actually does
  bestFor: string;                // Ideal use case for a beginner or builder
  officialUrl: string;            // Primary website to visit/try
  githubOrDocsUrl?: string;       // Optional official docs or repo link
  relatedTermSlugs: string[];     // Links back to glossary terms (e.g., ["llm", "mcp", "api"])
}
```

## 3. Trivia Time Stories (`src/types/trivia.ts`)

```ts
export type TriviaTag =
  | "Origins"
  | "Frontend"
  | "Bugs"
  | "Scaling"
  | "Culture";

export interface TriviaStory {
  id: string;                     // Unique id (slug or API item id)
  title: string;
  yearOrEra: string;              // e.g., "2013", "Dec 2026", "Early 2010s"
  tag: TriviaTag;
  readTime: string;               // e.g., "2 min read"
  summary: string;                // 1–2 sentence preview hook
  fullStory: string[];            // Short paragraphs (for static/expanded reads)
  relatedSlugs: string[];         // Valid term slugs to explore after reading
  sourceName?: string;            // e.g., "Dev.to", "Hacker News", "xplore Archive"
  sourceUrl?: string;             // Original article/blog URL for dynamic picks
  isDynamic?: boolean;            // true if fetched daily; false if static fallback
}
```

## 4. Curatable Lists (`src/types/lists.ts`)

```ts
export interface CuratedList {
  id: string;                     // Unique id (e.g., crypto.randomUUID() or slug + timestamp)
  name: string;                   // e.g., "Web Dev Basics"
  description?: string;           // Optional short note
  termSlugs: string[];            // Ordered list of TermEntry slugs
  createdAt: string;              // ISO timestamp
}
```

## Data Integrity Rules
- Every `slug` and `id` must be unique within its array.
- Every item in `relatedSlugs` / `relatedTermSlugs` should resolve to an existing `TermEntry.slug`.
- Keep `eli5` jargon-free. Avoid defining a word using another undefined acronym.
- Never invent pricing, benchmark scores, or fake URLs.