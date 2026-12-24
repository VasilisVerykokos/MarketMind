# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

People who know little about stocks and want to start investing. They don't read charts fluently and don't know what RSI or Bollinger Bands mean. They want a few well-established indicators to watch so their buy/sell decisions rest on something better than a hunch.

They are deciding whether and when to act on a specific stock, often with their own money at stake. Some have never bought a stock and first need to learn how the market works.

Experienced users, up to brokers, are a second audience (decided December 2026). They get depth under Advanced, never at the cost of the first screen a beginner sees.

## Product Purpose

MarketMind helps beginners make better-informed investing decisions. It does this by applying a small set of established technical-analysis indicators to a stock and saying in plain words what they show.

Success has two parts:

- **Decision support:** users understand which signals to pay attention to, how far to trust them, and why.
- **Showcase:** the product is polished and credible enough to stand as a strong portfolio or university-level project.

## Positioning

Charting tools like TradingView, Yahoo Finance and broker apps are built for people who already know how to read them. MarketMind is built for people who don't:

- **Plain-language why:** every signal comes with what happened and what it usually means, in everyday words.
- **Small curated set:** only established indicators, drawn from the "Technical Analysis Systems" course methods. It does not offer an open-ended indicator catalogue.
- **Track record per signal:** for each indicator, it shows how its past signals played out on this stock, so users can judge how much to trust it.
- **Clear verdict:** it combines the indicators into one overall read of the stock right now.

## Operating Context

- **Devices:** used on phone and desktop equally. Neither is secondary.
- **Live data:** daily prices from the Twelve Data API. Users supply their own free API key, limited to 800 calls a day, and it is stored in their browser.
- **File data:** CSV price history exported from Investing.com.
- **Data granularity:** daily bars only. One row is one trading session.
- **Saved state:** the watchlist and API key live in the browser's local storage. There are no accounts and no server.
- **Origin:** the indicator rules come from the course notebooks in the parent folder (`01_EXCEL_CSV_md_v6.ipynb` … `12_Williams_Stochastic_CSV_v3.ipynb`, "Technical Analysis Systems", Apostolos Dasilas).

## Capabilities and Constraints

**Indicators:**

| Group | Indicators |
|---|---|
| Moving averages | SMA 20, WMA 20, EMA 12 |
| Bands | Bollinger (20, 2σ), Envelopes (20, 2.5%) |
| Oscillators | RSI 14, MACD 12/26/9, PMO (Methods A and B), PPO, ROC 12, Williams %R 14, Stochastic 14/3 |
| Volume | OBV |

**Signal rules:**

- Signals are event-based: they fire on crossings and band touches or breaks.
- RSI, Stochastic and %R signal when the indicator leaves an overbought or oversold zone, not when it enters one. This was settled in November 2026 against standard references.

**Other features:**

- Signal feed.
- 5-bar signal hit rate.
- Statistics: range, volatility, drawdown.
- Comparison against a second symbol.
- Watchlist.
- CSV and PNG export.

**Terminology:**

- "Signal" means a Buy or Sell event from one indicator rule.
- "Hit rate" is not a backtest: it ignores exits, costs and position sizing, and must be labelled that way.

**Decided in November 2026** (evidence in `docs/indicator-research.md`):

- **Core six:** SMA 20 and MACD (trend), RSI 14 and Stochastic (momentum), Bollinger (volatility), OBV (volume). They were chosen to avoid duplicates and to be easy to explain. Testing found no accuracy ranking that holds up, so accuracy was not the basis. The other seven indicators stay available under Advanced.
- **Stance:** an indicator leans buy or sell if its latest signal fired within the last 10 trading days, otherwise it is neutral.
- **Overall read:**
  - "lean bullish" or "lean bearish" when one side has more indicators
  - stronger wording when 4 or more of 6 agree
  - "mixed" on a tie

  It is framed as a description of what the indicators show today, never as a forecast.
