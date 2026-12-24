---
name: MarketMind
description: A stock read like a lab results sheet, with every reading printed against its own usual range.
colors:
  bg: "#e6eff0"
  surface: "#ffffff"
  surface-2: "#e8f0f1"
  line: "#d7e3e6"
  field: "#708a92"
  ink: "#10292f"
  ink-2: "#304e56"
  ink-3: "#4a656d"
  accent: "#0b4a57"
  accent-ink: "#0b5f6f"
  on-accent: "#ffffff"
  menu: "#0b4a57"
  menu-2: "#0f6272"
  menu-ink: "#d6e8eb"
  menu-on: "#ffffff"
  menu-on-ink: "#0b4a57"
  band: "#8fc3cb"
  flag: "#d97a00"
  flag-ink: "#924a00"
  on-flag: "#10292f"
  up: "#086b41"
  down: "#b3202c"
  neutral: "#4a656d"
  trend: "#15869a"
  momentum: "#7a4ebe"
  volatility: "#2f62c4"
  volume: "#80583e"
  compare: "#c2327f"
  bg-dark: "#09181c"
  surface-dark: "#11262c"
  surface-2-dark: "#1e373e"
  line-dark: "#2a444c"
  field-dark: "#68848c"
  ink-dark: "#e8f2f4"
  ink-2-dark: "#bed3d8"
  ink-3-dark: "#96b1b8"
  accent-dark: "#147082"
  accent-ink-dark: "#7ccedb"
  on-accent-dark: "#ffffff"
  menu-dark: "#07313a"
  menu-2-dark: "#0e505e"
  menu-ink-dark: "#c8dee2"
  menu-on-dark: "#d6e8eb"
  menu-on-ink-dark: "#07313a"
  band-dark: "#3a7480"
  flag-dark: "#f0a030"
  flag-ink-dark: "#f5b254"
  on-flag-dark: "#10292f"
  up-dark: "#54ce92"
  down-dark: "#ff8686"
  neutral-dark: "#96b1b8"
  trend-dark: "#46bed2"
  momentum-dark: "#b892f5"
  volatility-dark: "#7aa6ff"
  volume-dark: "#d6a888"
  compare-dark: "#f27cb8"
typography:
  price:
    fontFamily: "Source Sans 3, system-ui, sans-serif"
    fontSize: "46px"
    fontWeight: 800
    lineHeight: 1
    fontFeature: "'tnum' 1, 'lnum' 1"
  page-title:
    fontFamily: "Source Sans 3, system-ui, sans-serif"
    fontSize: "34px"
    fontWeight: 800
    lineHeight: 1.25
  headline:
    fontFamily: "Source Sans 3, system-ui, sans-serif"
    fontSize: "27px"
    fontWeight: 800
    lineHeight: "32px"
  section:
    fontFamily: "Source Sans 3, system-ui, sans-serif"
    fontSize: "22px"
    fontWeight: 800
    lineHeight: "28px"
  title:
    fontFamily: "Source Sans 3, system-ui, sans-serif"
    fontSize: "19px"
    fontWeight: 700
    lineHeight: "26px"
  body:
    fontFamily: "Source Sans 3, system-ui, sans-serif"
    fontSize: "17px"
    fontWeight: 400
    lineHeight: "25px"
    fontFeature: "'tnum' 1, 'lnum' 1"
  label:
    fontFamily: "Source Sans 3, system-ui, sans-serif"
    fontSize: "15px"
    fontWeight: 600
    lineHeight: "21px"
  small:
    fontFamily: "Source Sans 3, system-ui, sans-serif"
    fontSize: "13px"
    fontWeight: 600
    lineHeight: "18px"
rounded:
  xs: "2px"
  sm: "4px"
  md: "6px"
  lg: "8px"
  card: "10px"
  full: "9999px"
spacing:
  xs: "8px"
  sm: "12px"
  md: "16px"
  lg: "20px"
  xl: "24px"
  2xl: "32px"
