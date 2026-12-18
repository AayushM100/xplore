# DESIGN.md — Visual Identity for xplore
 
> **Direction: Neo-brutalism on graph paper.**
> xplore looks like a desk covered in sticky notes: a grid-paper background, flat colored notes, thick black outlines, and hard offset shadows. Nothing is soft, blurred or rounded. The look is loud, but the layout stays plain and the reading text stays calm, because the audience is beginners.
 
This file is the single source of truth for visuals. It replaces the earlier Newsreader + Inter, calm-editorial direction. Follow `CLAUDE.md` rules: plain CSS custom properties in `src/styles/theme.css`, no Tailwind, no CSS-in-JS, no UI libraries.
 
---
 
## 1. Principles
 
1. **Everything is an object on a desk.** Every interactive or content element is a flat slab with a thick black border and a hard shadow. Nothing floats on a blur.
2. **Pure black is the structure.** Borders and shadows use `#000000` in light mode. Structure carries meaning: a thick border means "this is a thing you can act on or read", a bare line means "this is just a divider".
3. **Sticky notes are the memorable element.** Spend the boldness here. Term cards, the Term of the Day, and trivia stories are sticky notes (flat color, slight tilt, black outline, hard shadow). Everything around them stays quiet: paper, black text, plain slabs.
4. **Loud shell, calm reading.** Headlines are heavy and wide. Body text is a book serif on a plain slab with generous line height. Never put long reading text on a saturated color.
5. **Raw, not messy.** The brutalism is in borders, shadows, color blocks and type weight. Alignment stays strict. Spacing sits on an 8px grid. Tilt only on sticky notes, never on text or controls.
6. **Honest feedback.** Pressing a button physically pushes it into the page (shadow collapses). That is the main motion language.
 
### Banned patterns
 
- Border radius above `0`, anywhere, with no exceptions
- Blurred shadows, `box-shadow` with blur radius, `filter: drop-shadow` with blur, glassmorphism
- Gradients (as backgrounds, text fills, or button fills), glows, neon outlines
- Tinted near-black (`#0B0B0B`, `#111`) in light mode. Black is `#000`
- Tracked-out ALL-CAPS eyebrow labels above headings; middle-dot meta strings (`A · B · C`); spaced em-dash labels; `→` appended to every link or button
- Accenting a single word of a headline with a different color or italic
- Fade-and-slide-up entrance on every section; hover transitions on every card
- Stock icons inside colored circles; emoji as icons
- Numbered markers (01 / 02 / 03) on content that is not a real sequence
- More than one sticky color per card, or text on sticky notes in anything but black
 
---
 
## 2. Color tokens
 
Light mode is graph paper. Dark mode is a dark desk with the same notes on it. Sticky note colors stay bright in both themes, and text on them is always black.
 
| Token | Light | Dark | Role |
| :--- | :--- | :--- | :--- |
| `--paper` | `#F7F7F2` | `#1B1B1B` | Page background (under the grid) |
| `--slab` | `#FFFFFF` | `#262626` | Plain panels, inputs, reading surfaces |
| `--ink` | `#000000` | `#F7F7F2` | Text, borders, shadows (flips in dark mode) |
| `--ink-soft` | `#3D3D3D` | `#C9C9C2` | Secondary text. Contrast is at least 7:1 on `--slab` |
| `--grid` | `rgba(0,0,0,0.08)` | `rgba(255,255,255,0.07)` | Graph-paper lines |
| `--accent` | `#2B44FF` | `#8FA0FF` | Links, focus ring, primary action fill (electric blue) |
| `--on-accent` | `#FFFFFF` | `#000000` | Text on `--accent` |
| `--note-yellow` | `#FFE45C` | `#FFE45C` | Sticky note |
| `--note-pink` | `#FF8FB1` | `#FF8FB1` | Sticky note |
| `--note-blue` | `#8ED1FC` | `#8ED1FC` | Sticky note |
| `--note-green` | `#A7F070` | `#A7F070` | Sticky note |
| `--note-orange` | `#FFB066` | `#FFB066` | Sticky note |
| `--note-ink` | `#000000` | `#000000` | Text and borders on sticky notes. Never flips |
| `--danger` | `#E0201B` | `#FF6B66` | Invalid JSON, destructive actions |
| `--success` | `#1FA84F` | `#5BE08A` | "Mastered", saved confirmation |
 
