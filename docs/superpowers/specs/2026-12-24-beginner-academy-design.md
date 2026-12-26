# Beginner academy, pro tools and a new look: design and build plan

Approved by the user on 2026-12-24 (interview, then "Start now"). This file is the single source for every session that builds a part of it. Read PRODUCT.md too: its rules on honesty still bind.

## Why

Someone who knows nothing about the stock market should be able to open MarketMind, learn how the market works and understand what they see. A broker should find the same app worth using. It should look professional to both.

**Anti-goals (these would make it a failure even if it works):** implying that anything predicts prices; giving advice; game mechanics that push people to trade (no points, streaks, badges, confetti, leaderboards, countdowns; the FCA found these raise trading and risk, most among the least informed); jargon without a meaning one tap away; made-up claims, users or results.

## Decisions by the user

- **Look:** completely new style, "The Results Sheet", plus numbered pins on charts. It replaces the old look and DESIGN.md.
- **Course:** full path, about 20 lessons, plus one Greece/EU lesson. No tax details: say to ask an accountant.
- **Advanced:** Practice mode, Strategy tester, Risk planner, Risk report.
- **Languages:** everything in English and Greek. Greek is saved now and listed in `docs/greek-review.md` for the user to correct.
- **Delivery:** branch `beginner-academy`, one pull request to `main`, never merged by us.

## Approaches considered

1. *Same style, new layout.* Lower risk; the user declined it.
2. *New style, four tabs, depth on demand* (chosen). One app for both audiences: plain sentence first, numbers below, tools under Advanced.
3. *A "beginner / pro" switch.* Rejected: two versions of every screen to keep right, and people don't know which one they are.

## The look: The Results Sheet

Direction locked by the user (Impeccable card kind `pick`, `seed:5514483ca959f0a6`, mode operate, code-led). Do not run concept-seed or ask for a direction again. The composition to match is `.impeccable/mocks/decision/model-pick.html`; the pins come from `.impeccable/mocks/decision/assigned.html`.

- **World:** a medical lab results sheet, which patients and doctors read alike. It lends type, palette, density and one signature move; layout, navigation and controls stay standard.
- **Signature move:** every reading sits on its **usual range**: a bar with the usual band shaded, a marker for now, and an amber flag when it is outside. "Usual" means the 10th to 90th percentile of that reading on this stock over the last 252 trading days. It describes; it never says buy or sell.
- **Second move:** numbered pins (1, 2, 3) on a chart, each explained in one plain sentence beside it.
- **Palette start:** petrol `#0b4a57` (menu, selection, primary buttons), ground `#e6eff0`, white sheets, band `#8fc3cb`, ink `#10292f`, amber `#d97a00` for "outside its usual range" and pins only. Green and red stay for direction only, always with ▲ ▼. A dark theme follows the device. All text at least 4.5:1.
- **Type:** Source Sans 3 (it has Greek), 16–17px body, tabular figures.
- **Shape:** 8–10px corners. No pills everywhere, no glow, no glass, no gradients.
- **Menu:** side menu from 1024px (Learn, Stock, Signals, Advanced, then watchlist, language, key, import); bottom bar with the four main items on phones.

## Screens

**Start screen (no stock loaded).** Two clear doors: "Learn how the market works" (lesson 1) and "Look at a stock" (search, or the sample). CSV import stays, quieter.

**Learn** works with no stock loaded and no key. Course home with six units, saved progress and "Continue"; lesson view with one idea per screen, its interactive picture, a check question that explains each answer, a takeaway and sources; a searchable word list.

**Stock** (tab key stays `overview` so old links work). Price and chart with up to three pins; one plain summary; the six readings on their usual ranges, each opening to its explanation, track record and chart line. Everything today's Overview says stays available.

**Signals.** Same content in the new look.

**Advanced.** A second-level menu: Chart (everything there today), Practice, Strategy tester, Risk planner, Risk report. The open tool lives in the address as `tool=`.

**Anywhere.** Finance words are dotted-underlined buttons that open their meaning, with a link to the lesson.

## Course

| # | Id | Unit | Lesson | Visual |
|---|---|---|---|---|
| 1 | what-is-a-stock | market | What is a stock? | slices |
| 2 | why-prices-move | market | Why do prices move? | orderBalance |
| 3 | exchanges-and-brokers | market | Exchanges and brokers: how a trade happens | tradePath |
| 4 | indexes-and-funds | market | Indexes, funds and ETFs | indexBuilder |
| 5 | goals-and-time | before | Your goal and your time | timeHorizon |
| 6 | risk-and-return | before | Risk and return | bumpyRide |
| 7 | diversification | before | Don't put it all in one place | spread |
| 8 | fees-and-costs | before | What fees really cost | feeDrag |
| 9 | reading-a-quote | buying | Reading a stock's price card | quoteAnatomy |
| 10 | order-types | buying | Market, limit and stop orders | orderTypes |
| 11 | how-you-earn | buying | Price gains and dividends | twoWaysToEarn |
| 12 | is-it-expensive | buying | Is a stock expensive? Company value and P/E | priceTag |
| 13 | reading-a-chart | charts | Reading a price chart | chartAnatomy |
| 14 | candles-and-volume | charts | Candles and volume | candleBuilder |
| 15 | trends-and-averages | charts | Trends and averages (SMA, MACD) | averageSmoother |
| 16 | momentum | charts | Speed of a move (RSI, Stochastic) | momentumGauge |
| 17 | bands-and-flow | charts | Usual range and volume flow (Bollinger, OBV) | bandStretch |
| 18 | trusting-signals | charts | How far to trust a signal | coinToss |
| 19 | common-mistakes | safety | Mistakes most beginners make | mistakeCost |
| 20 | scams-and-hype | safety | Scams, tips and hype | redFlags |
| 21 | checking-a-stock | together | Checking a stock, start to finish | stockChecklist |
| 22 | investing-from-greece | together | Investing from Greece and the EU | brokerCheck |

