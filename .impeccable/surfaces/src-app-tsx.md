---
version: 1
slug: "src-app-tsx"
primary_target: "src/App.tsx"
related_targets: []
---

# MarketMind app surface brief

**Scope:** the whole MarketMind app (`src/App.tsx` and its components). Mode: Operate. A working tool people use, not a page that persuades.

**Audience and job:** a beginner on a phone or laptop either learns how the market works or checks one stock before deciding whether to act. An experienced user, up to a broker, finds depth under Advanced without the first screen changing.

**Content and constraints:**
- Plan and decisions: `docs/superpowers/specs/2026-12-24-beginner-academy-design.md`; product truth: PRODUCT.md.
- Sources: Twelve Data, Investing.com CSV files and the bundled sample. Learn needs none of them.
- Everything in English and Greek; light and dark follow the device; WCAG 2.1 AA.
- Indicator maths, signal rules and signal reason strings are unchanged. The app describes, it never forecasts or advises.

**Unresolved:** final Greek wording, which the user will review (`docs/greek-review-interface.md`).

## Direction contract

THESIS: a stock read like a medical lab results sheet: every reading is printed against its own usual range, so a newcomer and a broker read the same page. It refuses the grid of same-size indicator cards and the neon trading terminal.

OWN-WORLD: petrol menu, pale petrol-grey ground, white sheets with 8 to 10px corners and hairline rows; one shaded band per reading with an ink marker; amber only for "outside its usual range" and for numbered pins; green and red only for direction, always with ▲ ▼. Source Sans 3, tabular figures, 17px body. No pills, glow, glass or gradients.

STORY: the visitor picks a door (learn, or look at a stock), sees the price with up to three explained pins, reads one plain sentence, then sees which readings are unusual for this stock and opens any of them for its meaning and track record. They decide for themselves.

FIRST VIEWPORT (Stock, 1440): 232px petrol menu at the left (Learn, Stock, Signals, Advanced; then list, language, key, import). Search on top of the page. A wide white sheet with name, 46px price and the pinned chart; beside it a 400px sheet with the summary headline and the pins' sentences; the results table starts right under them, full width, six rows: reading, now, bar on its usual range, what it says. Phone: the same order in one column with a four-item petrol bar at the bottom. The signature interaction: a row opens in place to its explanation, track record and "show on chart".

FORM: IMPECCABLE'S PICK card, chosen by the user on the decision page, with the numbered pins of the assigned card folded in. seed:5514483ca959f0a6. Locked sketch: `.impeccable/mocks/decision/model-pick.html`; pins: `.impeccable/mocks/decision/assigned.html`.

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance.