Rules:
- `--accent` is the only non-note color for interactive emphasis. One primary button per view.
- Sticky notes keep a **fixed `--note-ink` black border** in both themes, so they read as paper objects in dark mode. Their shadow is `--ink`-colored (off-white in dark mode) so they still lift off the dark desk.
- Never put `--ink-soft` text on a sticky note. Use `--note-ink`.
 
### `theme.css` token block (ready to paste)
 
```css
:root {
  --paper: #F7F7F2;
  --slab: #FFFFFF;
  --ink: #000000;
  --ink-soft: #3D3D3D;
  --grid: rgba(0, 0, 0, 0.08);
  --accent: #2B44FF;
  --on-accent: #FFFFFF;
  --danger: #E0201B;
  --success: #1FA84F;
 
  --note-yellow: #FFE45C;
  --note-pink: #FF8FB1;
  --note-blue: #8ED1FC;
  --note-green: #A7F070;
  --note-orange: #FFB066;
  --note-ink: #000000;
 
  --bw: 3px;            /* standard border */
  --bw-heavy: 5px;      /* hero slab, page-level frames */
  --shadow-x: 6px;
  --shadow-y: 6px;
  --shadow: var(--shadow-x) var(--shadow-y) 0 var(--ink);
  --shadow-lg: 10px 10px 0 var(--ink);
  --shadow-sm: 3px 3px 0 var(--ink);
  --note-shadow: 6px 6px 0 var(--ink);
 
  --font-display: "Archivo", "Arial Black", Impact, sans-serif;
  --font-body: "Newsreader", Georgia, "Times New Roman", serif;
  --font-code: ui-monospace, "SFMono-Regular", Menlo, Consolas, monospace;
 
  --focus: var(--accent);
  color-scheme: light;
}
 
:root[data-theme="dark"] {
  --paper: #1B1B1B;
  --slab: #262626;
  --ink: #F7F7F2;
  --ink-soft: #C9C9C2;
  --grid: rgba(255, 255, 255, 0.07);
  --accent: #8FA0FF;
  --on-accent: #000000;
  --danger: #FF6B66;
  --success: #5BE08A;
  color-scheme: dark;
}
 
@media (max-width: 480px) {
  :root {
    --bw: 2px;
    --bw-heavy: 4px;
    --shadow-x: 4px;
    --shadow-y: 4px;
    --note-shadow: 4px 4px 0 var(--ink);
    --shadow-lg: 6px 6px 0 var(--ink);
  }
}
 
html { background: var(--paper); }
body {
  margin: 0;
  color: var(--ink);
  font-family: var(--font-body);
  background-color: var(--paper);
  background-image:
    linear-gradient(var(--grid) 1px, transparent 1px),
    linear-gradient(90deg, var(--grid) 1px, transparent 1px);
  background-size: 24px 24px;
}
```
 
`useTheme.ts` sets `data-theme` on `<html>` as already specified in `ARCHITECTURE.md`. If no stored `xplore:theme`, follow `prefers-color-scheme`. The grid is a static background and is the only "gradient" allowed, because it is a pattern, not a color blend.
 
---
 
## 3. Typography
 
Two typefaces, clearly different: a heavy wide grotesque for everything that shouts, a book serif for everything you read.
 
| Role | Family | Settings |
| :--- | :--- | :--- |
| Display, headings, buttons, nav, labels, pills | **Archivo** (variable) | Weight 800–900, width 112–125 for headings; weight 700, width 100 for buttons and small UI |
| Body, definitions, ELI5 text, trivia stories | **Newsreader** (variable) | Weight 400–500, optical size auto, italic for analogies |
| Code, JSON playground, HTTP codes | System monospace stack | Weight 500 |
 
Google Fonts link for `index.html` (replaces the Newsreader + Inter link from Phase 0):
 
```html
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link href="https://fonts.googleapis.com/css2?family=Archivo:ital,wdth,wght@0,62..125,100..900;1,62..125,100..900&family=Newsreader:ital,opsz,wght@0,6..72,400..700;1,6..72,400..700&display=swap" rel="stylesheet" />
```
 
### Type scale (1.25 ratio, fluid at the top end)
 
