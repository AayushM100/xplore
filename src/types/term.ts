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