components:
  button-primary:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.on-accent}"
    rounded: "{rounded.lg}"
    padding: "0 20px"
    height: "48px"
  button-quiet:
    backgroundColor: "{colors.surface-2}"
    textColor: "{colors.ink}"
    rounded: "{rounded.lg}"
    padding: "0 16px"
    height: "44px"
  button-quiet-hover:
    backgroundColor: "{colors.line}"
  button-on-petrol:
    backgroundColor: "{colors.menu-on}"
    textColor: "{colors.menu-on-ink}"
    rounded: "{rounded.lg}"
    padding: "8px 24px"
    height: "56px"
  input:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    typography: "{typography.body}"
    rounded: "{rounded.lg}"
    padding: "0 12px"
    height: "44px"
  chip:
    backgroundColor: "{colors.surface-2}"
    textColor: "{colors.ink-2}"
    typography: "{typography.label}"
    rounded: "{rounded.lg}"
    padding: "0 12px"
    height: "32px"
  chip-selected:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.on-accent}"
  tab:
    textColor: "{colors.ink-2}"
    rounded: "{rounded.lg}"
    padding: "0 14px"
    height: "40px"
  tab-selected:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.on-accent}"
  switch-track:
    backgroundColor: "{colors.surface-2}"
    rounded: "{rounded.lg}"
    padding: "4px"
  switch-option-selected:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.lg}"
  menu-item:
    textColor: "{colors.menu-ink}"
    rounded: "{rounded.lg}"
    padding: "8px 14px"
    height: "48px"
  menu-item-hover:
    backgroundColor: "{colors.menu-2}"
  menu-item-selected:
    backgroundColor: "{colors.menu-on}"
    textColor: "{colors.menu-on-ink}"
  sheet:
    backgroundColor: "{colors.surface}"
    rounded: "{rounded.card}"
    padding: "24px"
  usual-range-track:
    backgroundColor: "{colors.line}"
    rounded: "{rounded.md}"
    height: "12px"
  usual-range-band:
    backgroundColor: "{colors.band}"
    rounded: "{rounded.xs}"
  usual-range-marker:
    backgroundColor: "{colors.ink}"
    rounded: "{rounded.xs}"
    width: "6px"
    height: "22px"
  usual-range-marker-outside:
    backgroundColor: "{colors.flag}"
  pin:
    backgroundColor: "{colors.flag}"
    textColor: "{colors.on-flag}"
    rounded: "{rounded.full}"
    size: "28px"
  word-popover:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.card}"
    padding: "14px 16px"
    width: "340px"
---

# Design System: MarketMind

## Overview

**Creative North Star: "The Results Sheet"**

A stock is read the way a lab prints a blood test: the name of the reading, today's figure, and where that figure sits in its own usual range. A newcomer and a broker read the same page. White sheets lie on a pale petrol-grey ground beside a solid petrol menu, and hairlines, not boxes, separate one reading from the next.

The page is calm and factual. Ink carries almost everything. Colour is held back for a few fixed meanings, so amber, green and red can be trusted when they appear. Figures line up, sentences are plain, and any finance word can be tapped for its meaning without leaving the page.

The system refuses the grid of same-size indicator cards and the neon trading terminal. It has no gradients, glow, glass or pill-shaped controls, and nothing that rewards activity.

**Key Characteristics:**
- Every reading sits on a band showing its usual range, with one marker.
- Petrol for the menu and for what is chosen; ink for facts.
- Amber means "outside its usual range" or "numbered pin".
- Direction is always a shape first (▲ ▼ ◆), then a colour.
- One typeface with tabular figures, at a 17px base.
- Light and dark follow the device; English and Greek share every layout.

## Colors

Petrol and petrol-tinted greys, with a small set of colours that each carry one meaning. Tokens are stored as RGB channels in `src/index.css`; every light token has a `-dark` partner here, and the device setting chooses between them.

### Primary
- **Petrol** (`accent`): fills only: main buttons, selected chips and tabs, a chosen answer.
- **Reading Petrol** (`accent-ink`): the shade that is read: text links, the focus ring, dotted word underlines, slider thumbs, selected outlines.
- **Menu Petrol** (`menu`, with `menu-2` for the raised step and hover, `menu-ink` for its text): the side menu, both phone bars and the Learn door. The chosen place is `menu-on` with `menu-on-ink` text.