| Token | Size | Line height | Use |
| :--- | :--- | :--- | :--- |
| `--text-hero` | `clamp(2.75rem, 9vw, 6rem)` | 0.95 | Home hero headline only |
| `--text-h1` | `clamp(2.25rem, 6vw, 3.75rem)` | 1.0 | Page titles |
| `--text-h2` | `clamp(1.5rem, 3.5vw, 2.25rem)` | 1.1 | Section titles |
| `--text-h3` | `1.25rem` | 1.2 | Card titles, widget titles |
| `--text-body` | `1.125rem` (18px) | 1.65 | Reading text (serif needs the extra air) |
| `--text-small` | `0.9375rem` | 1.5 | Meta, helper text |
| `--text-ui` | `1rem` | 1.2 | Buttons, pills, nav |
 
Rules:
- Headings: Archivo, weight 900, width 125, `letter-spacing: -0.02em`, **sentence case or lowercase**. Not all caps.
- Reading width: `max-width: 62ch` for body text.
- Body text color is `--ink` on `--slab` or `--paper`. On a sticky note, text is `--note-ink`.
- Links in body text: `--accent`, `text-decoration: underline`, `text-decoration-thickness: 3px`, `text-underline-offset: 3px`. Hover swaps to a solid `--accent` background with `--on-accent` text.
- Term names such as `RAG`, `CORS`, `MCP` are set in Archivo 900 on cards so they read as stamps.
 
---
 
## 4. Shape, border and shadow system
 
| Thing | Border | Shadow | Radius |
| :--- | :--- | :--- | :--- |
| Button, pill, input, slab, card | `var(--bw) solid var(--ink)` | `var(--shadow)` (6px 6px 0) | `0` |
| Small control (icon button, tag) | `var(--bw) solid var(--ink)` | `var(--shadow-sm)` | `0` |
| Sticky note | `var(--bw) solid var(--note-ink)` | `var(--note-shadow)` | `0` |
| Hero slab, modal | `var(--bw-heavy) solid var(--ink)` | `var(--shadow-lg)` | `0` |
| Divider | `var(--bw) solid var(--ink)` line, no shadow | none | `0` |
 
### Elevation states (the main motion)
 
All three states use only `transform` and `box-shadow`, with `transition: transform 80ms steps(2), box-shadow 80ms steps(2)`. Stepped easing keeps it snappy and mechanical.
 
- **Rest:** at its home position, full shadow.
- **Hover** (pointer devices only, `@media (hover: hover)`): `transform: translate(-2px, -2px)`; shadow grows by 2px.
- **Active / pressed:** `transform: translate(var(--shadow-x), var(--shadow-y))`; `box-shadow: 0 0 0 var(--ink)`. The element sits flat on the page.
- **Selected / toggled on** (category pill, active tab, mastered card): stays in the pressed position with a flat `--accent` fill, or a sticky note color fill for pills.
 
### Sticky note tilt
 
Sticky notes are rotated by a small fixed angle chosen from the term's slug (not random per render, to avoid layout shifts between renders): `-2deg`, `-1deg`, `0deg`, `1deg`, `2deg`. On hover, tilt eases to `0deg`. On mobile (`max-width: 480px`), cap tilt at `±1deg` and keep every note inside its grid cell, so no horizontal overflow happens.
 
---
 
## 5. Sticky note color assignment
 
Color encodes **category**, so it carries information. A term's note color is deterministic: the same category always gets the same color.
 
> **Implementation note (new helper):** add `src/utils/stickyTone.ts` exporting `getStickyTone(category: Category): 'yellow' | 'pink' | 'blue' | 'green' | 'orange'`, a plain lookup map keyed by the `Category` union in `DATA_SCHEMA.md`, with unmapped categories falling back to a stable hash of the category string. Also export `getTilt(slug: string): number`. Add this file to `ARCHITECTURE.md` when you build it (CLAUDE.md rule 2). If there are more than five categories, two categories can share a color, but never two *related* categories next to each other in the pill bar.
 
CSS classes: `.note`, `.note--yellow`, `.note--pink`, `.note--blue`, `.note--green`, `.note--orange`. Each sets `background: var(--note-*)`, `color: var(--note-ink)`.
 
