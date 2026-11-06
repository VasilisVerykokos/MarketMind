---
version: 1
slug: "src-app-tsx"
primary_target: "src/App.tsx"
related_targets: []
---

# Dashboard surface brief

**Scope:** the whole MarketMind dashboard (`src/App.tsx` and its components). It is an Operate surface: a working tool people use, not a page that persuades.

**Audience and job:** a beginner investor on a phone or laptop checks one stock before deciding whether to act. They need to know what the six core indicators show right now, in plain words, and how far to trust each one on this stock.

**Content and constraints:**
- Sources: Twelve Data and Investing.com CSV files.
- The core six indicators and their stance and read rules are set in PRODUCT.md.
- EN/ΕΛ language switch; light and dark modes follow the device setting; WCAG 2.1 AA.
- All accessibility behavior from commit 371e05a is preserved: dialogs, combobox, keyboard, labels.
- Indicator math and signal rules are unchanged.
- The read is descriptive, never a forecast (see `docs/indicator-research.md`).

**Must also fix:** with about 1,500 signal markers on the chart, the app crashes with React "Invalid array length". Markers have to be rendered without one ReferenceLine per signal.

**Unresolved:** final Greek wording, which the user will review.

## Direction contract

THESIS: MarketMind is the category-standard beginner investing app, executed at Revolut's level of craft. Robinhood and Yahoo Finance are secondary references. It refuses the neon trading terminal, glass, glow and gamified confetti. What it owns: one plain-language read of a stock, with the evidence for each indicator one tap away.

OWN-WORLD:
- **Ground:** light grey with white cards, or near-black with raised dark cards in dark mode.
- **Ink and accent:** one ink colour and one blue accent.
- **Up and down:** green and red used only for up and down, always paired with ▲ / ▼ / ◆.
- **Indicator families:** four hues, one per family (trend, momentum, volatility, volume), used for chart series and card markers.
- **Type:** Manrope with tabular figures.
- **Shapes:** generous radius, soft offset shadows, a pill segmented control, pill chips.

STORY: The visitor sees the stock and price, then the overall read in a single sentence ("Indicators lean bullish · 4 of 6 point up"). Next comes a one-line description of what that means, then six cards that each say why. They understand what the indicators describe, that this is not a prediction, and how often each indicator has lined up on this stock compared with its normal odds. Then they decide for themselves.

FIRST VIEWPORT (Overview, desktop 1440):
- **Top:** the header, with the MarketMind wordmark, search with a `/` hint, the watchlist, an EN/ΕΛ switch, the API key and Import.
- **Under it:** a pill tab control: Overview · Signals · Advanced.
- **Left column (about 60%):**
  - the stock name, then the price at display scale with its daily change
  - the range pills (1M 3M 6M 1Y All)
  - the price chart, with the selected indicator's line and its ▲/▼ markers anchored to the bars
- **Right column (about 40%):**
  - the read card: the overall read sentence, a six-cell tally and the caution line, with "How this works"
  - six compact indicator cards, each with a ▲/▼/◆ stance, a one-line why and a record such as "Right 7 of 12 · baseline 54%"; selecting a card drives the chart
- **Phone:** a single column in this order: price, read card, chart, cards.

FORM: the category-standard (canon) direction, chosen by the user over the roll. The Market Forecast pick donates its ten-session read strip as the Signals tab's signature move. Order of the user's list: canon first, with the pick's strip folded in. seed:9afcc489fc897577

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance.
