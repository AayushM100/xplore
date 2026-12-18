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