Fixed uses outside the category rule:
- **Term of the Day:** always `--note-yellow`, rotated `-2deg`, with a pin (see 8.7).
- **Trivia stories:** `--note-orange` for dynamic daily picks, `--note-blue` for archive stories, so the page shows at a glance what is live and what is archived. The daily picks also carry a `live` tag.
- **AI Hub items:** the note color follows `AIKind` (model, browser agent, autonomous agent, workflow), not license.
 
---
 
## 6. Layout
 
- Max content width `1180px`, centered, with `24px` side padding (`16px` at 375px).
- 12-column CSS grid on desktop, 4 on tablet, 1–2 on mobile. Gap `24px` (`16px` mobile), sized so shadows never clip: keep the gap larger than the shadow offset.
- Headings, body text and cards are **left-aligned**. Center-align only the 404 page and empty states.
- Section spacing: `64px` between major sections (`40px` mobile). Sections are separated by a `--bw` black rule, not by background color changes.
- The page itself is always `--paper` with the grid. Long reading areas (term definitions, trivia stories) sit on a `--slab` panel so grid lines never run behind paragraphs.
 
### Home page wireframe (`/`)
 
```text
┌────────────────────────────────────────────────────────────┐
│ [logo] xplore   terms  ai hub  flashcards  trivia  lists   │  Navbar (slab, heavy bottom border)
│                              [random] [⌘K search] [theme]  │
├────────────────────────────────────────────────────────────┤
│                                                            │
│  tech words,              ┌──────────┐                     │
│  explained like           │ term of  │ (yellow note, -2°)  │
│  a human.                 │ the day  │                     │
│                           │  RAG     │                     │
│  ┌──────────────────────┐ │ ...      │                     │
│  │ search any term...   │ └──────────┘                     │
│  └──────────────[go]────┘                                  │
│                                                            │
├────────────────────────────────────────────────────────────┤
│ Trending now:  [LLM] [Rust] [WASM] [MCP]   (flat tag chips)│
├────────────────────────────────────────────────────────────┤
│ [all] [web] [ai] [data] [hardware] ...   (pill bar)        │
│ ┌note┐ ┌note┐ ┌note┐ ┌note┐                                │
│ │API │ │CPU │ │DNS │ │RAG │   term grid (4 / 2 / 1 cols)   │
│ └────┘ └────┘ └────┘ └────┘                                │
├────────────────────────────────────────────────────────────┤
│ Recently viewed (6)                                        │
├──────────────────────────┬─────────────────────────────────┤
│ Today's trivia (orange)  │ AI hub banner (slab, blue btn)  │
└──────────────────────────┴─────────────────────────────────┘
```
 
The hero's memorable moment is **the search slab and the Term of the Day note together**. The giant headline sits left, the tilted yellow note sits right (below the headline on mobile, `-1deg`).
 
### Term detail wireframe (`/term/:slug`)
 
```text
┌────────────────────────────────────────────────────────────┐
│ ← all terms                                                │
│ ┌─ note (category color) ────────┐  [save to list]         │
│ │ CORS                           │                         │
│ │ cross-origin resource sharing  │                         │
│ └────────────────────────────────┘                         │
│ [ eli5 ][ dev ]   (segmented toggle, selected = pressed)   │
│ ┌─ slab ─────────────────────────────────────────────────┐ │
│ │ definition text (serif, 62ch)                          │ │
│ │ analogy (italic, left black bar 8px)                   │ │
│ └────────────────────────────────────────────────────────┘ │
│ ┌─ widget slab (http / json / ram only) ─────────────────┐ │
│ └────────────────────────────────────────────────────────┘ │
│ Learn more: [link card] [link card] [link card]            │
│ Related: [chip] [chip] [chip]                              │
└────────────────────────────────────────────────────────────┘
```
 
### AI Hub wireframe (`/ai-hub`)
 
```text
 h1 ai hub
 [models][browser agents][autonomous agents][workflows]   tabs (pressed = selected)
 surface: [web][cli][api]   license: [open][closed]      tag toggles
 ┌note─────────┐ ┌note─────────┐ ┌note─────────┐
 │ name        │ │ ...         │ │ ...         │
 │ one-liner   │ │             │ │             │
 │ [official site] (black btn)   │ │             │
 └─────────────┘ └─────────────┘ └─────────────┘
```
 
---
 
