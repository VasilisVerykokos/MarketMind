---
name: MarketMind
description: A plain-language read of a stock, with the evidence for each indicator one tap away.
colors:
  ground: "#f2f3f5"
  surface: "#ffffff"
  surface-2: "#ecedf0"
  line: "#e1e3e8"
  ink: "#16181d"
  ink-2: "#4a4f5a"
  ink-3: "#646a76"
  accent: "#0666eb"
  accent-ink: "#0458ce"
  on-accent: "#ffffff"
  up: "#047246"
  down: "#c0202e"
  neutral: "#646a76"
  trend: "#3b5bdb"
  momentum: "#8e44d9"
  volatility: "#c76e14"
  volume: "#0d9494"
  compare: "#d63384"
  ground-dark: "#0b0c0e"
  surface-dark: "#17191c"
  surface-2-dark: "#222429"
  line-dark: "#2e3138"
  ink-dark: "#f2f3f5"
  ink-2-dark: "#bec3cd"
  ink-3-dark: "#969daa"
  accent-dark: "#2f6feb"
  accent-ink-dark: "#6ea2ff"
  up-dark: "#34c77b"
  down-dark: "#ff6b6b"
  neutral-dark: "#969daa"
  trend-dark: "#6e8bff"
  momentum-dark: "#b57bff"
  volatility-dark: "#f0a04b"
  volume-dark: "#33c2c2"
  compare-dark: "#f06aae"
typography:
  display:
    fontFamily: "Manrope, system-ui, sans-serif"
    fontSize: "40px"
    fontWeight: 800
    lineHeight: 1
    letterSpacing: "-0.025em"
    fontFeature: "'tnum' 1, 'lnum' 1"
  headline:
    fontFamily: "Manrope, system-ui, sans-serif"
    fontSize: "28px"
    fontWeight: 800
    lineHeight: 1.25
    letterSpacing: "-0.025em"
  title:
    fontFamily: "Manrope, system-ui, sans-serif"
    fontSize: "18px"
    fontWeight: 700
    lineHeight: 1.55
  body:
    fontFamily: "Manrope, system-ui, sans-serif"
    fontSize: "15px"
    fontWeight: 400
    lineHeight: 1.375
    fontFeature: "'tnum' 1, 'lnum' 1"
  label:
    fontFamily: "Manrope, system-ui, sans-serif"
    fontSize: "13px"
    fontWeight: 600
    lineHeight: 1.4
  caption:
    fontFamily: "Manrope, system-ui, sans-serif"
    fontSize: "12px"
    fontWeight: 600
    lineHeight: 1.33
  glyph:
    fontFamily: "Manrope, system-ui, sans-serif"
    fontSize: "11px"
    fontWeight: 700
    lineHeight: 1
rounded:
  cell: "6px"
  scrollbar: "8px"
  tile: "12px"
  inner: "16px"
  card: "20px"
  feature: "24px"
  sheet: "28px"
  pill: "9999px"
spacing:
  track: "4px"
  stack: "12px"
  gutter: "16px"
  gutter-lg: "24px"
  grid-gap: "16px"
  grid-gap-lg: "20px"
  card-pad: "20px"
  card-pad-lg: "24px"
components:
  segmented-track:
    backgroundColor: "{colors.surface-2}"
    rounded: "{rounded.pill}"
    padding: "4px"
  segmented-option:
    textColor: "{colors.ink-2}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "6px 12px"
  segmented-option-active:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
  button-primary:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.on-accent}"
    rounded: "{rounded.pill}"
    height: "48px"
    padding: "0 24px"
  button-ink:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.ground}"
    rounded: "{rounded.pill}"
    height: "40px"
    padding: "0 16px"
  button-secondary:
    backgroundColor: "{colors.surface-2}"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    height: "48px"
  button-icon:
    textColor: "{colors.ink-2}"
    rounded: "{rounded.pill}"
    size: "40px"
  chip-on:
    backgroundColor: "{colors.ink-2}"
    textColor: "{colors.ground}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    height: "32px"
    padding: "0 12px"
  chip-off:
    backgroundColor: "{colors.surface-2}"
    textColor: "{colors.ink-2}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    height: "32px"
    padding: "0 12px"
  stance-badge-neutral:
    backgroundColor: "{colors.surface-2}"
    textColor: "{colors.ink-2}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "4px 10px"
  card:
    backgroundColor: "{colors.surface}"
    rounded: "{rounded.card}"
    padding: "20px"
  indicator-card:
    backgroundColor: "{colors.surface}"
    rounded: "{rounded.inner}"
    padding: "16px"
  input:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.inner}"
    height: "48px"
    padding: "0 16px"
  dialog:
    backgroundColor: "{colors.surface}"
    rounded: "{rounded.sheet}"
    padding: "24px"
