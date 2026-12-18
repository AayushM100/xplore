# ARCHITECTURE.md — Structure & Data Flow for xplore

## Directory Structure

```text
xplore/
├── public/
│   ├── favicon.svg              # Standalone minimal binoculars icon
│   └── _redirects               # Netlify SPA fallback rule (Phase 7)
├── src/
│   ├── styles/
│   │   └── theme.css            # Light/dark CSS variables, reset, typography, utilities
│   ├── types/
│   │   ├── term.ts              # TermEntry, Category, ExternalLink
│   │   ├── aiHub.ts             # AIItem, AIKind, AILicense
│   │   ├── trivia.ts            # TriviaStory, TriviaTag
│   │   └── lists.ts             # CuratedList
│   ├── utils/
│   │   └── stickyTone.ts        # getStickyTone(category) + getTilt(slug) note helpers
│   ├── data/
│   │   ├── terms.ts             # Core glossary terms (35+ seeded entries)
│   │   ├── aiCatalog.ts         # AI models, autonomous/browser agents & workflows
│   │   └── trivia.ts            # Tech history & engineering lore stories
│   ├── hooks/
│   │   ├── useTheme.ts          # Light/dark theme state + localStorage + data-theme
        |── useDailyTrivia.ts    # Fetches 2–3 daily stories from public APIs (Dev.to/HN/Wiki) + 24h cache + static fallback
│   │   ├── useLocalStorage.ts   # Safe generic JSON localStorage hook
│   │   ├── useSearch.ts         # Fuse.js search wrapper over TERMS
│   │   ├── useTrendingTerms.ts  # Hacker News API fetcher + 60-min cache + fallback
│   │   ├── useCuratedLists.ts   # CRUD for user-created term collections
│   │   └── useDocumentTitle.ts  # Per-page dynamic <title> updater (Phase 7)
│   ├── components/
│   │   ├── Logo.tsx             # Monoline binoculars SVG + lowercase "xplore" wordmark
        ├── AcronymDecoder.tsx   # Paste jargon-heavy text to highlight & link recognized terms inline (Backlog/Optional)
│   │   ├── ThemeToggle.tsx      # Accessible light/dark switcher button
│   │   ├── Navbar.tsx           # Brand, primary nav links, Cmd+K trigger, theme toggle
│   │   ├── Footer.tsx           # Minimal editorial footer
│   │   ├── SearchBar.tsx        # Hero search input wired to Fuse.js
│   │   ├── CommandPalette.tsx   # Global Cmd+K / Ctrl+K keyboard modal
│   │   ├── TermCard.tsx         # Compact term preview card for grids
│   │   ├── CategoryPills.tsx    # Horizontal filter pill bar
│   │   ├── ExternalLinkCard.tsx # Curated outbound link card (Docs/Reference/Q&A/Guide)
│   │   ├── SaveToListButton.tsx # Popover to add/remove a term across user lists
│   │   └── widgets/
│   │       ├── HttpStatusWidget.tsx    # Interactive HTTP status code explorer
│   │       ├── JsonPlaygroundWidget.tsx# Live JSON validator & key counter
│   │       └── RamVsStorageWidget.tsx  # Desk-vs-cabinet RAM analogy slider
│   ├── pages/
│   │   ├── HomePage.tsx         # Hero, search, Trending Now, categories, grid, Trivia & AI spotlights, Random Term, Term of the Day
│   │   ├── TermDetailPage.tsx   # Full term breakdown, ELI5/Dev toggle, widget slot, links, related terms
│   │   ├── AIHubPage.tsx        # Filterable directory of AI models, agents & workflows
│   │   ├── FlashcardsPage.tsx   # 3D flip card study deck reusing TERMS
│   │   ├── TriviaPage.tsx       # Editorial tech lore stories with expandable reader
│   │   ├── ListsPage.tsx        # User-curated term lists manager
│   │   └── NotFoundPage.tsx     # Clean 404 recovery page
│   ├── App.tsx                  # BrowserRouter, layout shell, CommandPalette state, routes
│   └── main.tsx                 # React entry point importing theme.css
├── CLAUDE.md
├── DESIGN.md
├── ARCHITECTURE.md
├── DATA_SCHEMA.md
├── PROGRESS.md
├── vercel.json                  # Vercel SPA rewrite rule (Phase 7)
└── index.html
```

## Routes
| Route | Page Component | Purpose |
| :--- | :--- | :--- |
| `/` | `HomePage` | Search, category filter, Trending Now strip, AI Hub banner, Trivia spotlight, Recently Viewed, Term Grid |
| `/term/:slug` | `TermDetailPage` | Term full form, ELI5/Dev toggle, analogy, interactive widget (if mapped), external links, related terms, Save to List |
| `/ai-hub` | `AIHubPage` | Models, browser/autonomous agents, and workflow automation tools (e.g., n8n, Hermes Agent) |
| `/flashcards` | `FlashcardsPage` | Interactive study deck powered directly by `src/data/terms.ts` |
| `/trivia` | `TriviaPage` | Tech history & engineering lore stories linked to term slugs |
| `/lists` | `ListsPage` | Create, manage, and browse custom localStorage term collections |
| `*` | `NotFoundPage` | Graceful fallback for unknown routes |

## localStorage Keys
Namespace every key with `xplore:` to avoid collisions:
- `xplore:theme` — `"light" | "dark"`
- `xplore:daily-trivia-cache` — `{ date: string, stories: TriviaStory[] }` (refreshes once per calendar day)
- `xplore:trending-cache` — `{ fetchedAt: number, slugs: string[] }` (TTL: 60 minutes)
- `xplore:curated-lists` — `CuratedList[]`
- `xplore:recently-viewed` — `string[]` (max 6 most recent term slugs)

## Interactive Widget Mapping (`TermDetailPage.tsx`)
| Term Slug | Widget Component |
| :--- | :--- |
| `http` | `HttpStatusWidget` |
| `json` | `JsonPlaygroundWidget` |
| `ram` | `RamVsStorageWidget` |