## 7. Interaction, motion and accessibility
 
### Motion
 
- **User-triggered:** button press, pill select, tab select, toggle, popover open (scale from `0.96` to `1`, 100ms, stepped), flashcard flip, widget sliders. All described in section 4.
- **One orchestrated moment:** on first load of `/` only, the Term of the Day note "slaps" onto the page: it starts `translate(24px, -40px) rotate(6deg)`, scale `1.06`, lands at its resting tilt in 220ms with `steps(4)`, and its shadow appears on landing. This runs once per session (`sessionStorage` is not used; use a module-level flag), not on route changes.
- **Flashcards:** 3D flip, 400ms, `ease-out`. Cards are slabs; mastered cards switch their fill to `--success`.
- No parallax, no scroll-triggered animation, no looping animation.
- `@media (prefers-reduced-motion: reduce)`: remove the slap, the flip becomes an instant swap, hover and press translation stays (it is a direct response to input and uses no animation: set `transition: none`).
 
### Focus and keyboard (CLAUDE.md rule 5)
 
- `:focus-visible` on every interactive element: `outline: 4px solid var(--focus); outline-offset: 3px;`. On sticky notes, use `outline-color: #000` and `box-shadow: 0 0 0 7px var(--accent)` so the ring is visible on all five note colors.
- Never remove outlines without a replacement.
- Command palette, save-to-list popover and any modal close on `Escape`, trap focus while open, and return focus to the trigger.
- Every icon-only button has an `aria-label`. Minimum hit target `44 × 44px`.
- Toggle states use `aria-pressed` or `aria-selected`, not just color.
 
### Contrast
 
- Body text on `--slab` / `--paper`: at least 7:1 in both themes.
- Black on all five note colors: at least 9:1.
- `--on-accent` on `--accent`: at least 4.5:1 in both themes (white on `#2B44FF`, black on `#8FA0FF`).
- State is never conveyed by color alone: selected pills also sit in the pressed position and get a check icon from `lucide-react`.
 
### Responsive
 
- Verify at `375px`: no horizontal overflow, grids collapse to 1–2 columns, nav collapses to a hamburger slab (`aria-expanded`), tilt capped at `±1deg`, borders and shadows reduced via the `max-width: 480px` tokens.
- Wide content (code, JSON output, tables) scrolls inside its own `overflow-x: auto` slab.
 
---
 
## 8. Components
 
All components use the tokens and classes above. Class names are suggestions; keep them in `theme.css` or a colocated plain `.css` file per component.
 
### 8.1 Buttons (`.btn`)
 
- Base: `Archivo 700`, `--text-ui`, padding `12px 20px`, `--bw` border, `--shadow`, no radius, `cursor: pointer`.
- **Primary** (`.btn--primary`): `--accent` fill, `--on-accent` text. One per view.
- **Default** (`.btn`): `--slab` fill, `--ink` text.
- **Note button** (`.btn--yellow` etc.): sticky note fill, black text, used for "random term" and "shuffle".
- **Danger** (`.btn--danger`): `--danger` fill, white text in light mode, black in dark.
- Disabled: `opacity: 1`, fill `--paper`, text `--ink-soft`, dashed border, no shadow. Never rely on opacity alone.
- Button copy is plain and active: "Save to list", "Shuffle deck", "Mark as mastered". No trailing arrows.
 
### 8.2 Logo (`Logo.tsx`)
 
- Monoline binoculars, stroke `3px`, `stroke-linecap: square`, `stroke-linejoin: miter`, drawn in `currentColor`, inside a `40px` square with `--bw` black border and `--note-yellow` fill, with a `3px 3px 0` shadow.
- Wordmark: lowercase `xplore`, Archivo 900, width 125, `letter-spacing: -0.03em`, `--ink`.
- `favicon.svg`: the binoculars on a yellow square with a black border, no wordmark. Colors are fixed (not theme-dependent), since favicons cannot follow the page theme reliably.
- The wordmark experiment in the PROGRESS backlog stays optional.
 
### 8.3 Navbar and ThemeToggle
 