---

# Design System: MarketMind

## Overview

**Creative North Star: "The Plain-Spoken Statement"**

MarketMind looks like the category-standard consumer investing app, finished to Revolut's level of care: a light grey ground with white cards (near-black ground with lifted charcoal cards in dark mode), one ink, one blue accent, and green and red held back for one job only, saying which way something moved. Every screen leads with a sentence, not a widget. The read ("Indicators lean up") is the heading of its card, set at headline weight; the evidence sits beneath it in quieter ink, one tap away.

Density is calm on Overview and Signals and denser on Advanced, but the materials never change between tabs: the same cards, the same pill controls, the same chart grammar. Numbers are set in Manrope with tabular, lining figures so columns align without a monospace costume. Charts are honest instruments: the price line is ink, indicators wear their family hue, oscillators get their own pane at their real scale, and axes land on round numbers.

The world refuses the neon trading terminal, glass panels, glow and gamified celebration. Translucency appears once, on the sticky header.

**Key Characteristics:**
- Light grey ground, white cards; near-black ground, charcoal cards in dark mode; both follow the device setting.
- One ink, one blue accent; text-safe accent-ink for anything that is read.
- Green and red mean up and down, always paired with ▲ / ▼ (◆ for neutral).
- Four indicator family hues (trend, momentum, volatility, volume) plus a comparison hue, used for chart series and small markers, never for text blocks or fills of large areas.
- Manrope throughout, 400 to 800, tabular figures by default.
- Generous radii, pill segmented controls, soft two-layer shadows in light, hairline rings in dark.

## Colors

A restrained neutral palette with one blue accent, a directional green/red pair, and a five-hue chart key; every token is an "R G B" channel triple in `src/index.css`, swapped as a whole set for dark mode.

### Primary
- **Statement Blue** (`accent`): the single action colour. Fills the primary button, the selected indicator card's 8% tint and its "Shown on chart" chip (10%), the Signals "today" ring, the filled star of a watched stock, text selection (22% alpha) and the drop-zone hover. In dark mode it shifts to `accent-dark`.
- **Readable Blue** (`accent-ink`): the text-safe variant of the accent. Links, "How this works", "Shown on chart", the keyboard focus ring, and accent-tinted icon chips (`accent` at 10% behind `accent-ink` glyphs). Dark mode lifts it to `accent-ink-dark` so it stays legible on charcoal.
- **On-Accent White** (`on-accent`): label colour on filled accent buttons in both themes.