Facts come from primary sources (FINRA, investor.gov, SEC, ESMA, the Hellenic Capital Market Commission, exchange or index owners, published papers) and are linked in `sources`. Every number carries its source and year, or is labelled as a made-up example.

## Contracts between sessions

- `src/learn/types.ts` is fixed. Ask for nothing outside it; if it must change, say so in the final report.
- Content: `src/learn/content/<lesson-id>.ts` (default export `Lesson`), `src/learn/content/index.ts` (`LESSONS` in course order), `src/learn/glossary.ts` (`GLOSSARY`).
- Word popover: `src/components/UI/Term.tsx` exports `Term` (`id`, `children`) and `RichText` (`text`, parses `[[id|words]]`).
- Interactive pictures: `src/components/Learn/visuals/<VisualId>.tsx`, looked up by id, lazy-loaded.
- Calculations: `src/utils/tools/{strategy,practice,riskPlan,riskReport}.ts`, pure functions, no React, no text for users (return codes, not sentences).
- Readings and pins: `src/utils/readings.ts`, `src/utils/pins.ts`, pure.
- Interface text goes in `src/i18n/en.ts` and `el.ts` under one new top-level key per area: `learn` (after `empty`), `tools` (after `advanced`).
- Saved in the browser: `mm-learn-progress` (finished lesson ids). Validate on read.
- Indicator maths, signal rules and the English signal reason strings do not change.

## Tool rules

- **Strategy tester.** Long only, one indicator's up and down signals on this stock. Buys at the next day's open after an up signal, sells at the next day's open after a down signal: never on information from the future, and a test proves it. Fee per trade in percent (default 0.1). Always beside simply holding the stock over the same days, with worst fall, number of trades, time invested and fees paid. Fewer than 10 trades says "too few to judge". Labelled as the past, not a forecast.
- **Practice mode.** A hidden stretch of the loaded price history, name and dates hidden, at least 60 days visible before the start, 60 days to play. Buy, sell or wait, then next day; orders fill at the next open with the same fee. Ends with the result beside simply holding, and what the dates were. No score, rank or praise for trading more.
- **Risk planner.** Account, share of it the user accepts losing, entry, stop (typed, or a multiple of the 14-day average true range) and optional target. Gives whole shares, money at risk, position size and gain against loss. Never more than the account. Says plainly that a stop can fill at a worse price.
- **Risk report.** Fall-from-peak chart, the three worst falls with recovery time, best and worst months, yearly volatility and, when a comparison is loaded, how closely the two move together (correlation of daily returns on shared dates).

## Who builds what

| # | Session | Model, effort | Owns |
|---|---|---|---|
| 1 | New look and menu | Opus, high | `src/index.css`, `tailwind.config.js`, `index.html`, `src/App.tsx`, all existing components, `Term.tsx`, `readings.ts`, `pins.ts`, empty Learn and tool screens |
| 2 | Lesson texts | Opus, medium | `src/learn/content/`, `src/learn/glossary.ts`, `scripts/check-learn.ts`, `docs/greek-review.md` for the course |
| 3 | Calculations | Sonnet, high | `src/utils/tools/`, `scripts/check-tools.ts` |
| 4 | Learn screens (after 1 and 2) | Opus, high | `src/components/Learn/` |
| 5 | Advanced tool screens (after 1 and 3) | Sonnet, high | `src/components/Advanced/tools/` |
| 6 | Combine, test, review | the main session | everything, DESIGN.md, PRODUCT.md, the pull request |

## Rules for every session

- The user is asleep. Never ask a question or open a decision page; decide, and list the choice in the final report.
- Work only in your own worktree and files. Commit to your own branch in small commits. Do not push, open a pull request, merge or touch another branch.
- Never open, print or copy `.env`. Use the bundled sample stock for testing. No live Twelve Data calls.
- Run `npm ci` once in the worktree. Before each commit: `npx tsc -b`, `npx eslint src scripts`, `npm run check`. Before finishing: `npm run build`.
- Look at your work in a browser at 1440 and 390 wide, in English and Greek, light and dark. Check the page title is "MarketMind" first: port 5173 may belong to another project.
- The plan has a usage limit. No subagents, no wide exploration, screenshots in batches. If you are about to run out, commit what works and say what is missing.
- End with a report under 200 words: branch, what works, what is missing, choices made.

## Known limits

- The free Twelve Data plan has prices, quotes and logos only, so P/E and dividends are taught but not shown for a live stock.
- The main session's evidence for the FCA finding and FINRA topic list is in the session that wrote this file; lesson authors must check facts themselves.