- Navbar: `--slab` background, `--bw-heavy` bottom border, sticky at top. Links are Archivo 700; the current route is a pressed `--note-yellow` tab, not an underline.
- Cmd+K trigger is a slab button showing the shortcut keys in two small bordered key caps (`⌘` and `K`), real `<kbd>` elements.
- ThemeToggle: a square slab button with a `lucide-react` `Sun` / `Moon` icon and `aria-label="Switch to dark theme"` / `"Switch to light theme"`. It is a square, never a circle.
 
### 8.4 SearchBar and CommandPalette
 
- **SearchBar (hero):** one slab with `--bw-heavy` border and `--shadow-lg`. Input is Archivo 700 at `1.25rem`, placeholder "Search a term, like API or Docker". The "Go" button is attached on the right, primary style, sharing the slab border (no gap).
- Search results dropdown: stacked slab rows separated by `--bw` rules; the highlighted row (keyboard focus) is filled `--note-yellow`.
- **CommandPalette:** centered slab, `--bw-heavy` border, `--shadow-lg`, over a `rgba(0,0,0,0.6)` overlay with **no blur**. Same row rules as above. Footer row lists key hints in key caps: `↑↓`, `Enter`, `Esc`.
 
### 8.5 TermCard (the signature component)
 
```text
┌──────────────────────────┐  note fill = category color
│ CORS                     │  term name: Archivo 900, --text-h3
│ cross-origin resource…   │  full form: Archivo 600, small
│                          │
│ Lets a website ask       │  ELI5 one-liner: Newsreader, clamp to 3 lines
│ another site for data.   │
│                  [web]   │  category chip (white slab, small)
└──────────────────────────┘
```
 
- Whole card is a link to `/term/:slug`. Tilt from `getTilt(slug)`.
- Rest → hover → pressed states from section 4.
- Category chip: `--slab` fill, `--note-ink` text, `2px` border.
- If a user list contains the term, a small `Bookmark` icon sits top-right in a black-bordered square. This is information, not decoration.
 
### 8.6 CategoryPills
 
- Horizontal scroll on mobile (`overflow-x: auto`, scroll-snap, padded so shadows are not clipped). On desktop they wrap.
- Each pill is a small button (`--shadow-sm`). Selected pill: pressed position, filled with its category's note color, plus a `Check` icon. Unselected: `--slab`.
- "All" is always first.
 
### 8.7 Term of the Day and Random Term
 
- Term of the Day: yellow note, `-2deg`, with a **tape strip** at the top: a `64px × 20px` rectangle, `rgba(255,255,255,0.55)` fill in light mode and `rgba(0,0,0,0.25)` in dark, `2px` black border, rotated `-4deg`. The tape is a solid translucent fill, not a blur or gradient. The label inside says "Term of the day" in Archivo 700, sentence case.
- Random Term button in the Navbar is a `.btn--pink` slab with a `Shuffle` icon and visible text "Random term" on desktop; on mobile it shrinks to the icon with `aria-label="Open a random term"`.
 
### 8.8 ExternalLinkCard
 
- Slab, `--bw` border, `--shadow-sm`. Left edge has an `8px` solid black block, with a small kind tag (Docs, Reference, Q&A, Guide) as a flat chip in a fixed note color per kind: Docs = blue, Reference = green, Q&A = orange, Guide = pink.
- Title in Archivo 700, domain in `--ink-soft`. Always `target="_blank" rel="noopener noreferrer"` with an `ExternalLink` icon and a visually hidden "(opens in a new tab)".
 
### 8.9 SaveToListButton popover
 
- Trigger: default `.btn` with a `Bookmark` icon and the text "Save to list".
- Popover: slab, `--bw` border, `--shadow`, `min-width: 260px`, anchored below the trigger. Each list is a row with a real checkbox styled as a `24px` black-bordered square; checked = `--accent` fill with a white check.
- "New list" row: an inline input and a primary "Create list" button.
- Closes on `Escape` and outside click. Confirmation is plain text in the popover: "Saved to Starter list."
 
### 8.10 Footer
 
- Full-width `--slab`, `--bw-heavy` top border. One line of text, sentence case: "xplore. Free, no account, everything stays in your browser." Links are underlined, `--accent`.
 
### 8.11 Widgets (`widgets/`)
 
All widgets live in a slab with a `--bw-heavy` border and a title bar: a `--note-yellow` strip with the widget name in Archivo 800 and a `--bw` bottom border.
 