### Secondary
- **Rise Green** (`up`) and **Fall Red** (`down`): direction only. Price change, stance badges (text on a 10% tint, dropped to neutral when the lean hasn't beaten normal odds), tally cells (glyph on a 10% tint, 20% in dark mode; neutral when the headline says the read tells you little), strip glyphs (coloured glyph only, on a grey `surface-2` disc), chart markers, candles, and error text/alerts (`down`). Dark variants are brighter (`up-dark`, `down-dark`).
- **Neutral Grey** (`neutral`): the ◆ no-signal state; equal to `ink-3` in each theme.

### Tertiary
- **Trend Indigo** (`trend`), **Momentum Violet** (`momentum`), **Volatility Amber** (`volatility`), **Volume Teal** (`volume`): one hue per indicator family. On Overview and Signals they mark a family (10px dot beside the indicator name, the selected indicator's line, the legend swatch). On Advanced they identify chart series through `seriesStyle.ts`.
- **Compare Pink** (`compare`): the comparison symbol's line, its dialog icon and its active toolbar chip; also two Advanced series (Envelopes, PPO).

### Neutral
- **Cool Ground** (`ground`): the page background, also the text colour on ink-filled buttons and chips.
- **Card White** (`surface`): every card, dialog, popover and tooltip; the raised thumb of a segmented control.
- **Soft Track** (`surface-2`): segmented-control tracks, neutral badges, inner stat blocks (at 60%), secondary buttons, hover fills.
- **Hairline** (`line`): header border, table rules, chart grid lines, input borders, the dashed drop-zone border.
- **Ink** (`ink`): headings, figures, the price line and its 12%-to-0 area fill.
- **Ink Secondary** (`ink-2`): body copy, inactive control labels.
- **Ink Tertiary** (`ink-3`): metadata, captions, axis ticks, chart reference lines and secondary series (MACD signal, %D).

### Named Rules
**The Shape-First Direction Rule.** Direction is carried by ▲ / ▼ / ◆ first and colour second. `up` and `down` appear only where something moved or leans, and never without the glyph.

**The Readable Accent Rule.** `accent` fills; `accent-ink` is read. Any accent-coloured text, link or focus outline uses `accent-ink`.

**The Ink Price Rule.** The price is always drawn in `ink` with a soft ink fill. Indicators take their hue; the price never takes the accent, green or red.

**The Measured Contrast Rule.** Every text token (`ink`, `ink-2`, `ink-3`, `accent-ink`, `up`, `down`) holds at least 4.5:1 on `surface`, `ground` and `surface-2` in both themes. A new text colour must pass the same test before it ships.

## Typography

**Display Font:** Manrope (with system-ui, sans-serif)
**Body Font:** Manrope (with system-ui, sans-serif)
**Label/Mono Font:** Manrope with tabular figures (set on `body`); there is no monospace face.

**Character:** One friendly geometric grotesque with Greek coverage, carrying everything from the 40px price to 12px axis ticks. Weight does the hierarchy work: 800 for statements, 700 for titles and figures, 600 for controls, 400 for prose.

### Hierarchy
- **Display** (800, 40px, line-height 1, tight tracking): the stock price on Overview. On the empty screen the hero heading uses the same weight at 36px / 48px with 1.05 line-height and a 16ch measure.
- **Headline** (800, 24px phone / 28px desktop, 1.25, tight tracking): the read sentence, the same size on Overview and Signals.
- **Title** (700, 18px): section headings ("Last 10 trading days", records, "How this works") and dialog titles; the stock name is 20px / 700.
- **Body** (400, 15px, snug to relaxed): the read counts, indicator "why" lines, explanations; long copy capped at 42rem to 48rem (`max-w-2xl` / `max-w-3xl`); 60ch for the read card's sentences, the track-record intro and the answers under "How this works" (Manrope's wide figures make 70ch run past 90 characters); 52ch on the empty screen. 14px for secondary prose.
- **Label** (600, 13px): pills, chips, stance badges, legends, record lines, captions under the price.
- **Caption** (600, 12px): stat labels, tooltip dates, strip dates, Advanced pane titles; 12px regular for axis ticks.
- **Glyph** (700, 11px): the ▲ / ▼ / ◆ inside stance badges, tally cells and the strip key, and the `/` key hint in search. A sign, not text, so it sits below the caption step.

### Named Rules
**The Tabular Default Rule.** `font-feature-settings: 'tnum' 1, 'lnum' 1` is set on `body`; figures align everywhere without opting in.

**The Sentence Is the Heading Rule.** A card's statement is its heading. No eyebrow, kicker or uppercase label sits above it.

**The Wrap Rule.** Headings (`h1`–`h3`) use `text-wrap: balance`; paragraphs, `dd` and list items use `text-wrap: pretty`.

## Layout

A single centred column capped at 1320px with 16px gutters (24px from 640px). Cards stack with 16px gaps (20px from 1024px).

Overview is a two-column grid from 1280px (at 1024 the right column was too cramped); from 1024 to 1279 the price and read cards sit side by side above a full-width chart and two-up cards, so the chart isn't ~700px down (the price card's Open/High/Low/Volume block moves under the price there, four across, so the change lines don't wrap; the two cards share the row's height so they end on one line), roughly 60/40 (`1.55fr` / `1fr`), using named areas (`price read` / `chart read` / `chart cards`): the chart starts right under the price card, beside the end of the read card, so neither left card stretches to fill space. The chart card is sticky (top 96px) while the indicator cards scroll beside it. Below 1280px the areas stack in the order price, read, chart, cards; indicator cards run two-up from 640px and one-up in the desktop column.