- **Headline (decided November 2026, replacing "count, then evidence"):** the read card leads with evidence. Line 1, in neutral ink, says how much today's indicators tell you on this stock: "don't tell you much" (pooled record about the same or worse than normal odds, or a split read), "have done a bit better than chance" (pooled record better), or "too few past signals to judge". Line 2 is the count with its ▲/▼ glyph ("5 of 6 indicators point down"), smaller. One plain sentence follows, except on a split read. The pooled numbers and the note on why they can differ from single cards live on the Signals tab, under the track records. `strengthFor` in `src/utils/read.ts` picks line 1. On stale data line 1 says "The latest indicators…" instead of "Today's", and signal ages count from the end of the data ("on the last day of data"). Under the tally, one factual line says when the read last turned and where it stands now ("Turned up on Oct 29; split since Nov 6"); it never names an indicator "about to fire" (decided December 2026). When line 1 says the read tells you little, the tally and the count glyph drop green and red, like the muted stance badges.
- **Track record:** for each indicator on each stock, the share of past signals where the close 5 trading days later moved the signalled way, always shown next to that stock's baseline odds. Below 5 signals it reads as too few to judge. The verdict ("a bit better", "about the same", "worse than usual") reads "about the same" unless the record falls outside a 95% chance band of ±1.96·√(p(1−p)/n) around the normal odds p for its n signals (decided November 2026, replacing a fixed ±3 points that called noise "worse"). The read card's pooled evidence sentence uses the same rule.
- **Date ranges:** 1M, 3M, 6M and 1Y count calendar dates back from the latest data point, as other investing apps do.
- **Theme:** light and dark, following the device setting.

- **Greek terminology** (reviewed by the user, November 2026):

  | English | Greek |
  |---|---|
  | trading day | ημέρα συναλλαγών |
  | overbought / oversold | υπεραγορασμένη / υπερπωλημένη ζώνη |
  | momentum | momentum (kept in English, neuter) |
  | signal | σήμα |
  | leans up / down | ανοδική / καθοδική κλίση |
  | normal odds | συνήθης πιθανότητα |
  | track record | ιστορικό επιδόσεων |
  | Advanced tab | Για προχωρημένους |
  | 1M / 1Y | 1Μ / 1Ε |

  Indicator abbreviations (SMA, RSI, MACD) stay as they are, and so do the names Stochastic and Envelopes on chips and labels.

**Decided on 24 December 2026** (full design: `docs/superpowers/specs/2026-12-24-beginner-academy-design.md`):

- **Learn:** a course of 22 short lessons with interactive pictures, check questions and a word list, usable without a stock or a key. Progress is shown plainly; no points, streaks, badges or celebration, because regulators found such devices raise trading and risk among beginners.
- **Advanced tools:** practice mode, strategy tester, risk planner and risk report, all calculated from the loaded prices. The strategy tester is a backtest of one indicator on one stock, always shown beside simply holding it and always labelled as the past.
- **Look:** "The Results Sheet" replaces the November 2026 look. Every reading sits on its usual range for this stock; charts carry numbered pins explained in plain words.

**Open decisions:**

- Indicator periods stay fixed in code, in line with the curated-set principle.

## Brand Commitments

- **Name:** MarketMind. The current UI header still says "Financial Dashboard", which is a placeholder.
- **Languages:** English and Greek, switchable by the user.
- **Look:** "The Results Sheet", chosen by the user in December 2026 (see the decision above). It replaced the Revolut-style look of November 2026.

## Evidence on Hand

- **Exists:**
  - the course notebooks: the method sources and example outputs on real tickers
  - the indicator and signal implementations in `src/`
  - `docs/indicator-research.md`: a 10-year, 17-stock test of all 13 indicators. Finding: no indicator beats each stock's baseline odds by more than about 2 points, consistently. Product copy may describe what indicators show; it must not imply they predict prices.
- **Does not exist and must not be fabricated:**
  - users or testimonials
  - performance claims, backtests or returns
  - press
  - any statement that the indicators are "proven" to work

Trust has to come from each stock's own measured track record, shown with its sample size.

## Product Principles

1. **Explain before you signal.** No signal appears without a plain-language reason a beginner can follow.
2. **Evidence over confidence.** Show track record, sample size and limits next to every claim. Never imply a guarantee.
3. **Inform, don't advise.** MarketMind shows what the indicators say and how they've performed. The decision stays with the user, and the product says so clearly, including that it is not financial advice.
4. **Fewer, established indicators.** Depth on a curated set beats breadth. Adding an indicator or option needs a reason a beginner benefits from.
5. **Equal on phone and desktop.** Every core task works fully on both.

## Accessibility & Inclusion

- **Standard:** WCAG 2.1 AA is the working target. It was adopted with the November 2026 critique fixes: keyboard operation, screen-reader names and states, contrast, and reduced motion.
- **Plain language:** the audience is new to finance, so jargon is either explained where it appears or avoided.
- **Languages:** the bilingual requirement means layouts must survive Greek text, which typically runs longer than the English.