- **HttpStatusWidget:** a grid of status-code buttons (200, 301, 404, 500 and so on). Each button's fill follows its class: 2xx green note, 3xx blue, 4xx orange, 5xx pink. Selecting one shows a result slab below with the code, name and a one-line plain meaning.
- **JsonPlaygroundWidget:** a `<textarea>` in `--font-code` on `--slab` with a `--bw` border. Status line below: valid shows a `--success` fill block with `Check` icon and "Valid JSON, 12 keys"; invalid shows a `--danger` fill block with `X` icon and the parser's message. Both use text and icon, never color alone.
- **RamVsStorageWidget:** the desk vs cabinet analogy as two thick-bordered rectangles (desk = yellow note, cabinet = blue note). A native `<input type="range">` styled with a `--bw` track, `0` radius, a square `28px` thumb with border and `--shadow-sm`. Slider value labels are real text.
 
### 8.12 Pages
 
- **FlashcardsPage:** card is a large note (`min-height: 280px`) with `--bw-heavy` border, front shows the term, back shows ELI5. Buttons below: "Mastered" (`--success` fill), "Still learning" (default), "Shuffle deck" (pink). Progress is a segmented bar: one `--bw` bordered cell per card, filled `--success` when mastered. It uses real counts and is not a 01/02/03 decoration.
- **TriviaPage:** top section "Today's picks" has 2–3 orange notes with a `live` chip. Below, the archive in blue notes with tag filter pills. "Read story" expands the note in place (height animates in 150ms, stepped) into a slab reader at `62ch`. Original source link is always visible as a default `.btn`.
- **ListsPage:** each list is a slab with its name in an editable field, a count chip, and term chips (small yellow notes). Delete uses `.btn--danger` and requires a second explicit click in the same row ("Delete list?" → "Yes, delete"). No browser `confirm()`.
- **NotFoundPage:** centered. Huge `404` in Archivo 900 at `--text-hero` inside a pink note tilted `-2deg`. Text: "That page doesn't exist. Try a search or pick a term." Primary button "Go home", secondary "Random term".
- **AcronymDecoder (backlog):** a large `<textarea>` slab. Recognized terms in the output get a `--note-yellow` highlighter background with a `3px` bottom border and link to `/term/:slug`. Unrecognized text stays plain.
 
---
 
## 9. Writing and microcopy
 
Plain words, sentence case, active verbs, beginner-friendly. Name things by what the user understands. Errors say what happened and what to do; they do not apologize.
 
| Moment | Copy |
| :--- | :--- |
| Hero headline | "Tech words, explained like a human." |
| Hero search placeholder | "Search a term, like API or Docker" |
| Empty search | "No terms match "{query}". Check the spelling or browse by category." |
| Empty list | "This list is empty. Open any term and choose Save to list." |
| Empty recently viewed | Hide the section entirely |
| Trending fetch failed | Show the static fallback silently. Nothing to announce |
| Invalid JSON | "Invalid JSON: {parser message}" |
| 404 | "That page doesn't exist. Try a search or pick a term." |
| Save confirmation | "Saved to {list name}." |
| Flashcard done | "You've been through all {n} cards. Shuffle to go again." |
 
Terminology stays fixed everywhere: **term**, **list**, **save**, **mastered**. Do not alternate with entry/collection/bookmark/learned.
 
---
 
## 10. Implementation checklist for Phase 0 and onward
 
Phase 0 in `PROGRESS.md` currently says Google Fonts are `Newsreader` + `Inter`. Update that line to **`Archivo` + `Newsreader`**, and update the `Logo.tsx` task to the yellow bordered square + lowercase wordmark above.
 
1. Paste the section 2 token block into `src/styles/theme.css`, then add reset, typography scale, and the shared classes: `.btn` (+ variants), `.slab`, `.note` (+ colors), `.chip`, `.pill`, `.input`, `.kbd`, `.divider`, `.visually-hidden`.
2. Add `src/utils/stickyTone.ts` (section 5) and register it in `ARCHITECTURE.md`.
3. Verify at 375px and in both themes: no overflow, shadows not clipped, focus rings visible on every note color.
4. Reduced-motion and keyboard checks per section 7.
5. Run the standard verification from `CLAUDE.md` (`npm run lint`, `npx tsc --noEmit`, `npm run build`) before checking off a phase.
 