Signals opens with the read card and the ten-day strip side by side from 1024px (about 5 : 7), stacked below that; the other cards are full width. The read card's tally is capped at 420px so its cells stay tally-sized. The strip is five tiles per row up to 767px, ten from 768px, five again in the narrower 1024 column and ten from 1280px (ten-across tiles narrower than ~60px made the day counts collide). The records table has three columns (indicator, now, record; normal odds sits in the record line and the bar's tick), and collapses each row into a two-line grid on phones. "How this works" opens its first answer and the advice answer; the others stay closed.

Advanced runs toolbar → chart + feed → statistics → help at every width. The toolbar holds range, chart type, the Signals toggle beside its "Signals on chart" box (the box wraps under the toggle on phones rather than running off the screen; its label never breaks), PMO method, Compare and Export (right-aligned from 640px, left on phones so the wrapped rows share one edge); under it the 14 chips sit in labelled groups (Moving averages, Bands, Oscillators, Volume; 12px `ink-3` labels). On phones the chips move into a bottom sheet behind a 40px secondary button ("Indicators · 2 on" with a sliders icon), so the chart is not pushed ~650px down; group labels sit on their own line above their chips there, and "Reset" takes its own line. The main chart card sits beside a 340px signal feed from 1024px; the feed's column takes the chart card's height (`contain: size` keeps the long list from growing the row) and the feed sticks at 96px from the top, capped at the viewport height, while the panes scroll by. Below 1024px the feed follows the chart at its natural height and shows the latest 5 signals with a full-width secondary "Show all N signals" button. Each oscillator that is switched on gets its own pane inside the chart card, under the price (see Charts). Chart heights are fixed, never percentages of flexible parents.

Card padding is 20px, 24px from 640px; compact cards (indicator cards, stat tiles) use 14 to 16px. The header is a single row; on phones the search drops to its own full-width row and the wordmark hides below 420px.

## Elevation & Depth

Hybrid: tonal layering does most of the work (ground, then surface cards, then `surface-2` inner blocks), and two shadow tokens add lift. In light mode cards cast a soft, low, two-layer shadow; in dark mode shadows vanish into the ground, so cards get a 1px white ring at 4% instead, and popovers combine a deep shadow with a 6% ring. Overlays dim the page with black at 40%.

### Shadow Vocabulary
- **Card** (`--shadow-card`, light: `0 1px 2px rgb(16 24 40 / 0.05), 0 4px 12px rgb(16 24 40 / 0.04)`; dark: `0 0 0 1px rgb(255 255 255 / 0.04)`): every resting card, indicator card, stat tile and the active thumb of a segmented control.
- **Pop** (`--shadow-pop`, light: `0 12px 32px rgb(16 24 40 / 0.14), 0 2px 6px rgb(16 24 40 / 0.06)`; dark: `0 16px 40px rgb(0 0 0 / 0.55), 0 0 0 1px rgb(255 255 255 / 0.06)`): dialogs, bottom sheets, the watchlist drawer, menus, search results, chart tooltips and floating chart chips.

### Named Rules
**The Two-Shadow Rule.** Only `shadow-card` and `shadow-pop` exist. Resting things use card; things that float over other content use pop. No hard offset shadows, no coloured glows.

**The Ring in the Dark Rule.** Dark mode expresses lift with a faint white hairline ring, not a black shadow on a black ground.

## Shapes

