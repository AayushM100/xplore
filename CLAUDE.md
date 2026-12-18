# CLAUDE.md — Project Rules for xplore

> **Project:** `xplore` — a calm, beginner-friendly tech knowledge hub, glossary, AI agents & models directory, flashcards trainer, trivia magazine, and curatable learning-list app.

## Mandatory Pre-Work Reading
Before modifying or creating any code, read the relevant spec files:
1. `DESIGN.md` — Visual identity, light/dark CSS tokens, typography, and banned UI patterns.
2. `ARCHITECTURE.md` — Exact folder structure, routes, hooks, and component responsibilities.
3. `DATA_SCHEMA.md` — TypeScript interfaces and data integrity rules.
4. `PROGRESS.md` — Current phase status and definition of done.

## Locked Tech Stack
- **Framework:** React + Vite + TypeScript (strict mode)
- **Routing:** `react-router-dom`
- **Search:** `fuse.js` (client-side fuzzy search)
- **Icons:** `lucide-react`
- **Styling:** Plain CSS with CSS custom properties (`src/styles/theme.css`). **Do NOT install or introduce Tailwind CSS, CSS-in-JS, or UI component libraries.**
- **Persistence:** Browser `localStorage` only (no backend, no auth, no database in Phases 0–7).

## Non-Negotiable Engineering Rules
1. **Stay strictly within the requested phase.** Do not refactor unrelated files or add unrequested features.
2. **Never break existing routes or rename exported types** without updating `DATA_SCHEMA.md` and `ARCHITECTURE.md`.
3. **Zero invented URLs or fake data.** Every `officialSites` link, `officialUrl`, and historical trivia detail must be real and accurate. If unsure about a secondary URL, omit it rather than guessing.
4. **TypeScript safety.** Never use `any` unless strictly unavoidable and commented. Keep data files strictly typed against `src/types/*`.
5. **Accessibility & responsiveness.** Every icon-only button requires an `aria-label`. All modals/popovers must close on `Escape`. Layouts must work cleanly down to `375px` mobile width with zero horizontal overflow.
6. **External links.** Always use `target="_blank" rel="noopener noreferrer"`.
7. **Component discipline.** Keep components small, readable, and focused. Reuse `useLocalStorage`, `useSearch`, and `TERMS` instead of duplicating logic.

## Verification Checklist (Run After Every Phase)
Before declaring any phase complete:
1. Run `npm run lint` to catch hook/style issues.
2. Run `npx tsc --noEmit` to catch all TypeScript errors.
3. Run `npm run build` to confirm a clean production bundle.
4. Fix every error or warning introduced by your changes.
5. Update `PROGRESS.md` by checking off completed tasks and noting what was built.
6. Summarize changed/added files clearly in your final message.