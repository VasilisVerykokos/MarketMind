# Next steps: fixes from critique #2 (27/40)

This is a handoff for a fresh session. It covers what to do next and the decisions already made with the user. Durable product and design truth lives in `PRODUCT.md`, `DESIGN.md` and `.impeccable/surfaces/src-app-tsx.md`. The full findings, with file:line references, are in `../.impeccable/critique/2026-11-07T00-11-16Z__financial-dashboard-src-app-tsx.md`. That folder is `.impeccable/critique/` in the parent `MarketMind` directory.

## How to start each session

Say: "Read `.impeccable/next-steps.md` and run Batch N." Then use the `/impeccable` skill for each step. It loads PRODUCT.md, DESIGN.md and the surface brief itself.

## Decisions already made by the user

- **Scope:** fix everything in critique #2, the five priority issues and all the minor ones.
- **Headline wording:** count first, then evidence. Replace "Indicators lean clearly down" with a count such as "5 of 6 indicators point down". Under it, add one evidence sentence such as "On AAPL these signals have been right about as often as normal odds", based on the track records. Keep the lean/mixed/quiet logic in `src/utils/read.ts`; only the presentation changes.
- **Batching:** three sessions, one per batch below. Commit at the end of each batch on branch `critique-fixes`.
- **Greek:** the user reviews all new Greek text. Pause at the end of Batch 1 for that review. Use the reviewed terminology recorded in PRODUCT.md.

## Batch 1: wording and first run (steps 1, 2, 4)

1. **`/impeccable clarify`**
   - Indicator cards: show "Right 56% · normal 50%" and a verdict (a bit better than usual / about the same / worse), with a band of about ±3 points.
   - Read card: the count-first headline and the evidence sentence. Raise the caution line to 15px `ink-2`.
   - State the period each track record covers.
   - Advanced hit rate: add a baseline, and show "not a backtest" visibly instead of only in a tooltip.
   - Greek: change "Σωστό" to match the column heading "Σωστά". Translate the chips "Envelopes" and "Stoch".
2. **`/impeccable quieter`**
   - Calm the solid red/green tally cells.
   - The strip's "Today" label: show the actual date or "Latest", and flag the data when it is stale.