Soft, generous rounding on a clear ladder: 6px for tally cells and the `/` key hint (and 8px for the browser scrollbar thumb, the one surface off the ladder), 12px for menu rows, tooltips and preview rows, 16px for nested blocks, indicator cards, stat tiles and inputs, 20px for top-level cards, 24px for the drop zone and the empty-state preview, 28px for dialogs and sheets. Every control that switches or acts (tabs, pills, chips, buttons, badges, icon buttons, the strip tiles' glyph discs) is a full pill or circle.

Borders are rare: the header's bottom hairline, table rules, the hairline above each Advanced oscillator pane, input strokes and the 2px dashed drop zone. Selection is shown with a tint or a thumb, never a border; a 2px outline means keyboard focus and nothing else.

## Components

### Buttons
Solid, rounded, unfussy.
- **Shape:** full pill (9999px).
- **Primary:** `accent` fill, `on-accent` 600 label, 48px tall, 24px horizontal padding; hover drops to 90% opacity; disabled 50% opacity.
- **Ink:** `ink` fill with `ground` text, 40px tall; hover at 85% ink. No longer used for a header action (Import is an icon button like its neighbours); the ink fill now marks the watchlist's undo bar.
- **Secondary:** `surface-2` fill with `ink` text (dialog Cancel, Compare); hover fills `line`.
- **Icon:** 40px circle, `ink-2` or `ink-3` glyph, `surface-2` hover fill; lucide line icons at 16 to 20px.
- **Text link:** `accent-ink`, 14px / 600, underline on hover.
- **Focus:** one global ring, 2px `accent-ink` outline offset 2px, on every focusable element.

### Segmented Controls (signature)
One pattern for every exclusive choice: the tab bar, range pills (1M 3M 6M 1Y All), the EN / ΕΛ switch, line/candle chart type and PMO method. The range pills are a `radiogroup`: one Tab stop, arrow keys (and Home/End) move and select, skipping ranges too long for the data.
- **Track:** `surface-2`, pill, 4px inner padding (2px for the language switch).
- **Option:** 13–14px / 600 `ink-2` label, hover to `ink`; the active option becomes a `surface` thumb with `ink` text and the card shadow.
- **Disabled:** `ink-3` at 50% with a not-allowed cursor and an explanatory title.
- **Tabs:** full width on phones, inline from 640px; arrow, Home and End keys move between tabs.

### Chips
- **Style:** 32px pill, 13px / 600 label with a 16×6 line swatch drawn in the series' colour and dash.
- **State:** on is `ink-2` fill with `ground` text (an `ink` fill turned near-white in dark mode and out-shouted the chart); off is `surface-2` with `ink-2` text. The Signals toggle and the marker box's "All" use the same on fill. When the chips differ from the defaults, a "Reset" text link follows the last group.

### Stance Badge
A pill with a glyph and a word: `up` or `down` text on a 10% tint of itself, or `ink-2` on `surface-2` for neutral; 13px / 600 label, 11px glyph. **Muted:** when the card leans but its verdict is "about the same" or "worse" (`isNoise`), the badge keeps its ▲/▼ and word but takes the neutral styling, so a green or red pill never outranks the verdict under it. The tally and count line still count it. A compact variant keeps the glyph and moves the word to screen readers.

### Cards / Containers
- **Corner Style:** 20px for top-level cards, 16px for indicator cards and stat tiles.
- **Background:** `surface`; nested information blocks use `surface-2` at 60%.
- **Shadow Strategy:** card shadow at rest (see Elevation & Depth).
- **Border:** none.
- **Internal Padding:** 20px, 24px from 640px.

### Indicator Card
A card-shaped container whose toggle button (`aria-pressed`) drives the chart; the button's `::after` covers the whole card, so a click anywhere switches the chart and the 2px focus outline is drawn around the card. Top row: family dot, indicator name (700, `ink`), stance badge at the right; under the name, the full indicator name (13px `ink-3`; the family is spoken to screen readers, the dot shows it on screen). Then a 15px `ink-2` why-line. Then the record. Inside the chance band ("about the same") it is one 13px line and no bar: the verdict (600 `ink-2`, with ", so treat it as noise here" when the card leans and the noise note above isn't shown), then "Right 48% · normal odds 50%" in `ink-3`; five near-identical bars said nothing the words didn't. Outside the band it is three lines: the verdict ("A bit better than usual", or "Worse than usual" with ": wrong more often than chance here. That isn't a signal to do the opposite." when the card leans), the record bar, then "Right 38% · 74 signals · normal odds 50%". Both end in a 24px ⓘ button ("What are normal odds for RSI 14?") that sits above the overlay and discloses the normal-odds definition under it, which also says only records outside chance get a bar and names its tick, band and dot. The card's screen-reader description is the why-line and the verdict only; the numbers follow in reading order. Selected: an 8% `accent` tint over `surface` and a "Shown on chart" chip (`accent-ink` text and a line-chart icon on 10% `accent`) at the right of the numbers line; no ring, so it never looks like focus. Unselected: "Show on chart" appears there in `ink-2` only on hover or keyboard focus. Hover: `surface-2` at 60%. Above the cards, "The six indicators" is a title-size heading (18px / 700 `ink`, outranking the card names) with one 14px `ink-3` line giving the period the records cover, then, when at least one card has a bar, the record bar's key (13px `ink-2`, each word beside the bar's own mark: tick "normal odds", band "what chance alone gives", dot "this indicator's record"; also above the Signals records table), then, when 2 or more leaning cards are noise (`noiseLeans` in `read.ts`), one 14px `ink-2` note saying so once, with the split by direction ("4 indicators lean (2 up, 2 down), but none has beaten normal odds on this stock, so those leans tell you little."). The empty screen's example renders one real card (inert).

