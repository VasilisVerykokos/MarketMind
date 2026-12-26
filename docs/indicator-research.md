# Indicator research: how accurate are MarketMind's signals?

November 2026. This document is the source for the app's "How this works" text and for the choice of the six core indicators.

## Method

- **Data:** daily prices for 17 stocks over 10 years (Nov 2016 – Nov 2026), from Yahoo Finance's public chart endpoint.
  - US: SPY, AAPL, MSFT, AMZN, NVDA, TSLA, JPM, XOM, JNJ, KO, PFE, INTC, BA, DIS.
  - Athens: ETE, PPC, EUROB.
- **Signals:** produced by the app's own code. Each file was loaded into MarketMind with all indicators on and taken from the app's CSV export. That gives about 101,000 signals, using the "leave the zone" rule for RSI, Stochastic and %R.
- **Score:** a signal counts as "right" if the close 5, 10 or 20 trading days later moved the signalled way. The **edge** is the hit rate minus that stock's own baseline odds: the share of all days on which the stock moved that way over the same horizon. In a rising market about 54% of 5-day periods go up anyway, so a buy signal that is right 54% of the time adds nothing.
- **Limits:**
  - The 17 stocks still trade today, so companies that disappeared are not included.
  - Trading costs are ignored.
  - Signals overlap in time, which makes significance scores look stronger than they are.

## Results (edge in percentage points vs. the stock's baseline)

| Indicator | 5-day | 10-day | 20-day | Beat baseline (5-day) |
|---|---|---|---|---|
| Bollinger | +0.3 | +0.1 | +0.2 | 8 of 17 |
| WMA 20 | +0.3 | +0.6 | +0.1 | 8 of 17 |
| MACD | +0.2 | −0.3 | +0.2 | 10 of 17 |
| EMA 12 | +0.2 | +0.5 | −0.3 | 8 of 17 |
| Envelopes | +0.1 | +0.3 | −0.4 | 9 of 17 |
| ROC 12 | −0.1 | 0.0 | +0.4 | 10 of 17 |
| SMA 20 | −0.2 | +0.5 | +0.2 | 7 of 17 |
| OBV | −0.2 | −0.2 | −0.5 | 9 of 17 |
| PPO | −0.4 | −0.3 | +0.1 | 8 of 17 |
| RSI 14 | −0.6 | −1.5 | +0.2 | 6 of 17 |
| PMO | −0.8 | +0.2 | +0.3 | 7 of 17 |
| Stochastic | −1.6 | −0.8 | +0.7 | 6 of 17 |
| Williams %R | −1.6 | −0.8 | +0.7 | 6 of 17 |

## Findings

1. **No reliable edge.** Every indicator lands within about 2 percentage points of its baseline. None beats the baseline in a clear majority of stocks, and none holds up in both halves of the decade.
2. **No single rule stands out either.** "PPO crossed above 0 → Buy" looked best: +3.9 points at 20 days, in 13 of 17 stocks. With about 90 rule-and-horizon combinations tested, a few will look this good by chance alone. "Bollinger broke below lower band → Sell" was wrong more often than chance at 20 days.
3. **Duplicates.**
   - Stochastic %K and Williams %R produced identical signals: at these settings they are the same calculation, flipped.
   - PPO is MACD expressed as a percentage.
   - SMA, WMA and EMA all measure the same thing.
4. **Consistent with the literature.** Park & Irwin (2007) find technical rules profitable mostly in futures and currency markets, not stock markets, with data snooping among the problems in the positive studies. Sullivan, Timmermann & White (1999) built the standard correction for data snooping.

## What this means for the product

- **Choosing the core six.** No accuracy ranking survives testing, so the six core indicators are chosen to avoid duplicates and to be easy to explain: SMA 20 and MACD (trend), RSI 14 and Stochastic (momentum), Bollinger (volatility), OBV (volume).
- **The overall read describes; it does not forecast.** It says what the indicators show today and states that indicators describe the past.
- **Every track record carries its baseline.** Show the hit rate next to the stock's normal odds, e.g. "Right 7 of 12 · the stock rose in 54% of 5-day periods anyway".

## Sources

- Park, C.-H. & Irwin, S. H. (2007). What do we know about the profitability of technical analysis? *Journal of Economic Surveys* 21(4), 786–826.
- Park, C.-H. & Irwin, S. H. (2010). A reality check on technical trading rule profits in the U.S. futures markets. *Journal of Futures Markets* 30(7), 633–659.
- Sullivan, R., Timmermann, A. & White, H. (1999). Data-snooping, technical trading rule performance, and the bootstrap. *Journal of Finance* 54(5), 1647–1691.