4. **`/impeccable onboard`**
   - Add a "Try with sample data" button that loads a bundled CSV from `public/`.
   - Source the sample carefully. Do not commit third-party price data whose licence forbids redistribution. Ask the user, or use clearly labelled synthetic data.
   - Phone-specific empty-state copy (phones can't drag and drop).
   - The API-key dialog must not pre-fill a key from `.env`, and its "stored only in this browser" note must be true.

End of batch: show the user the new EN and EL strings, apply their corrections, then commit.

## Batch 2: mechanics (steps 3, 5, 6)

**Status: done.** Committed on `critique-fixes`. The new Greek strings are listed in the Batch 2 hand-over for the user's review.

3. **`/impeccable adapt`**
   - On screens narrower than 1024px, scroll the chart into view when an indicator card is selected.
   - Greek on phone: the tab list overflows (367px of content in 358px) and "Μεταβλητότητα" runs into the badge.
   - Make the watchlist remove button visible on touch.
   - Keep the error banner visible when the page is scrolled.
   - Advanced help is only in `title` tooltips, which touch users cannot reach.
5. **`/impeccable harden`**
   - Keep tab, symbol and range in the URL, and remember the selected indicator.
   - Give each indicator card a short accessible name.
   - Give the chart SVG a name and a text summary.
   - Add a way to skip the 107-button Advanced feed.
   - `aria-controls` points at panels that are not rendered. Fix that.
   - Disabled range pills need an explanation screen readers can reach.
   - Put the symbol in the export file name.
   - Wrap `ApiKeyModal`'s localStorage calls in try/catch.
6. **`/impeccable layout`**
   - Put the price axis on the same side in Overview and Advanced.
   - Turn Envelopes off by default in Advanced.
   - Limit the Bollinger marker flood on the All range.
   - Cap the "How this works" answers at about 70 characters per line. The detector flagged lines of 103–112 characters at `SignalsTab.tsx:149`.
   - Give the Export CSV icon a neutral colour instead of up-green.

## Session 3: finish (step 7)

**Status: done.** Polish committed as f91e90c. Critique #3 scored 29/40 (trend 16 → 27 → 29); full report in `../.impeccable/critique/2026-11-08T16-13-25Z__financial-dashboard-src-app-tsx.md`.

7. **`/impeccable polish`**, then **`/impeccable critique`** to re-score.

## Session 4: fixes from critique #3 (decided 2026-11-08)

**Status: done.** Committed on `critique-fixes`; the user approved the Greek as written. Choices made: Overview drops the marker box and draws all of the selected indicator's markers (the box stays on Advanced); the header search hides on the start screen, where a 56px hero search replaces it; header labels show from 1024px, because at 640px they squeeze out the search. Critique #4 scored 29/40 (trend 16 → 27 → 29 → 29): the old issues are fixed, and new ones were found. Report: `../.impeccable/critique/2026-11-08T17-06-14Z__financial-dashboard-src-app-tsx.md`.

**Decisions by the user:** fix all five priority issues and the minor notes in one batch. The verdict band now scales with sample size (replaces the fixed ±3 points chosen in Batch 1). New Greek text goes to the user for review before the commit.

1. **`/impeccable clarify`**
   - Verdict: band = ±1.96·√(p(1−p)/n) around the stock's normal odds (`verdictFor`, `src/utils/read.ts:91-99`); apply the same rule in `evidenceFor`. Update `scripts/check-read.ts` and PRODUCT.md's track-record line.
   - Show the full indicator name as the card's quiet second line (now sr-only, `IndicatorCard.tsx:46`); the family dot already carries the family.
   - Text labels on the header's watchlist and API-key buttons from `sm` up (`Header.tsx:47-72`).
   - API-key dialog: say when a key is already in use.
   - Label why the Advanced hit rate (range and shown chips) differs from Overview's.
2. **`/impeccable onboard`**: empty state leads with a large search field and "Try with sample data" side by side; CSV import becomes a text link above the drop zone (`EmptyState.tsx:66-108`).
3. **`/impeccable distill`**: move "Signals on chart" off Overview (keep on Advanced), or replace it there with a Recent / All toggle; stop cards repeating record and verdict.
4. **`/impeccable harden`**
   - Ten-day strip: `sr-only` text inside each `li` instead of `aria-label` on it (`SignalsTab.tsx:74-86`); key glyphs ≥11px (`SignalsTab.tsx:52-65`).
   - Make the "Latest N of M shown" caption a polite live region.
   - Keep Advanced chip choices in the URL.
   - Line length on Signals: ~104 chars at `SignalsTab.tsx:94`, ~95 at `:162` (70ch is too wide in Manrope; aim ≤ 75 characters, about 60ch).
5. **Minor notes:** ◆ glyph sits above the headline's first line; "▼ -1.25%" double-signals (drop the minus or the glyph); legend misses %D and the MACD signal line; Greek "Ιστορικό επιδόσεων στη μετοχή Δείγμα μετοχής" reads awkwardly; 1M chart clips its leftmost marker; phone Advanced puts the chart ~1,100px down.
6. Finish with **`/impeccable polish`**, then **`/impeccable critique`**.

## Session 5: fixes from critique #4 (decided 2026-11-08)

**Status (2026-11-08): done.** Steps 1–5 committed as 149014f (the user approved the Greek as written); polish committed as a627541. Critique #5 scored 28/40 (trend 16 → 27 → 29 → 29 → 28): old issues fixed, new ones found. Report: `../.impeccable/critique/2026-11-08T18-53-43Z__financial-dashboard-src-app-tsx.md`. Checks pass (tsc, eslint, `npm run check`, build) and `impeccable detect` shows 0 findings (the 7 advisories were cleared by adding the 11px glyph step and the 8px scrollbar radius to DESIGN.md). Choices made: the pooled-vs-cards explanation shows only when a pointing card's verdict differs, as a 13px footnote; Advanced panes live inside the chart card, synced to its zoom, with solid lines and one tooltip (on the price chart); PMO Method A adds no pane, and the unscaled `pmo.pmo` line is no longer drawn; `OscillatorPane.tsx` and `PMOPane.tsx` were deleted; "Show on chart" on unselected cards appears only on hover or keyboard focus; errors clear after 12s unless hovered or focused. Next: apply Greek corrections, commit, then step 6 (polish + critique #5).

**Decisions by the user:** do both P1s in one session, read-card wording first, then everything else including the minor notes. New Greek text goes to the user for review before the commit. Full findings: `../.impeccable/critique/2026-11-08T17-06-14Z__financial-dashboard-src-app-tsx.md`.

1. **`/impeccable clarify`**
   - Read card evidence sentence (`ReadCard.tsx:55-61`, `en.ts`/`el.ts` `read.evidence`): name the set ("the 4 indicators pointing now"), use the cards' verdict words, and add a plain consequence ("so today's read is weak evidence on this stock"). Explain why the pooled verdict can differ from single cards (more signals → narrower band) without jargon.
   - Define "normal odds" on Overview: one line under "The six indicators" (`OverviewTab.tsx`), and open the track-record answer by default (`SignalsTab.tsx`, `open={i < 2}`).
2. **`/impeccable layout`**: on Advanced, give each oscillator that is switched on its own synced pane at its real scale, as `PriceChart.tsx`'s sub-pane does. Remove the stretched −100…100 "osc" axis (`ChartSection.tsx:320-334`).
3. **`/impeccable polish`**: the selected indicator card must look different from keyboard focus (both are blue outlines today, `IndicatorCard.tsx:33` vs `index.css:87-89`). For example, use a tint fill and a "Shown on chart" chip for selected, and keep the outline for focus only. Show "Show on chart" only where it helps.
4. **`/impeccable quieter`**: make the header's Import CSV button an icon button like Watchlist and API key (it is a white pill in dark mode). On the start screen, merge the CSV link and the drop zone into one.
5. **Minor notes:**
   - Signals read card: 1224px wide with 60ch text and tally cells about 200px wide.
   - Overview at 1024: the two-column layout is cramped. Consider starting it at 1280.
   - Greek orphan "2 / προς άνοδο": use a non-breaking space.
   - API-key dialog on a phone: the Save button wraps.
   - The phone error bar covers the read-card links and has no timeout.
   - The tab title never names the stock.
   - Signals and Advanced have no h1.
   - Optionally, document the 11px glyph size and the scrollbar radius in DESIGN.md. They are the detector's 7 advisories.
6. Finish with **`/impeccable polish`**, then **`/impeccable critique`**.

## Session 6: fixes from critique #5 (decided 2026-11-08)

**Status (2026-11-09): done.** Committed as 2c1557d, polish as ee8533e; critique #6 recorded under Session 7. Checks pass (tsc, eslint, `npm run check`, build, `impeccable detect` 0 findings) and screenshots were checked at 1440 and 390 in EN/EL. Choices made: the headline says "this stock" rather than the name (avoids "about Sample stock" and Greek case endings); line 1 comes from `strengthFor` in `read.ts` (a split read always "doesn't tell you much"); the pooled sentence sits on Signals under the track-record intro; OBV moved to its own "Volume" chip group (`groups.other` renamed `groups.volume`); the watchlist drawer's search loads the stock and the user then taps the star (adding straight from search could save a listing that fails to load); ranking lives in `utils/listings.ts`, tested in `check-read.ts`; the "hyphen in price range" note needed no change (the code already uses an en dash). Next: apply Greek corrections, commit, then step 7 (polish + critique #6). Full findings: `../.impeccable/critique/2026-11-08T18-53-43Z__financial-dashboard-src-app-tsx.md`.

**Decisions by the user:** fix all five priority issues in one session. The headline now **leads with evidence**: the first line says how much today's indicators tell you on this stock, and the count ("5 of 6 indicators point down") becomes the second line. This replaces Batch 1's "count, then evidence", so update PRODUCT.md's headline rule too. New Greek text goes to the user for review before the commit.

1. **`/impeccable clarify`** (P1): the read headline (`ReadCard.tsx:52-66`, `en.ts`/`el.ts` `read.*`).
   - Line 1 is the evidence, in neutral ink rather than red or green, e.g. "Today's indicators don't tell you much about AAPL" for weak evidence, or "Today's indicators have some support on AAPL" when the pooled verdict is better. Line 2 is the count with its ▲/▼ glyph, in smaller type.
   - Cut the evidence paragraph to one plain sentence. On a mixed read, drop the pooled sentence.
   - Move the pooled numbers and the "pooled vs cards" footnote to the Signals tab.
   - Keep the lean/mixed/quiet logic in `src/utils/read.ts` and update `scripts/check-read.ts` if any helper changes.
   - Also: say what "worse than usual" does *not* mean (not "do the opposite"), in the track-record FAQ answer.
2. **`/impeccable layout`** (P2): on Advanced at desktop width, order the page as toolbar → chart + feed → statistics → help (`AdvancedTab.tsx:77-80`). Group the 14 chips by family using `UI/indicatorGroups.ts`. Move the "Signals" toggle next to "Signals on chart". Fix the heading jump: Advanced goes from h1 to h3 (`AdvancedHelp.tsx:31`, `SignalPanel.tsx:40`); use h2.
3. **`/impeccable onboard`** (P2): the empty watchlist tells sample and CSV users to "tap the star", but those stocks have no star (`App.tsx:396`). In `WatchlistSidebar.tsx:127-132`, when the current stock is not a live listing, say "Search a real stock to add it" and put a `StockSearch` inside the drawer.
4. **`/impeccable adapt`** (P2): phone Overview draws every marker of the selected indicator (`PriceChart.tsx:54`). Below 640px, draw the latest ~20 with a "Latest 20 of 61 shown" caption, reusing `latestSignals` from `utils/chartScale.ts`.
5. **`/impeccable harden`** (P3): search results (`twelveDataApi.ts:124-131`, `StockSearch.tsx:239`). Rank US common stock first, show `instrument_type` as a small tag (ETF, ETN), and group other exchanges below. Test with the free plan's limits in mind (about 9 seconds between live calls).
6. **Minor notes:** strip day counts leave out neutrals (show "2▲ 3▼ 1◆" or similar); Greek API-key placeholder is cut off; Greek card records leave "σήματα" alone on a line (non-breaking space); "Δεν είναι backtest" needs a Greek explanation; the open FAQ's rotated + reads as ×; price range uses a hyphen instead of an en dash; about 150px of dead space above the desktop hero.
7. Finish with **`/impeccable polish`**, then **`/impeccable critique`**.

## Session 7: fixes from critique #6 (decided 2026-11-09)

**Status: done.** Steps 1–6 committed as bbef1ab (the user approved the Greek as written), polish as f435db3; critique #7 recorded under Session 8. Checks pass (tsc, eslint, `npm run check`, `impeccable detect` 0 findings, build); screenshots checked at 1440 and 390, EN/EL, light/dark. Reason rewording verified on the sample: indicator values and all 1,466 signals identical except 355 renamed reasons. Choices made: the strip's flip count skips mixed and quiet days (`directionChanges` in `read.ts`, tested); the indicator card is now a container with a card-wide stretched toggle, so the ⓘ normal-odds disclosure can sit inside it; the start-screen example renders one real (inert) card; the read card's counts caption became screen-reader-only (the tally is aria-hidden); "on" chips use `ink-2`; the watched star uses `accent`. Next: apply Greek corrections, commit, then step 7 (polish + critique #7). Session 6 committed as 2c1557d (the user approved the Greek as written) and its polish as ee8533e. Critique #6 scored 28/40 (trend 16 → 27 → 29 → 29 → 28 → 28): detector and browser overlay clean on every view; the findings are judgment-level. Full report: `../.impeccable/critique/2026-11-08T23-34-49Z__financial-dashboard-src-app-tsx.md`.

**Decisions by the user:** all five priority issues plus the minor notes. The strip gets pale tints and a flip count. Reword the forecast-sounding signal reasons. New Greek text goes to the user for review before the commit.

1. **`/impeccable quieter`** (P1): ten-day strip (`SignalsTab.tsx:20-27`). Tints for every strength (strength by glyph weight or size, never solid fill), update the key to match, and one line above the strip counting direction changes ("The read changed direction 3 times in the last 10 trading days"). Update DESIGN.md's strip section.
2. **`/impeccable clarify`** (P1): start-screen example (`EmptyState.tsx:28-30`) mirrors the real read card: neutral evidence headline, then the count line, and one card row with its record line.
3. **`/impeccable clarify`** (P2): a card that leans one way with a "same"/"worse" record gets a short tail ("so treat this signal as noise on this stock"); show the record as the Signals bar with its normal-odds tick (`IndicatorCard.tsx:53-64`, reuse `SignalsTab.tsx:133-136`).
4. **`/impeccable typeset`** (P2): "The six indicators" heading at title size (`OverviewTab.tsx:170`), one intro line, normal odds explained in place on each card (small disclosure).
5. **`/impeccable layout`** (P2): Advanced signal feed (`AdvancedTab.tsx:108`): sticky full-height on desktop, latest 5 + "Show all" on phones. Reword reasons such as "BB: Touched upper band (reversal)" and "(bullish trend)" descriptively. These are source strings: change `utils/analysis.ts`, the `el.ts` reason map and every matcher (`describe.ts`, the PMO filter in `App.tsx`) together, and confirm CSV exports differ only in the reason column.
6. **Minor notes:** read card says the count three times (drop the counts caption or the count line); open the "Is this financial advice?" answer too; dark-mode "on" chips are near-white (consider `ink-2` fill); watched star uses `text-volatility` (needs its own token or `accent`); Greek start hero search squeezed to ~250px at 1440; hide the "0" badge on an empty watchlist; Advanced zoom buttons 32px → 40px; Advanced hit-rate tile gets the verdict word; Advanced chart text summary; consider a "Reset" for the chips.
7. Finish with **`/impeccable polish`**, then **`/impeccable critique`**.

## Session 8: fixes from critique #7 (decided 2026-12-05)

**Status (2026-12-05): done.** Committed as 248a7f2 (the user approved the Greek as written), polish as 7850e1b; critique #8 recorded under Session 9. Checks pass (tsc, eslint, `npm run check`, `impeccable detect` 0 findings, build); screenshots checked at 1440/1024/390, EN/EL, light/dark. Choices made: a noise card's badge keeps glyph and word but takes neutral styling (`StanceBadge muted`); `record.noise` became `record.tail.same` / `.worse`; the record bar is a window of ±max(15 pts, 1.4×band) around normal odds with the band from a new `chanceBand` in `read.ts` (tested); `ReadCard`'s `large` size was removed (Signals now 5:7 beside the strip); the strip goes 5-up again at 1024–1279; `signals.stale` split into `stale` + `staleFix` (hidden for the sample); hit tile drops its scope and "Not a backtest" notes, and `hitHelp` now leads with "Not a backtest"; reason shorthand expanded for display only via `en.reasons`/`el.reasons` (source strings and CSV unchanged); phone chips live in a sheet in `AdvancedTab.tsx`. Next: apply Greek corrections, commit, then step 7 (polish + critique #8). Critique #7 scored 29/40 (trend 16 → 27 → 29 → 29 → 28 → 28 → 29). Detector 0 findings in source; browser overlay clean except one `text-occlusion` on Advanced 390 EL. Full report: `../.impeccable/critique/2026-12-05T00-16-31Z__financial-dashboard-src-app-tsx.md`.

**Decisions by the user:** all five priority issues plus the minor notes, badge-vs-verdict first. "How this works" opens only the first answer and the financial-advice answer by default. New Greek text goes to the user for review before the commit.

1. **`/impeccable clarify`** (P1): when `isNoise` holds, the stance badge drops its green/red tint (glyph kept, neutral styling) or the card leads with the verdict; tally/count line unchanged (the read logic stays in `read.ts`). "Worse than usual" gets its own tail instead of "noise" ("wrong more often than chance here; the opposite isn't right either"). `IndicatorCard.tsx`, `SignalsTab.tsx`, `StanceBadge.tsx`, `en.ts`/`el.ts`.
2. **`/impeccable distill`** (P1): `RecordBar.tsx` drawn against normal odds: neutral track, the 95% chance band (same rule as `verdictFor`) shaded around the tick, the record as an `ink-2` dot, emphasised only outside the band. Keep the Signals `role="img"` label.
3. **`/impeccable layout`** (P2): Signals read card and ten-day strip side by side from 1024px (or a one-line recap); "See how the read has changed" scrolls to `strip-heading`.
4. **`/impeccable clarify` + `adapt`** (P2): Advanced hit-rate tile "40 right of 110", scope and "Not a backtest" into its help, "over this range" under Current price; the marker caption gets its own line on phones (it covers the "140" tick on 390 EL, `ChartSection.tsx`).
5. **`/impeccable distill` + `adapt`** (P2): FAQ open state as decided above; on phones the 14 chips go in an "Indicators · N on" sheet so the chart isn't ~650px down.
6. **Minor notes:** drop or move the Signals "Normal odds" column; make strip strong vs lean easier to tell apart; sample's stale line shouldn't say "Reload or import newer prices"; Advanced reasons keep "BB:"/"SMA" shorthand; phone "Reset" chip floats mid-row; start-screen example ~800px down on phones; read-card text links 20px tall (24px target); dark-mode tally/strip tints near-invisible.
7. Finish with **`/impeccable polish`**, then **`/impeccable critique`**.

## Session 9: fixes from critique #8 (decided 2026-12-05)

**Status (2026-12-05): done.** Committed as ba4416f (the user approved the Greek as written), polish as ff7d4c1 (price stats stack under the price at 1024–1279; unused card ids removed); critique #9 recorded under Session 10. Notes from the session: Checks pass (tsc, eslint, `npm run check`, `impeccable detect` 0 findings); screenshots checked at 1440/1100/390, EN/EL, light/dark. Choices made: why-lines take a preformatted `when` (`t.common.ago(sessions, stale)`), and on stale data every age counts from the end of the data, not only `ago(0)`; the bar key is `RecordBarKey` (Overview and Signals); band 25% → 40%; the noise note shows at 2+ noisy leans (`noiseCount`), and then only the "same" tail is dropped (the "worse" tail always stays); `lastDirectionChange` looks back 250 trading days and falls back to "didn't change direction in the last N trading days"; the skip link targets the read heading on Overview/Signals and `#main` elsewhere; Advanced's "Indicators on" became "From the indicators you have on"; the Signals toggle's glyphs drop green/red when on. Next: Greek review, commit, then step 7 (polish + critique #9). Session 8 committed as 248a7f2 (the user approved the Greek as written), polish as 7850e1b. Critique #8 scored 30/40 (trend 16 → 27 → 29 → 29 → 28 → 28 → 29 → 30). Detector 0 findings; browser overlay clean on all seven views; no mechanical defects. Full report: `../.impeccable/critique/2026-12-05T01-29-41Z__financial-dashboard-src-app-tsx.md`.

**Decisions by the user:** all five priority issues plus the minor notes. On stale data the headline says "The latest indicators…" (fresh data keeps "Today's") and `ago(0)` says "on the last day of data". The next-step line is when the read last changed direction (no "closest to firing"). New Greek text goes to the user for review before the commit.

1. **`/impeccable clarify`** (P1): key for the record bar. One line under "The six indicators" naming tick (normal odds), shaded band (what chance alone gives) and dot (this indicator); the same words in the ⓘ text (`overview.normalOdds`) and the FAQ track-record answer. Raise the band above 25% `ink-3` (or hairline edges) so it shows on the selected card's tint.
2. **`/impeccable harden`** (P2): when `staleFor` returns a value, `read.headline` says "The latest indicators…" and `ago(0)` says "on the last day of data" (`en.ts:5`, `:73-75`, `el.ts` too).
3. **`/impeccable distill`** (P2): say the noise point once above the cards when 2+ leaning cards are noise; shorter per-card wording; reword "worse" to "wrong more often than chance here. That isn't a signal to do the opposite." (`record.tail`, `IndicatorCard.tsx`, `SignalsTab.tsx`).
4. **`/impeccable onboard`** (P2): one factual line on the read card, e.g. "The read last changed direction on Oct 29." (reuse the strip's `directionChanges` logic in `read.ts`, tested in `check-read.ts`).
5. **`/impeccable harden`** (P3): "Skip to the read" link; trim each card's `aria-describedby` to the why-line and verdict.
6. **Minor notes:** Overview 1024–1279 read card half-empty and chart ~700px down; Greek "worse" line on Signals ~800px wide (cap at 60ch); "Indicators on" under Up/Down signals reads as a count; ▲▼ on the Advanced Signals toggle low-contrast on the `ink-2` fill.
7. Finish with **`/impeccable polish`**, then **`/impeccable critique`**.

## Session 10: fixes from critique #9 (decided 2026-12-05)

**Status (2026-12-06): done.** Committed as a47baf4 (the user approved the Greek as written), polish as 01faf21 (unbroken last-change dates; strip five a row up to 767px; start-screen example tally muted). Critique #10 scored 30/40 (trend 16 → 27 → 29 → 29 → 28 → 28 → 29 → 30 → 28 → 30); detector and overlay clean on 9 views. Report: `.impeccable/critique/2026-12-05T22-18-15Z__src-app-tsx.md`. Notes from the session: Checks pass (tsc, eslint, `npm run check`, `impeccable detect` 0 findings, build); screenshots checked at 1440/1100/390, EN/EL, light/dark. Choices made: `noiseCount` became `noiseLeans` (n, up, down, leaning), and the note says "none has beaten" (or "N of the M leaning… haven't beaten") with "tell you little" instead of "noise", so "worse" fits; `lastDirectionChange` returns `{ index, dir, since }`, where `since` starts the trailing split/quiet run; the count-line glyph is muted along with the tally; "same" rows drop the signals count; the bar key hides when no card has a bar; the ⓘ text no longer assumes a bar; the Signals read card drops the caution line; the Overview chart takes `accessibilityLayer={false}`; range pills are a radiogroup with arrow keys; strip counts are 12px but 11px from 1024 (12px crowded the ten-across tiles); the Advanced phone toolbar wraps the marker box under the Signals toggle and left-aligns Compare/Export. Next: Greek corrections, commit, then step 7 (polish + critique #10). Critique #9 scored 28/40 (trend 16 → 27 → 29 → 29 → 28 → 28 → 29 → 30 → 28). Detector 0 findings; browser overlay clean on all 8 views; no mechanical defects. The drop is repetition scored harder plus two copy slips from Session 9. Full report: `.impeccable/critique/2026-12-05T21-53-20Z__src-app-tsx.md` (in this folder now, not the parent's; the stored trend restarts there).

**Decisions by the user:** all five priority issues plus the minor notes. Strip strength by glyph size only. "About the same" cards collapse their record to one line with no bar. New Greek text goes to the user for review before the commit.

1. **`/impeccable quieter`** (P1): when `strengthFor` is `little`, mute the read card's tally like the muted badges (`ReadCard.tsx` `Tally`); strip tiles use one pale tint per direction, with strength shown only by glyph size (`SignalsTab.tsx:25-38`, key included). Update DESIGN.md's tally and strip sections.
2. **`/impeccable clarify`** (P1): noise note correct on a split read and honest about "worse": e.g. "4 indicators lean (2 up, 2 down), but none has beaten normal odds on this stock" (`record.noiseNote`, `noiseCount` in `read.ts`, tested).
3. **`/impeccable distill`** (P2): a card whose verdict is "same" shows one record line ("About the same as usual · Right 48% · normal odds 50%" plus ⓘ) and no bar; cards outside the band keep the bar. Same rule on the Signals table, and make its record order match the cards (verdict → bar → numbers).
4. **`/impeccable clarify`** (P2): the last-change line says what the read turned to and what it is now, e.g. "Turned up on Oct 29; split since Nov 6." (`ReadCard.tsx`, `read.lastChange`; extend `lastDirectionChange` to return the direction, tested).
5. **`/impeccable harden`** (P2): Overview chart's keyboard tooltip stays after focus leaves (Recharts `accessibilityLayer`, `PriceChart.tsx`). Clear it on blur, or take the chart out of the tab order (it has a text summary).
6. **Minor notes:** six ⓘ buttons share one name (add the indicator: "What are normal odds for RSI 14?"); the Signals bar label omits the band; caution line repeated in full on Overview and Signals; strip day counts 11px on phones; range pills could be a radio group; Advanced phone toolbar wraps raggedly (Greek "Σήματα στο γράφημα" breaks); 1024–1279 price and read cards end ~45px apart; Advanced feed dates lack a year.
7. Finish with **`/impeccable polish`**, then **`/impeccable critique`**.

## Session 11: fixes from critique #10 (decided 2026-12-06)

**Status (2026-12-06): done.** Committed as 0252933 (the user approved the Greek as written), polish as 0f4a865 (no defects beyond one duplicated comment). Critique #11 scored 30/40 (trend 28 → 30 → 30); detector, URL scans and overlay clean on 10 views; no mechanical defects. P1: strip glyphs still green/red beside a "little" headline. Report: `.impeccable/critique/2026-12-05T22-48-00Z__src-app-tsx.md`. Session 12 not yet decided. Checks pass (tsc, eslint, `npm run check`, `impeccable detect` 0 findings, build); screenshots checked at 1440 and 390, EN/EL, light/dark, and the phone "Chart options" sheet opened and handed off to Compare. Choices made: the chart record line uses `overview.chartRecord` (too-few case included) over all loaded data, like the cards; `record.explain` dropped "5 trading days later" so `record.period` says it once; `lastChange` takes `now.onLast`; `common.ago` stale now says "N trading days before the last day of data"; on phones Export shares a row with the Indicators and Chart options buttons (one generic `Sheet` in `AdvancedTab.tsx`); the legend's up/down entries wrap as a pair; Price range sub is "Avg $X · over this range"; hit-rate label "5-day hit rate of the indicators on"; Signals read card no longer stretches (`lg:items-start`); phone strip gaps 6px, tile padding 2px, count gaps 1px. Next: Greek corrections, commit, then step 7 (polish + critique #11). Critique #10 scored 30/40 (trend … → 28 → 30). Detector 0 findings; overlay clean on 9 views; no mechanical defects. Full report: `.impeccable/critique/2026-12-05T22-18-15Z__src-app-tsx.md`.

**Decisions by the user:** all five priority issues plus the minor notes. "About the same" records get their signal count back. Strip circles go grey (`surface-2`) for every day; only the ▲/▼ glyph keeps `up`/`down`, and its size still shows strength (replaces Session 10's pale tints; key included). New Greek text goes to the user for review before the commit.

1. **`/impeccable clarify`** (P1): inside-band record line reads "About the same as usual · Right 48% · 52 signals · normal odds 50%" on cards (`IndicatorCard.tsx`) and the Signals table (`SignalsTab.tsx`).
2. **`/impeccable quieter`** (P2): strip discs and key discs on `surface-2`, coloured glyph only (`SignalsTab.tsx` `UP`/`DOWN`/`TILE`); update DESIGN.md's strip section and the Secondary colours line.
3. **`/impeccable clarify`** (P2): one 13px `ink-3` line under the Overview chart legend with the selected indicator's record, e.g. "SMA 20's past signals: right 48% of 52, normal odds 50%: about the same" (`OverviewTab.tsx`; too-few case too).
4. **`/impeccable adapt`** (P2): phone Advanced: move the Signals toggle, "Signals on chart" box and Compare into a "Chart options" sheet (reuse `IndicatorSheet` in `AdvancedTab.tsx`); keep range, chart type and Export inline.
5. **`/impeccable clarify`** (P3): records intro says "5 trading days later" once (`record.explain` + `record.period`); "split since <last day>" becomes "and was split on the last day of data" when `since` is the last row (`read.lastChange`); smoother "N trading days before the data ends" (`common.ago`).
6. **Minor notes:** 390 last strip tile's counts touch the accent ring; Signals 1440 read card ~70px empty at the bottom; 390 EL legend "Καθοδικό σήμα" wraps alone; Advanced "Price range" lacks currency/range context; Advanced hit-rate label should say it pools only the indicators that are on.
7. Finish with **`/impeccable polish`**, then **`/impeccable critique`**.

## Session 12: fixes from critique #11 (decided 2026-12-06)

**Status: not started.** Critique #11 scored 30/40 (trend 28 → 30 → 30). Full report: `.impeccable/critique/2026-12-05T22-48-00Z__src-app-tsx.md`.

**Decisions by the user:** keep the strip as decided in Session 11 (grey discs, coloured glyphs; critique #11's P1 declined, so don't re-raise it). Fix all four other priority issues plus the minor notes. Merge the two phone Advanced sheets into one "Chart setup" sheet. New Greek text, including the new term for "the read", goes to the user for review before the commit.

1. **`/impeccable clarify`** (P2): chart record line reads "Past SMA 20 signals: about the same as usual (right 48% of 102 signals; normal odds 50%)" and shows only below 1280px, where the selected card is out of view (`overview.chartRecord`, `OverviewTab.tsx`).
2. **`/impeccable adapt`** (P2): phone Advanced has one "Chart setup" sheet with sections for indicators, signals on chart and Compare; Export goes last in the row; the Signals toggle gets a visible one-line caption (`t.advanced.legend.signals`) (`AdvancedTab.tsx`).
3. **`/impeccable distill`** (P2): fewer notes above the first Overview card. Put the bar key inside the card that has a bar, or rely on its ⓘ, and merge the period line into the noise note (`OverviewTab.tsx`; Signals has the same stack).
4. **`/impeccable clarify`** (P3): one Greek term for "the read" (now «εικόνα», which the price card also uses for "today's picture") across the read, strip and lastChange strings in `el.ts`. Propose options to the user.
5. **Minor notes:** "Shown on chart" chip wraps under the record line on desktop (should sit to its right); Signals 1440 read card ends ~50px above the strip card; Envelopes chip shares Compare's pink; Advanced hit-rate tile could show the chance range ("chance alone gives 37–61%"); Signals toggle purpose only in `title` (screen readers).
6. Finish with **`/impeccable polish`**, then **`/impeccable critique`**.

## Working notes

- **Port 5173 may be another project's dev server** (LedgerPro CRM, `C:\Users\User\Desktop\temp crm`). Check the page title is "MarketMind" before testing; start MarketMind on 5174 if 5173 is taken.

- **Never open or print `.env`.** It holds the user's Twelve Data key. Git ignores it. The app reads the key through `VITE_TWELVE_DATA_API_KEY`.
- **Mask the key in test logs.** Twelve Data request URLs contain `apikey=…`, so any test that logs URLs or errors must replace that value.
- **Free Twelve Data plan limits:**
  - 8 calls a minute and 800 a day. Space live tests out (about 9 seconds between data loads).
  - US stocks only. European exchanges return a "plan" error, which the app explains.
- **Never publish a build made with `.env`.** `VITE_` values are compiled into the JavaScript, so anyone could read the key. A public site must let each visitor enter their own key in the dialog.
- **Test data:** earlier sessions used real AAPL CSVs in a temporary scratchpad that will not exist in a new session. Use the bundled sample from Batch 1, or ask the user for an Investing.com export.
- **Verification:** headless Chrome over CDP, with Node 25's built-in WebSocket.
  - For full-page screenshots, grow the viewport to the page height and wait about 1s before capturing.
  - Do not use `captureBeyondViewport`: it catches Recharts mid-relayout and shows tiny charts.
  - Return booleans from `Runtime.evaluate`, not DOM nodes.
- **Checks before every commit:** `npx tsc -b`, `npx eslint src scripts`, `npm run check`, and `impeccable detect --json src index.html`. All four are clean as of commit 5af6ba8, and `npm run build` works.
- **Commit trailer:** `Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>`.
- **Commit messages:** write them to a file and use `git commit -F <file>`. PowerShell mangles quotes in inline `-m` messages.
- **Branch:** `critique-fixes`, 20 commits ahead of `main` as of the Session 6 plan, not pushed. Merge or push only when the user asks.
- **Leave out of commits:** `.impeccable/review/` holds untracked review screenshots from the rebuild.

## Known gotchas

- **Don't set `initialDimension` on Recharts' `ResponsiveContainer`.** It was tried to silence a warning and made charts render at about a third of their size on first load. It was reverted.
- **The "width(-1) and height(-1) of chart" console warning is harmless.** It is Recharts' first-render warning and was already present on `main`. Don't chase it.
- **Signal reasons are English source strings.** `utils/analysis.ts` emits reasons such as "BB: Touched lower band, closed inside". The Greek translations in `el.ts` are keyed by those exact strings, and some code matches on them (`describe.ts` for Bollinger, the PMO filter in `App.tsx`). Change a reason string only together with both.
- **Indicator maths and signal rules must not change.** A refactor was verified by comparing CSV exports byte for byte before and after. Repeat that check if `analysis.ts` is touched.

## Optional backlog (not in the batches; ask the user first)

- **Advanced line colours.** Some series share a colour. Envelopes and PPO use the same pink as the comparison line (`Dashboard/seriesStyle.ts`), and WMA, EMA, PMO, ROC and OBV use hues outside their family.
- **Finish-review ideas from the rebuild:**
  - dragging across the chart to update the big price
  - one deliberate animation moment
  - company logos in the price card
- **DESIGN.md gaps.** Glyph sizes (the 9px and 11px ▲▼◆) and the 11px `/` key hint are not in the type ramp, so the detector reports them as advisories.
- **Publishing online** (e.g. Vercel), following the key warning above.