### Read Card and Tally
The heading (h2, headline scale, `ink`, max 24ch) says how much today's read is worth on this stock ("Today's indicators don't tell you much about this stock"; "The latest indicators…" when the data is stale, and why-lines then say "on the last day of data" instead of "today"); it is the target of the page's first tab stop, a "Skip to the read" link (`surface` pill, pop shadow, shown on focus); it never takes green or red. Under it the count line (18px / 700 `ink-2`), led by its direction glyph in `up`, `down` or `ink-3` (`ink-3` whenever the headline says the read tells you little), baseline-aligned; a quiet read has no count line. Then one plain sentence (15px `ink-2`) saying why, left out on a split read and when there are too few signals. The pooled record in the cards' verdict words, and the 13px `ink-3` footnote on why it can differ from single cards, sit on Signals under the track-record intro. Then the six-cell tally: 28px cells with 6px corners and 4px gaps, ups on the left as `up` glyphs on a 10% tint, neutrals in `surface-2`, downs on the right as `down` glyphs on a 10% tint. **Muted:** when the headline says the read tells you little (`strengthFor` is `little`), the up and down cells keep their ▲/▼ but go `ink-2` on `surface-2`, like the muted badges, so the loudest shape never argues with the headline. The tally's counts are spoken to screen readers only, since the count line already says them on screen. Then one 14px `ink-2` line saying when the read last turned and where it stands now ("The read turned up on Oct 29, 2026; it has been split since Nov 6, 2026.", "…and was split on the last day of data." when the split began on the last row, or "…and still points up."; `lastDirectionChange` in `read.ts`, looking back 250 trading days), a fact to check against next time rather than a tip. Then the caution line (15px `ink-2`; Overview only, since Signals' "How this works" opens the advice answer) and the text links (14px / 600 `accent-ink`, at least 24px tall); "See how the read has changed" scrolls to and focuses the strip's heading. The empty screen's example mirrors the card: the neutral evidence headline (20px / 800), the count line, the same tally (muted, since its headline says the read tells you little), then one indicator card. Dates in the last-change line use non-breaking spaces so they never split across lines.

### Record Bar
A track record drawn against the stock's normal odds, not as a 0–100 progress bar. A 6px `surface-2` track; normal odds is a 2px `ink` tick in the middle; the 95% chance band for this many signals (±1.96·√(p(1−p)/n), the rule `verdictFor` uses, from `chanceBand` in `read.ts`) is shaded `ink-3` at 40% around it (25% vanished on the selected card's tint); the record is a 10px `ink-2` dot, growing to a 14px `ink` dot only when it falls outside the band. The scale is a window of ±max(15 points, 1.4 × band) around normal odds, so 42% vs 50% looks different from 48% vs 50%. No accent: the action colour stays on actions. It is drawn only for records outside the band; inside it the verdict line says enough. On Signals it is capped at 448px and carries `role="img"` with the numbers and the band as its name ("Signals right 38%, normal odds 50%, chance alone gives 39–61%"); on cards it is decorative, since the record line says the numbers. Signals rows follow the cards' order and rule: verdict, bar, numbers outside the band, one line inside it.