### Secondary
- **Usual Band** (`band`): the usual range behind a marker, the slider track and the text selection tint.
- **Outside Amber** (`flag`): a marker or point outside its usual range, and numbered pins. Its text shade is `flag-ink`; a pin's number is `on-flag`.

### Tertiary
- **Direction Green** (`up`) and **Direction Red** (`down`): price and signal direction, always with ▲ or ▼. Both hold at least 4.5:1 as small text on every ground.
- **Indicator families**: Trend Teal (`trend`), Momentum Violet (`momentum`), Volatility Blue (`volatility`), Volume Brown (`volume`). They colour chart lines and swatches, never text or controls. On Advanced, thirteen series share the hues and are told apart by dash pattern.
- **Comparison Pink** (`compare`): the second symbol, and two extra Advanced series.

### Neutral
- **Pale Petrol Ground** (`bg`): the page behind the sheets.
- **Sheet White** (`surface`): sheets, fields and popovers.
- **Tinted Step** (`surface-2`): quiet buttons, unselected chips, switch tracks, hover and opened details.
- **Hairline** (`line`): row dividers, chart grid lines and the track of the range bar.
- **Field Edge** (`field`): the border of anything typed in or picked from. At least 3:1 on the sheet, the ground and the tinted step, in light and dark.
- **Ink** (`ink`): headings, figures, the price line and the marker. **Second Ink** (`ink-2`): body sentences. **Third Ink** (`ink-3`): captions, column names and axis labels. `neutral` has the same value as `ink-3`.

### Named Rules
**The Amber Rule.** Amber marks only a value outside its usual range, or a numbered pin. It means unusual, never good, bad or urgent. In words it is always spelled out beside the mark ("Above usual").

**The Direction Rule.** Green and red say which way a price or signal went. They never colour the user's own buys and sales (those are ink ▲ ▼ on the practice chart), and never mean good or bad. A direction that has not beaten normal odds on this stock keeps its glyph and drops its colour.

**The Error Exception.** Red has one other job: an input or loading error. In the tools it colours the field edge and a warning triangle, while the sentence stays in ink.

## Typography

**Display Font:** Source Sans 3 (with system-ui, sans-serif)
**Body Font:** Source Sans 3 (with system-ui, sans-serif)

**Character:** One plain, humanist sans does every job, in English and Greek alike. Hierarchy comes from size and weight, and figures are tabular and lining so columns line up. Weights in use are 400, 600, 700 and 800.

### Hierarchy
- **Price** (800, 46px, 1): the last close, and the start screen title from 640px.
- **Page title** (800, 34px, 1.25): a lesson's title on wide screens; the start screen title on phones, set tighter at 1.1.
- **Headline** (800, 27px, 32px): the stock's name, the summary sentence, tool names and lesson screen headings.
- **Section** (800, 22px, 28px): the readings table and course units. The same size in 700 sets a reading's figure.
- **Title** (700, 19px, 26px): headings inside a sheet. Lesson text also uses this size, at 400, from 640px.
- **Body** (400, 17px, 25px): sentences, held to 60 to 75 characters a line; the readings introduction may reach 86.
- **Label** (600, 15px, 21px): chips, switches and field names; captions use the same size at 400.
- **Small** (600, 13px, 18px): phone bar labels, dates and chart axis figures. Nothing is smaller.

### Named Rules
**The One Family Rule.** Source Sans 3 only. No second face for numbers, headings or code-like values.

**The Heading Stands Alone Rule.** No small label above a heading. Context goes in the heading itself or in a sentence under it.

**The Sentence Case Rule.** No uppercase styling and no letter-spacing. Greek and English are both set as written.

## Layout

From 1024px a fixed-width petrol menu (232px) stays at the left and the content column runs up to 1240px with 32px side padding. Below 1024px the menu becomes a petrol header and a four-item bottom bar within thumb reach; side padding is 16px, then 24px from 640px, and the page keeps room at the foot so the bar never covers content.

