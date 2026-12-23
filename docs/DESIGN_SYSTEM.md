# noticr design system

> **Night redesign (2026-12-22, founder request). This is the current look on every page; where the sections below disagree, this note wins.**
>
> - **Ground:** one near-black page (#0A0A0A) from top to bottom. No bands, no boxed panels on marketing pages, no grain outside the illustration. The report UI keeps hairline cards; a list inside it (issues, questions, key facts) is one panel with a line between rows, not a stack of cards.
> - **Tokens:** the `@theme` palette in `globals.css` is still the light one; `html:not(:has([data-variant="blue"]))` swaps it for the night values, so `bg-white` is the page colour and `text-ink` is cream. Print puts the light values back.
> - **Accent:** coral (`accent` #FF7D5C), only on the main action, links and one italic word in a headline. Labels on coral are dark.
> - **Type:** Instrument Serif headings and Inter text. No uppercase kickers and no decorative numerals. Marketing headings are centred (`PageHero`, `SectionHeading align="center"`); document pages (methodology, bot, privacy, terms) are left-aligned with a contents list.
> - **Lines:** `border-line` opens a list and separates its rows; `border-line-strong` outlines buttons and fields. Never two lines in a row.
> - **Lists:** `PriceList`, `Accordion` and ruled rows sit in `max-w-3xl` (rows with a title column in `max-w-4xl`). Buttons are pills; ones that may wrap use half their height as the radius.
> - **Illustration:** the pin, disc, fire and clouds under the home headline (`home/HeroScene`) are part of the brand. Simplify around it; do not remove it.
> - **Home order:** hero with illustration, engines, what the audit checks, sample report, local businesses, pricing, FAQ, closing audit field.
>
> Everything below about collage, torn paper, white bands and the blue accent is history. `/preview/night` and `/preview/blue` are unlisted comparison pages.

"Classical renaissance meets modern SaaS." Editorial serif, white paper, one electric blue, and surreal collages of sky,
marble and painted fragments seen through torn paper. Theme: *being seen*.

## Tokens (`src/app/globals.css`, Tailwind v4 `@theme`)
All colors are CSS variables (light mode only in v1; dark is a palette swap later).

| Group | Tokens | Notes |
|---|---|---|
| Surfaces | `white` #fff, `paper` #F7F6F2, `paper-2` #EFEDE6, `paper-edge` #FBFAF6 | Paper sections get `.paper-grain` (a 128 px pre-rendered WebP noise tile, never an SVG filter). |
| Ink | `ink` #121212, `ink-2` #2B2B29, `muted` #5F5E58, `faint` #8B8A83 | `muted` is 6.3:1 on paper. `faint` is for placeholders/icons only, never body text. |
| Lines | `line` #E4E1D8, `line-strong` #CFCBC0 | Hairlines, 1px. |
| Accent | `accent` #1E7BF5, `accent-600` #1A6FE8, `accent-700` #155FCC, `accent-800` #114FAD, `accent-ink` #1360D6, `accent-soft` #E6F0FE | `accent` = brand blue for fills, rings, data, focus. White text sits on `accent-600` (4.7:1). Blue text uses `accent-ink` (5.7:1 white, 5.3:1 paper). Never use `accent` for small text. |
| Night | `night` #070B19, `night-2`, `night-3`, `night-ink` #F3F1EA, `night-muted` #B9BCCB, `night-line` | Dark "night sky" section only. |
| Status | `critical`/`high`/`medium`/`low`/`pass` + `-soft` | Report UI only. Each text color is AA on its soft fill. |
| Type | `font-serif` Instrument Serif 400 (+italic), `font-sans` Inter | `text-display-xl/lg/md/sm` are clamp() with tight tracking; `text-kicker` 12px / 0.14em uppercase. |
| Radii | `rounded-pill`, `rounded-card` 14px, `rounded-panel` 18px, `rounded-control` 10px | |
| Shadows | `shadow-paper`, `shadow-float`, `shadow-pill` | Warm, low, wide. No hard drop shadows. |
| Motion | `ease-paper` cubic-bezier(.22,1,.36,1) | Everything off under `prefers-reduced-motion`. |

Sky blues come from photography, never from UI fills.

## Layout
- `Container`: max 1240px, gutters 16 / 24 / 32 px (360 / 640 / 1024+). `size="wide"` 1440px for the nav.
- Sections alternate white and paper; paper sections open and close with a `SectionTear`.
- Every section that holds collage layers uses `overflow-clip`; `body` has `overflow-x: clip`. No horizontal scroll at 360–1920.
- Header is sticky and transparent (`--nav-h` = 4.25rem); the home hero fills the rest of the first screen under it.
- `html` has `scroll-padding-top: calc(var(--nav-h) + 1rem)`, so every anchor jump (skip link, `#id` links, find-in-page) lands below the nav. Do not add `scroll-mt-*` on top of it (they add up). Sticky side columns use `lg:top-28`.
- Route layouts: `src/app/layout.tsx` is the bare root (html, body, fonts, `rootMetadata`, Organization + WebSite JSON-LD). `src/app/(marketing)/layout.tsx` adds the chrome via `site/SiteChrome` (skip link, Nav, the single `<main id="main">`, Footer). `/admin` lives outside the group and gets no chrome; the root `not-found.tsx` wraps itself in `SiteChrome`. Pages must not render their own `<main>`.

## Components (`src/components`)
| Component | Type | Notes |
|---|---|---|
| `ui/Button` | server | `primary` / `secondary` / `ghost` / `link` / `night`; `sm` / `md` / `lg`; `href` renders `next/link`; optional trailing icon. `buttonClass()` for custom elements. |
| `ui/Badge` | server | neutral, accent, outline, night, severities, pass. |
| `ui/Container`, `ui/SectionHeading` | server | Kicker (hairline + uppercase) + serif title + body; `tone="night"`. |
| `ui/Tabs` | client | Segmented paper bar (`bg-paper-2`, hairline), white active pill in ink (T026: no blue fill). WAI-ARIA tabs, automatic activation, ←/→ wrap, Home/End, roving tabindex. All panels SSR'd (inactive `hidden`). `layout="split"` adds a per-tab aside (illustration) on the right from lg. `tone="accent"` (home only, T033): the v1.1 electric-blue bar, white active pill in `accent-ink`, white focus ring inside the bar. |
| `ui/Accordion` | server | Native `<details>`; optional `name` for exclusive groups. `visible={6}` shows six and folds the rest into one "More questions" disclosure (all answers stay in the HTML and JSON-LD). Bare 12 px plus, answers at 66ch. |
| `ui/Steps` | server | The one numbered-steps pattern: ink hairline, muted serif numeral, semibold title, body. `layout="row"` (pricing, audit) or `"list"` (home sample-report column, contact aside). Any count. |
| `ui/Field` + `ui/Input` | shared | `Field` renders label/error/help with ids; wire the input with `describedBy(id, {help, error})`. `invalid` sets `aria-invalid`. |
| `ui/ScoreRing` | client | SVG ring; SSR shows the final value; count-up only when it starts below the fold and motion is allowed, and it snaps to the final value when reached by a scroll jump (shares the `Reveal` watcher). `role="img"` with "X out of 100". `null` = unavailable. |
| `ui/IssueRow` | server | Severity pill + title + category + effort dots (+ impact). `locked` for gated teasers. Exports label maps for severity/effort/category. |
| `ui/EngineStrip` + `ui/EngineStripToggle` | server + client | Hairline band of official engine logos (24 px tall, explicit width/height) each next to its product name, plus the `enginesDisclaimer` line. CSS-only marquee: one track, list duplicated once (copy `aria-hidden`), `transform` keyframe `engine-marquee` (48 s), static gradient edge fades, paused on hover / focus-within and by the pause/play button (WCAG 2.2.2; the button is the only client code). Reduced motion: no animation, no copy, no button, names wrap into a centred static row. Static from lg too (T026) unless `marquee="always"` (home, T033). `labelStyle="kicker"` sets the label as an uppercase kicker (home). |
| `ui/Reveal` | client | `variant="fade"` (default) or `"settle"` (paper lift + slight tilt; `"tear"` is an alias, the clip-path wipe is retired). `delay` (ms) staggers siblings, `stagger` staggers its own children. T025: where `animation-timeline: view()` is supported, fades are pure CSS, scrubbed over the first 240 px after entry with fill `none` (no script, nothing stays hidden or composited); otherwise the script path below. Script path: only hides elements that are below the fold at mount (and only with IntersectionObserver + motion allowed), so no flash, no LCP delay, no hidden content without JS. One shared watcher (`watchReveal`): animated reveal starts 12% of a viewport before entry; anything found already in the top 65% of the viewport or above it (anchor jump, `scrollTo`, find-in-page, restored scroll) is shown at once with no transition; scroll, resize, `hashchange`, `pageshow` and a 900 ms failsafe sweep make sure nothing stays hidden. |
| `ui/PlaceholderText` | server | Renders `[PLACEHOLDER…]` markers from content as a small dashed tag. |
| `ui/Icon` | server | Hand-drawn 24px line icons; keys match `FeatureItem.icon`. |
| `site/Nav` + `site/MobileMenu` | server + client | Floating white pill (logo, links lg+, blue square menu button < lg) + Contact + "Free audit". Mobile sheet is a native modal `<dialog>` (focus trap, Esc, inert page, focus return) + backdrop click, link click, auto-close at lg, scroll lock. No sign-in in v1. |
| `scroll/SmoothScroll` (+ `gate`, `loop`, `smooth`, `lenis-controller`) | client | T025. Lazy Lenis island in the marketing layout; see "Scroll motion". `scroll/smooth` exports `scrollToElement(el, block)` (use it instead of `scrollIntoView`) and `lockSmoothScroll()` (call while any modal is open). |
| `pages/ReadingProgress` | server | 3 px accent hairline at the top of long documents (`DocBody`, `LegalBody`), CSS scroll-driven `scaleX`; hidden without scroll timelines and under reduced motion. |
| `site/Footer`, `site/Logo` | server | Eye mark on ink tile + lowercase serif wordmark "noticr". |
| `site/SiteChrome` | server | Skip link + Nav + `<main id="main">` + Footer. Used by the `(marketing)` layout and the root 404. |
| `collage/torn.ts` | util | Seeded torn outlines as CSS `polygon()`: `tornRectPair`, `tornEllipsePair` (rim + cut-out share one tear), `tornBand`, `tornRect`. |
| `collage/TornFrame` | server | Torn cut-out on a paper rim with grain and paper/float drop-shadow. `shape="rect" | "ellipse"`, `rotate`, `edges`. |
| `collage/Parallax` | client | Moves an inner layer by `speed` × scroll offset. One shared controller for every instance (one IntersectionObserver; a read/write subscription to the shared scroll frame in `scroll/loop`, held only while a layer is on screen). No `will-change`; the at-rest offset is a 2D translate (no layer), 3D only once the user scrolls. Off under reduced motion. |
| `collage/HeroCollage`, `collage/FeatureCollage` (+ `FloatingCard`), `collage/SectionTear` | server | Compositions. Mock UI cards are labelled "Illustrative" and `aria-hidden`. |
| `audit/AiReading` | shared (inside the client audit flow) | T017. `AiPartialCard` (readback, business type, clarity `ScoreRing`, fact-count chips, 2 sample questions, locked list linking to the email gate; never draft text), `AiFullSection` (facts `<dl>`, questions with http(s)-only source links, drafts in `<pre><code>` as plain React text + `CopyButton`), `HonestyLabel` (required on every AI surface, shows the model id), `AiUnavailableNote` (one quiet line, no card, no reserved space when `ai` is null). Fact/answer chips use `Badge` with dot + text: clear/answered = pass, vague/partly = medium, missing/not answered = high. |
| `audit/CopyButton`, `audit/ExportBar` | client | Clipboard API with a hidden-textarea fallback; own polite live region; Copy/Copied share one grid cell (no width jump). `ExportBar` copies `toTicketsMarkdown` / `toAgentPrompt` and downloads tickets via a Blob URL; buttons wrap below `sm`. |
| `audit/CheckGrid` | shared | Groups by category plus a trailing "Other" group for unknown categories; empty engine labels fall back to `auditUi.checkLabelFallback`, then to the humanized id; `unavailable` (or an unknown status) reads "Not run". |

## Imagery rules
Public domain / CC0 only, logged in `docs/ASSETS.md`, optimized by `scripts/optimize-images.mjs` (< 300 KB each,
exported at >= 2x their largest rendered CSS width; next/image re-encodes to AVIF/WebP).
Every raster goes through `next/image` with `sizes` that describe the real rendered width, including object-cover boxes that are
height-bound (the hero sky renders ~1060-1240 CSS px wide on phones). The hero sky is the only `preload` image; decorative layers use `alt=""`.

## Brand assets
Generated by the same script from the `LogoMark` geometry (`site/Logo.tsx`): `public/logo.png` (512, full-bleed ink, used by
Organization JSON-LD), `src/app/icon.svg` (rounded tile), `src/app/apple-icon.png` (180, full-bleed) and `src/app/favicon.ico` (32 + 16).

## Accessibility checklist
Skip link → `#main`; landmarks (header/nav/main/footer, labelled sections); visible focus ring (2px accent, 3px offset);
targets ≥ 36px; AA contrast for all text including text near imagery (no text sits on photos except white pills);
reduced motion disables parallax, reveals, count-ups, twinkle, smooth scroll (Lenis is never loaded), nav settle, hero depth and the reading-progress bar.

## Don'ts
No customer logos, testimonials, user counts or "most popular" badges. Engine logos only in `ui/EngineStrip` (T015, founder decision), always with the product name and the not-affiliated disclaimer; never framed as partners or "trusted by". No Sign in. No sky-blue UI fills.
No default shadcn look: no gray-50 cards with 1px gray-200 borders and Inter-only headings.

## Performance rules (T011)

Measured on mobile Lighthouse: most main-thread "Other" time was the renderer waiting on GPU raster, not JS. Keep it that way:

- No `will-change` on large layers; no `backdrop-filter` on sticky/fixed chrome.
- No SVG `feTurbulence` (or other SVG filters) as CSS backgrounds; use small raster tiles.
- Animate only `opacity`/`transform` on whole layers (the night-sky twinkle animates three star layers, not 40 SVG circles).
- Batch decorative SVG into a few `<path>`s instead of hundreds of nodes; every DOM node is also hydrated.
- Shared illustrations across tabs: one collage, swap only the card (`Tabs` `asideFrame` + `TabsAsideSlot`).
- Read all layout first, then write (see `whenBelowFold` in `ui/Reveal`), never per-element read/write during hydration.
- Hero sky is art-directed: phones in portrait get `sky-hero-portrait.webp`; LCP images use `fetchPriority="high"`.
- Marquees (T015 engine strip): animate one track's `transform` with a CSS keyframe, no `will-change`, no `mask-image` on the moving layer (edge fades are static gradient pseudo-elements), stop entirely under reduced motion.
- No `backdrop-filter` anywhere, including `::backdrop` (the menu scrim is a flat 50% night tint).

## Scroll motion (T025)

Fewer, better effects; all transform/opacity, all off under reduced motion. Measured in `docs/SCROLL_PERF.md`.

- **Smooth scroll (Lenis 1.3.27, ADR-020):** wheel/trackpad only, `lerp` 0.13 (settles in about 0.45 s: weighted, not floaty). No snapping, no scroll-jacking, no horizontal handling, touch never synced. Loaded lazily after `load` + idle, only when `scroll/gate` allows it (not reduced motion, not coarse pointer, not `hover: none`, not Save-Data). Keys are always native; a navigation key cancels a running glide. A frame-budget guard turns it off for the page life on machines that miss frames while gliding.
- **One loop:** `scroll/loop` owns the only rAF for scroll work. Per frame: Lenis advances, then every subscriber `read`s, then every subscriber `write`s. It idles when nothing moves and stops while the tab is hidden. New scroll-linked JS must subscribe with `onScrollFrame({ read, write })`; never add another scroll listener or rAF.
- **Anchors:** same-page `#id` links do a real fragment navigation (history, `:target`, `hashchange`, focus starting point) and then glide; offsets come from `scroll-padding-top` / `scroll-margin-top` as before. Focusable targets (`<main tabindex=-1>`, tab panels) receive focus. `html.lenis` sets `scroll-behavior: auto`, so route changes and back/forward restoration are instant.
- **Nested scrollers:** wheel inside `pre`, `textarea`, `select`, `dialog`, iframes and any `overflow-*-auto|scroll` element stays native; add `data-lenis-prevent` to any other fixed or scrollable panel (the fix tray has it). Modals call `lockSmoothScroll()`.
- **CSS scroll-driven effects** (inside `@supports (animation-timeline: view())` + `prefers-reduced-motion: no-preference`; simply absent elsewhere):
  - Reveal fades (`reveal-rise`, 28 px rise, fill `none`).
  - Nav settle: over the first 30vh the nav rises 6 px, the main pill paper (`.nav-pill-bg`, a separate layer so text is never scaled) tightens to 96.5% x 90%, and a deeper shadow fades in.
  - Hero depth: the torn hole with the eye scales to 1.06 and lifts 3% across the hero exit (`view-timeline: --hero` on the collage).
  - Reading progress on `DocBody` / `LegalBody` pages.
- Tailwind v4 `scale-*`, `translate-*`, `rotate-*` utilities set the individual `scale`/`translate`/`rotate` properties; scroll keyframes animate `transform`, so they compose. Never put a `scale-*` utility on an element whose keyframe starts from it (set the start value in CSS).

## Editorial rules (T026, from the R4 design review)

- **One primary action per view.** Solid `accent-600` fill is for the single primary action in view, plus data marks (score bars, the reading-progress line, the highlighted tier's 2 px rule). Segmented controls, tabs, currency choices, check marks, numerals, the menu button and icon buttons are ink, paper or hairline. The primary button is flat (one 1 px contact shadow, no glow); arrows only on the primary action and on text links.
- **Type scale (seven sizes).** Serif: `display-xl`, `display-lg`, `display-md`, `display-sm`, `title-lg` (1.75rem), `title` (1.375rem). Body: `text-[0.9375rem]` (UI, cards) and `text-[1.0625rem]` (reading). Nothing read is under 12 px (`text-xs`). No arbitrary serif sizes; the one exception is the report front-page score (`clamp(6rem,15vw,11rem)`), which is a signature moment. Every serif heading has `text-balance`.
- **Measure.** Body and intros carry a `ch` width: `max-w-[60ch]` for intros, `max-w-[52ch]` centred, `max-w-[66ch]`-`[68ch]` for answers and report text.
- **Openers vary.** No more than two neighbouring sections open with kicker + heading + paragraph.
- **No icon tiles, no box in a box.** No icon in a rounded square. A white card does not contain another filled rounded box: use a left rule (`border-l-2`), a hairline or a divider.
- **Long content collapses.** More than six items of a kind show the important ones and fold the rest into a native `<details>` (FAQ, features, rate-card features, check passes, lower-severity issues).
- **Money.** Every price goes through `pages/PriceText` (rupee glyph); "From" and suffixes are split from the figure; figures are tabular in fixed-width boxes. Strings without a leading price ("Included in the Full audit · $39") render as a quiet line, never in the figure style.
- **Steps.** Use `ui/Steps`; render a given "what happens next" block once per page.
- **Collage usage.** The full collage is the home hero only. Inner pages get one fragment with a reason, as a different crop of the six existing images (`PageHero` motif): services = marble youth, contact = hands, pricing = the gap between the fingers (`hands-gap`), sample report = a single eye (`eye-single`). /about, /methodology, /bot and legal pages have `motif="none"`: a typographic header closed by a hairline. No moon outside home and the night sky. The closing eye card (`ClosingCta variant="eye"`) appears only on /about; home has `FinalCta`; every other inner page ends with the plain ruled band. Torn edges only where materials change (home hero, night sky, footer, the pricing rate card); paper sections on white get a straight `border-line-strong` edge.
- **Motion.** At most one reveal per section, on an object, never on headings or paragraphs; reveals travel 10-12 px. "settle" replaces the clip-path "tear" wipe.
- **Dateline.** "Last updated" sits in the kicker row of `PageHero` (kicker left, date right on the container edge), not as a line under the actions.
- **Hero fragments clear the nav.** A `PageHero` strip is `--nav-h` plus a band; the fragment lives in that band only (top `--nav-h + 0.25rem`), its width capped by the band height through container-query units (`min(width, 100cqh x ratio x 0.88)`), and its parallax uses `fromTop` (0 at the top of the page) so it rests exactly where it is placed.
- **Fixed chrome never covers a control (WCAG 2.2 SC 2.4.11).** The fix tray is one row from sm; below sm the count and total keep a full line with "Clear list" beside them and the request button takes its own full-width row (the Fix sprint explainer drops). FixTray measures itself (ResizeObserver) into `--fix-tray-h` on `<html>`; while the tray exists, `html` gets `scroll-padding-bottom: --fix-tray-h + 0.75rem` (focus and anchor scrolling stop above it), `body` gets `padding-bottom: --fix-tray-h` (the footer can scroll clear) and the sticky email gate shrinks above it. No spacer elements. Anchors under the sticky chip row (below lg) carry `scroll-mt-14`.

## Signature moments (T026)

1. **The eye notices you (home).** Two paper lids (`.eye-lid`) inside the hero eye's torn clip close and open once (380 ms) when the URL field takes focus: `.hero-eye-scope:has(input[name="url"]:focus-visible)`, transform only, never on load, never looped, nothing under reduced motion. Files: `collage/HeroCollage.tsx`, `home/Hero.tsx`, globals.css.
2. **The report front page (/audit report and /sample-report).** `audit/ScoreSummary`: one large serif score with `/100`, a 2 px data bar, a one-line verdict from `audit/verdict.ts` (`reportVerdict`: band from the overall score + one clause from the issue counts; strings in `auditFrontPageCopy`), ruled sub-scores (SEO, GEO, Performance or "not measured", AI readability when present) with the same accessible names as the old rings ("SEO: 72 out of 100"), and "Fix first": the top three issues (`topFixes`) linking to their cards (`issueAnchor`).
3. **The rate card (/pricing).** One ruled paper sheet under a torn edge; a header strip with "Rates", the fixed-price line and the currency as text (`CurrencySwitch`, same tabs, keys and `#india-pricing` behaviour); each tier a column (`pages/PricingCard`); from md every column is a five-row CSS subgrid of the sheet (name, price, description, features, action) so figures, the rule above the features and the actions line up across side-by-side columns, with no reserved blank space when stacked; the highlighted tier marked by a white ground, a 2 px accent rule and a text label; per-tier actions are text links and the sheet has one primary button under it. No animation.

## Home layout (T033, founder decision)

The home (`/`) is back on the v1.1 layout (git afe001d): tall hero collage, eyebrow pill, H1, offer subtitle, URL field, two quiet links; proof line between hairlines; engine marquee; problem cards with icon tiles between torn paper edges; blue tabbed features with collage + floating card; how it works; sample report; 8 service cards (1 / 2 from md / 4 from xl); pricing teaser; night sky; FAQ; final CTA. Inner pages keep the T026 editorial treatment. Home-only looks are props on shared components (`Tabs tone`, `Accordion marker`, `EngineStrip labelStyle/marquee`, `SectionHeading measure="wide"`), so inner pages are unaffected. The T026 editorial rules above apply to inner pages; the home follows v1.1.