### Ten-Day Read Strip
Signals' signature row: one column per trading day, a 44px `surface-2` disc for every day, carrying a coloured glyph (`up` ▲, `down` ▼, `ink-2`/`ink-3` ◆ for mixed or quiet). Direction is the glyph's colour and strength its size, never a tinted or solid disc: ten green and red discs out-shouted a read that "doesn't tell you much" (decided December 2026, replacing pale tints). Glyph sizes: 20px / 800 when 4 or more of 6 agree, 14px / 700 for a lean. Grading agreement by colour depth argued against the product's own finding that agreement doesn't help here, and out-shouted the neutral headline. One 15px `ink-2` line under the heading counts how often the read switched between up and down (mixed and quiet days are skipped; `directionChanges` in `read.ts`). The date sits above (12px `ink-3`) and the up, down and neutral counts below on one line (12px where five tiles share a row, 11px where ten do), so each day adds up to six. The latest day keeps its real date, in `accent-ink`, ringed in `accent`. A key above the strip shows the three treatments on 24px `surface-2` discs (15px glyph for strong, 11px for lean and mixed).

### Inputs / Fields
- **Style:** 48px tall, 16px corners, 1px `line` stroke, `surface` fill, `ink-3` placeholder. Search shows a `/` key hint at the right from 640px.
- **Focus:** border shifts to `accent`, plus the global focus ring.
- **Error:** `down` text with a warning icon under the field, `aria-invalid` on the input.
- **Search results:** US common stock first, then other US listings, then other exchanges below a hairline and a 12px `ink-3` note that they usually need a paid plan (`utils/listings.ts`). Anything that is not common stock (ETF, ETN…) carries its type as a small `surface-2` pill at the start of the name line, where a long type ("Depositary Receipt") has room. The empty watchlist drawer embeds the same search when the stock on screen has no star (sample, CSV or none).

### Dialogs and Sheets
Bottom sheets on phones (28px top corners only, anchored to the bottom), centred 28px cards from 640px; `surface` with the pop shadow over a 40% black scrim. Header: a 44px tinted icon disc, title and subtitle, close icon button. Entry: fade plus 24px rise over 200ms on `cubic-bezier(0.16, 1, 0.3, 1)`. The watchlist is a 360px right-hand drawer with the same scrim and shadow.

### Navigation
A sticky header, `surface` at 95% (85% where backdrop blur is supported) with a hairline bottom border: logo and 800-weight wordmark, search, then the watchlist, API-key and Import CSV icon buttons (icon plus word from 1024px, icon with an accessible name below), with the language switch between API key and Import. On the start screen the header has no search: a 56px hero search field sits in the page beside the primary "Try with sample data" button; the row wraps rather than squeeze the search below 18rem, so the longer Greek button drops under it. Below them a single quiet dashed zone handles CSV: its sentence carries the "Import the CSV file" link (the way in for keyboard and touch), adds "or drop it here" on mouse devices, and the whole zone takes a drop or a click. The tab bar below is a segmented control.