On Stock, from 1280px, the chart sheet takes the free width beside a 400px summary sheet, and the readings table spans both. Below that everything is one column in the same order. The table shares one column grid between its header and rows: reading, now, usual range, signal. Under 768px each row stacks to name and figure, then the bar, then the signal.

Sheets are 16px apart, 20px from 1024px. Sheet padding is 16px on phones and 20 to 24px on wider screens; lesson and start sheets go to 32px. Rows inside a sheet have 14px above and below. Breakpoints are 640, 768, 1024 and 1280px.

Chart value labels sit on the right, with horizontal hairlines only. Text wraps rather than truncates, and controls grow from a minimum height, because Greek runs longer than English.

### Named Rules
**The First Reading Rule.** At 1440 by 900, in English and in Greek, the first reading must be visible on the first screen of a loaded stock. This is why the table's title and introduction sit side by side from 1280px and why the chart is shorter there (260px instead of 300px).

**The Rows Not Cards Rule.** Readings, lessons and pins are rows in one sheet, divided by hairlines. Do not break them into a grid of matching cards.

## Elevation & Depth

Depth is mostly tonal: white on pale petrol-grey, with a tinted step inside. Sheets carry a shadow so faint it only finishes the edge. A real shadow means the thing is temporarily on top. In dark mode the resting shadow becomes a 1px light edge, and the floating one gains the same edge.

### Shadow Vocabulary
- **Resting sheet** (`box-shadow: 0 1px 2px rgb(16 41 47 / 0.07)`; dark: `0 0 0 1px rgb(255 255 255 / 0.04)`): sheets and the chosen option in a switch.
- **Floating** (`box-shadow: 0 14px 34px rgb(16 41 47 / 0.18), 0 2px 6px rgb(16 41 47 / 0.08)`; dark: `0 16px 40px rgb(0 0 0 / 0.55), 0 0 0 1px rgb(255 255 255 / 0.08)`): word popovers, chart tooltips, search results, dialogs, the watchlist drawer and the error bar.

Dialogs dim the page with 40% black, without blur. On phones they rise from the bottom edge with only the top corners rounded.

### Named Rules
**The Only When Floating Rule.** If it does not close or go away, it does not get the floating shadow.

## Shapes

Gently squared: sheets, dialogs, popovers and the file drop zone have 10px corners; buttons, fields, chips, tabs and switches have 8px. Small cells and tick boxes use 6px, the slider track 4px, and the parts of the range bar 2px. Full circles are for numbered pins, chart dots and the lesson coins, never for a button or chip. Borders are 1px; the file drop zone is the one dashed edge.

## Components

### Buttons
Solid and quiet, with no shadow.
- **Shape:** gently squared (8px), semibold or bold.
- **Primary:** petrol with white text, 44 to 56px high by importance. Hover fades it to 90% opacity.
- **Quiet:** tinted step with ink text; hover darkens to the hairline colour. In lessons the quiet button is white with a hairline border.
- **On petrol:** white fill with petrol text, for the one action on the Learn door.
- **Text action:** Reading Petrol, semibold, underlined on hover, at least 24px high.
- **Focus:** a 2px Reading Petrol outline with a 2px gap; white on the petrol menu.
- **Disabled:** 50% opacity.

### Chips and tabs
- **Style:** unselected chips are tinted step with second ink; unselected tabs have no fill and turn white on hover.
- **State:** selected always means petrol fill with white text (`accent` with `on-accent`). Indicator chips keep their line sample, placed on a small white tile when selected.
- **Heights:** 32px for dense indicator chips, 40 to 44px for tabs and lesson choices.

### Switches
For one of a few modes: date range, share size, chart type. A tinted track with 4px padding holds the options, and the chosen one is a white tile with ink text and the resting shadow. The language switch does the same in the menu's own colours.

### Cards / Containers
- **Corner Style:** 10px.
- **Background:** Sheet White; the Learn door is Menu Petrol.
- **Shadow Strategy:** resting sheet only.
- **Border:** none; hairlines divide what is inside.
- **Internal Padding:** 16px on phones, 20 to 24px above.

