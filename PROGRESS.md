# PROGRESS.md — Build Log for xplore

Update checkboxes at the end of every phase after `npx tsc --noEmit` and `npm run build` pass.

## Phase 0: App Shell, Logo & Light/Dark Theme
- [x] `src/styles/theme.css` created with light & dark CSS variables from `DESIGN.md`
- [x] Google Fonts (`Archivo` + `Newsreader`) & page title added to `index.html`
- [x] `src/hooks/useTheme.ts` persisting `xplore:theme` in `localStorage`
- [x] `src/components/Logo.tsx`
- [x] `src/components/Navbar.tsx`, `ThemeToggle.tsx`, `Footer.tsx`
- [x] All stub pages wired in `src/App.tsx` via React Router
- [x] `npx tsc --noEmit`, `npm run lint` & `npm run build` pass

## Phase 1: Core Knowledge Base & Curated Links
- [x] `src/types/term.ts` matching `DATA_SCHEMA.md`
- [x] `src/data/terms.ts` seeded with 44 terms (including `RAM`, `GPU`, `CPU`, `LLM`, `RAG`, `MCP`, `API`, `REST`, `HTTP`, `DNS`, `CORS`, `JSON`, `JWT`, `Docker`, `Git`, `CLI`, `SQL`, `HTML`, `CSS`, `DOM`)
- [x] External links curated across Wikipedia, MDN Web Docs, Stack Overflow, DevDocs.io, roadmap.sh, freeCodeCamp, and official docs
- [x] `TermCard.tsx`, `CategoryPills.tsx`, `ExternalLinkCard.tsx`
- [x] `HomePage.tsx` with hero, basic filter, category pills, and responsive grid
- [x] `TermDetailPage.tsx` with ELI5 box, technical definition, analogy, curated links, related terms, and not-found fallback
- [x] `npx tsc --noEmit` & `npm run build` pass

## Phase 2: Instant Search (`Cmd+K`) & Live Trending Terms
- [x] `src/hooks/useSearch.ts` wrapping Fuse.js
- [x] `src/components/CommandPalette.tsx` (`Cmd+K` / `Ctrl+K`, keyboard navigation)
- [x] `HomePage.tsx` search bar connected to `useSearch`
- [x] `src/hooks/useTrendingTerms.ts` (Hacker News API + 60-min cache + static fallback)
- [x] "Trending Now" strip rendered on `HomePage.tsx`
- [x] `npx tsc --noEmit` & `npm run build` pass
- [x] Add **Random Term** button in `Navbar.tsx` and **Term of the Day** card on `HomePage.tsx`

## Phase 3: AI Agents & Models Hub (`/ai-hub`)
- [ ] `src/types/aiHub.ts` matching `DATA_SCHEMA.md`
- [ ] `src/data/aiCatalog.ts` seeded with models, agents, and workflow tools (including `n8n` and `Hermes Agent`)
- [ ] `src/pages/AIHubPage.tsx` with type tabs, surface/license tag filters, and official links
- [ ] Compact AI Hub banner on `HomePage.tsx`
- [ ] `npx tsc --noEmit` & `npm run build` pass

## Phase 4: Flashcards & Interactive Micro-Widgets
- [ ] `src/pages/FlashcardsPage.tsx` (3D flip, category filter, shuffle, mastery tracking)
- [ ] ELI5 vs. Dev Mode toggle on `TermDetailPage.tsx`
- [ ] `HttpStatusWidget.tsx` rendered on `/term/http`
- [ ] `JsonPlaygroundWidget.tsx` rendered on `/term/json`
- [ ] `RamVsStorageWidget.tsx` rendered on `/term/ram`
- [ ] `npx tsc --noEmit` & `npm run build` pass

## Phase 5: Trivia Time (Tech Lore & Stories)
- [ ] `src/types/trivia.ts` matching updated `DATA_SCHEMA.md` (with `sourceName`, `sourceUrl`, `isDynamic`)
- [ ] `src/data/trivia.ts` fallback archive seeded with curated stories including React's skeptical JSConf US 2013 reception and the early Facebook ghost message bug
- [ ] `src/hooks/useDailyTrivia.ts` fetching 2–3 daily stories/articles from public APIs (e.g., Dev.to / Hacker News / Wikipedia), cached per day in `xplore:daily-trivia-cache`, with automatic fallback to `src/data/trivia.ts`
- [ ] `src/pages/TriviaPage.tsx` showing today's 2–3 dynamic picks at top + full curated archive with tag filters and original source links
- [ ] "Today's Trivia Time" spotlight card on `HomePage.tsx` showing the daily picks
- [ ] `npx tsc --noEmit`, `npm run lint` & `npm run build` pass

## Phase 6: Curatable Lists & LocalStorage Memory
- [ ] `src/types/lists.ts` and `src/hooks/useLocalStorage.ts`
- [ ] `src/hooks/useCuratedLists.ts` (create/rename/delete lists, add/remove terms, default starter list)
- [ ] `SaveToListButton.tsx` popover on `TermDetailPage.tsx`
- [ ] "Recently Viewed" strip on `HomePage.tsx` (last 6 terms)
- [ ] `src/pages/ListsPage.tsx`
- [ ] `npx tsc --noEmit` & `npm run build` pass

## Phase 7: Polish, Accessibility, SEO & Launch Prep
- [ ] `src/hooks/useDocumentTitle.ts` wired on every page
- [ ] Meta description & Open Graph tags in `index.html`
- [ ] `public/favicon.svg` added and linked in `index.html`
- [ ] Mobile audit completed at `375px` viewport (no overflow)
- [ ] `vercel.json` and `public/_redirects` SPA fallback rules added
- [ ] Final `npx tsc --noEmit` & `npm run build` clean

## Post-Launch Backlog (v2 — Only After Phase 7 Is Live)
- [ ] **Acronym Decoder Mode** (`AcronymDecoder.tsx`): paste a jargon-heavy sentence and highlight/link every recognized term inline
- [ ] **Backend & Community (`Node.js` + `Express` + `MySQL`)**: user accounts, cross-device list sync, community term submissions, and server-side daily trivia aggregation/RSS feeds
- [ ] **Wordmark Experiment**: optional `l`/`o` binoculars wordmark refinement if revisiting branding