### Charts
- **Price:** `ink` line at 2px over a vertical ink gradient (12% to 0); the active dot is a 4px ink circle ringed in `surface`.
- **Indicator overlays:** the selected indicator's family hue at 2px; Bollinger's middle band at 1px dashed `4 4`.
- **Markers:** ▲ / ▼ triangles in `up` / `down` with a 1.5px `surface` stroke, anchored just below the bar's low (up) or above its high (down), drawn as one scatter layer. Overview draws every marker of its one selected indicator from 640px; below that it draws the latest 20, with a polite 12px `ink-3` caption ("Latest 20 of 61 signals shown") above the chart. Advanced draws the latest 40 by default; its "Signals on chart" box (a number, or All) sets it and a polite live caption says when markers are hidden: on its own line above the chart on phones (floating, it covered the top price tick), top right of the chart from 640px. The Overview time axis is padded 8px each side so a marker on the first or last bar is not clipped.
- **Sub-pane:** oscillators (RSI, Stochastic, MACD, OBV) get their own synced pane at real scale with dashed `ink-3` reference lines (30/70, 20/80, zero); MACD's histogram is `trend` at 25%.
- **Advanced panes:** every oscillator chip that is on (RSI, Stochastic, Williams %R, MACD, PPO, ROC, PMO Method B's T10-20, OBV) adds a pane under the price, in that order, synced to the price chart's zoom and hover line. Bounded oscillators use their fixed scale with the signal rule's levels as the only ticks (30/70, 20/80, −80/−20). The rest get a three-step round-number scale that always includes zero. Each pane has a 12px `ink-2` title over a `line` hairline, a solid 2px line in its series colour (the chips' dashes only separate lines on the shared price chart), companions (signal line, %D) in `ink-3`, and histograms at 25%. Only the bottom pane shows dates; the price chart's tooltip lists the values and the panes show only the hover line. Panes are 96/116px, the bottom one 126/146px with its axis (phone/desktop); the price chart stays 436/516px. PMO Method A draws its SMA10/SMA20 on the price and adds no pane.
- **Axes:** price axis on the right, 60px wide, round-number ticks from a 1 / 2 / 2.5 / 5 × 10ⁿ ladder; dates gain the year once the range spans more than about 300 days, and then tick on month starts every 1, 2, 3, 6 or 12 months (`monthTicks`) so a label sits where its month begins; 12px `ink-3` ticks, no axis or tick lines, horizontal `line` grid only.
- **Heights:** fixed panes, 280/400px alone or 220/290px with a 130/150px sub-pane (phone/desktop).
- **Tooltips:** `surface` card, 12px corners, pop shadow, date caption, then label/value rows. The Overview chart has no keyboard layer (Recharts `accessibilityLayer={false}`): its tooltip stayed up after focus left, and the screen-reader summary already gives the facts. The signal feed's dates carry the year.
- **Advanced series:** every series reads one colour and optional dash (`6 4` or `2 3`) from `seriesStyle.ts`, shared by the chart line and its legend swatch.

## Do's and Don'ts

### Do:
- **Do** pair every `up` / `down` colour with ▲ / ▼, and use ◆ in `ink-3` or `ink-2` for neutral.
- **Do** use `accent-ink`, never `accent`, for accent-coloured text and outlines.
- **Do** build every exclusive choice as a pill segmented control: `surface-2` track, `surface` thumb with the card shadow.
- **Do** resolve chart colours through `useThemeColors`; Recharts' SVG attributes cannot read `var()`, and the hook re-reads tokens when the theme flips.
- **Do** take Advanced series colours and dashes from `seriesStyle.ts` so the chart and legend always match.
- **Do** give charts fixed pane heights and round-number axes, and put oscillators in their own pane at their real scale, on Advanced too. Never squeeze several oscillators onto one shared axis.
- **Do** make the statement the heading, and keep supporting copy in `ink-2` / `ink-3` below it.
- **Do** honour reduced motion: framer-motion follows the user setting and CSS animations and transitions switch off.

### Don't:
- **Don't** use green or red for anything that is not a direction or an error.
- **Don't** add eyebrows, kickers or uppercase labels above headings.
- **Don't** use glass panels, glow, neon or celebratory confetti; the header's translucent bar is the only blurred surface.
- **Don't** add shadows beyond `shadow-card` and `shadow-pop`, and never hard offset shadows.
- **Don't** introduce a monospace or second typeface; figures come from Manrope's tabular numerals.
- **Don't** hard-code colours in components; every colour is a token so both themes follow (the 40% black overlay scrim is the one fixed value).
- **Don't** size charts with percentage heights inside flexible parents.