### Inputs / Fields
There is one input style, for typing and for picking from a list.
- **Style:** white with a 1px Field Edge and 8px corners. 44px high as a rule, 48px in dialogs and the word list, 56px on the start screen, 36px in the chart toolbar.
- **Label:** above the field, 15px semibold. A hint goes under it in third ink.
- **Focus:** the shared Reading Petrol outline.
- **Error:** in the tools, a red edge doubled to 2px, then a red triangle and a plain sentence in ink that says what to change. What the user typed is never rewritten.
- **Slider:** an 8px Usual Band track with a 26px squared thumb in Reading Petrol, its value shown in words on the right.

### Navigation
Four places: Learn, Stock, Signals, Advanced. Items are an outlined icon (20px) and a word, 48px high in the side menu and 52px in the phone bar. The chosen one is a white tile with petrol text (a pale tile in dark mode). Watchlist, API key, import and language sit at the foot of the side menu, or as icons with spoken names in the phone header.

### Usual Range Bar (signature)
The product's signature device. A 12px hairline-coloured track carries a band from 28% to 72% of its width, in the same place on every row, so six bars read alike. A 6 by 22px marker with a 2px sheet-coloured ring shows today: ink inside the band, amber outside it. Under it, a caption gives the range in figures ("Usually 38 to 66") and says "Above usual" or "Below usual" when it applies, so the bar is never the only source.

On arrival each marker settles from the middle to its place in 0.7s (`cubic-bezier(0.16, 1, 0.3, 1)`). It is the one authored motion in the product. With reduced motion it starts in place.

### Reading Row
Name with the indicator's own name under it, today's figure, the range bar, the signal, and a chevron. The whole row is one target and opens in place to what the reading means, its track record on this stock and "Show on chart". The track record uses a sister bar: an ink tick for normal odds, a band for what chance alone gives, and a dot for the record.

### Numbered Pin
Up to three amber circles on the chart, each on a short amber line to its point, numbered in dark ink. They keep clear of each other and, where possible, of the price line. The same numbers head plain sentences in the summary sheet. The list marker is 28px and never appears without its explanation.

### Word Popover
Any finance word can carry a dotted Reading Petrol underline. Tapping it opens its meaning **above** the word, 8px away, so the figure under it stays visible; it opens below only when there is no room above. It is at most 340px wide, stays 12px inside the window and closes on Escape, an outside tap or a scroll.

### Charts
The price is a 2px ink line over a flat 6% ink fill. One indicator is drawn at a time on Stock, in its family colour. Signal markers are small triangles, green up and red down, with a sheet-coloured edge. Rising candles are hollow and falling ones filled, so direction does not rest on colour.

### Feedback and small motion
Hover changes colour in 0.15s. Dialogs rise in 0.2s and the watchlist slides in 0.28s, on the same curve as the marker. Everything respects reduced motion. Lesson progress is one plain count ("0 of 22 lessons done").

## Do's and Don'ts

### Do:
- **Do** put a reading on its usual range, with the range in figures beside it.
- **Do** keep amber for "outside its usual range" and numbered pins.
- **Do** pair green and red with ▲ or ▼, and use them for price or signal direction.
- **Do** draw the user's own buys and sales in ink.
- **Do** use the Field Edge colour around anything typed in or picked from.
- **Do** fill selected chips and tabs with petrol and white text.
- **Do** open word popovers above the word.
- **Do** check every layout in Greek and in dark mode, at 390px and 1440px.
- **Do** keep the first reading on the first screen at 1440 by 900 in both languages.

### Don't:
- **Don't** add points, streaks, badges, confetti or countdown timers. Regulators found such devices raise trading and risk among beginners.
- **Don't** put a small label above a heading.
- **Don't** use green or red for good and bad, right and wrong answers, or the user's own trades.
- **Don't** use a second typeface, uppercase styling or text under 13px.
- **Don't** use gradients, glow, glass or pill-shaped controls.
- **Don't** turn the readings into a grid of same-size cards.
- **Don't** introduce a second input style.
