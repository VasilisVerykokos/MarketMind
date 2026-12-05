// Self-check for the read rules and calendar ranges. Run: npm run check
import assert from 'node:assert/strict';
import { stanceAt, readAt, labelFor, trackRecord, scoreSignals, verdictFor, chanceBand, evidenceFor, strengthFor, directionChanges, directionChangeDays, lastDirectionChange, noiseLeans, STANCE_WINDOW } from '../src/utils/read.ts';
import { rangeStart, sliceByRange, rangeAvailable, staleFor } from '../src/utils/dateRange.ts';
import { niceScale, monthTicks } from '../src/utils/chartScale.ts';
import { rankListings } from '../src/utils/listings.ts';
import type { SignalEvent } from '../src/types/index.ts';

const sig = (index: number, type: 'Buy' | 'Sell', indicator: SignalEvent['indicator'], price = 100): SignalEvent =>
    ({ index, date: `d${index}`, price, type, reason: 'test', indicator });

// Stance: latest signal inside the window wins; outside the window is neutral
const signals = [sig(0, 'Buy', 'rsi'), sig(5, 'Sell', 'rsi'), sig(3, 'Buy', 'sma')];
assert.equal(stanceAt(signals, 'rsi', 6).stance, 'sell');
assert.equal(stanceAt(signals, 'rsi', 6).sessionsAgo, 1);
assert.equal(stanceAt(signals, 'rsi', 4).stance, 'buy');
assert.equal(stanceAt(signals, 'sma', 3 + STANCE_WINDOW - 1).stance, 'buy', 'last day inside the window');
assert.equal(stanceAt(signals, 'sma', 3 + STANCE_WINDOW).stance, 'neutral', 'first day outside the window');
assert.equal(stanceAt(signals, 'macd', 6).stance, 'neutral');
assert.equal(stanceAt(signals, 'rsi', 2).sessionsAgo, 2);
// Future signals never count
assert.equal(stanceAt([sig(9, 'Buy', 'obv')], 'obv', 8).stance, 'neutral');

// Labels
assert.equal(labelFor(0, 0), 'quiet');
assert.equal(labelFor(4, 2), 'strongBullish');
assert.equal(labelFor(2, 4), 'strongBearish');
assert.equal(labelFor(3, 1), 'leanBullish');
assert.equal(labelFor(1, 2), 'leanBearish');
assert.equal(labelFor(3, 3), 'mixed');
assert.equal(labelFor(1, 1), 'mixed');

const ud = (up: number, down: number) => ({ up, down });
assert.equal(directionChanges([ud(4, 1), ud(3, 3), ud(1, 4), ud(0, 0), ud(1, 2), ud(2, 1)]), 2, 'up → (tie) → down → (quiet) → down → up');
assert.equal(directionChanges([ud(0, 0), ud(3, 3)]), 0);
assert.deepEqual(directionChangeDays([ud(4, 1), ud(3, 3), ud(1, 4), ud(0, 0), ud(1, 2), ud(2, 1)]), [2, 5], 'the change lands on the first day of the new direction');

// Last change: sma up from day 0, then rsi + macd down from day 20 (sma's up runs out after day 9)
const flips = [sig(0, 'Buy', 'sma'), sig(20, 'Sell', 'rsi'), sig(20, 'Sell', 'macd')];
assert.deepEqual(lastDirectionChange(flips, 25), { index: 20, dir: 'down', since: null }, 'still down: no "since"');
assert.deepEqual(lastDirectionChange(flips, 31), { index: 20, dir: 'down', since: 30 }, 'the down signals run out on day 30: quiet since then');
const splitLater = [...flips, sig(25, 'Buy', 'obv'), sig(25, 'Buy', 'stochastic')];
assert.deepEqual(lastDirectionChange(splitLater, 27), { index: 20, dir: 'down', since: 25 }, 'turned down on 20, split since 25');
assert.equal(lastDirectionChange(flips, 15), null, 'quiet days after an up run are not a change');
assert.equal(lastDirectionChange([sig(0, 'Buy', 'sma'), sig(300, 'Sell', 'sma')], 305), null, 'the up run is outside the lookback');

const read = readAt([sig(1, 'Buy', 'sma'), sig(1, 'Buy', 'macd'), sig(2, 'Sell', 'rsi'), sig(2, 'Buy', 'wma')], 3);
assert.deepEqual([read.up, read.down, read.neutral, read.label], [2, 1, 3, 'leanBullish'], 'non-core indicators are ignored');

// Track record: rows rise 1 per day, so every 5-day window rises
const rows = Array.from({ length: 20 }, (_, i) => ({ price: 100 + i }));
const rec = trackRecord(rows, [sig(0, 'Buy', 'sma', 100), sig(2, 'Sell', 'sma', 102), sig(17, 'Buy', 'sma', 117)], 'sma');
assert.equal(rec.scored, 2, 'signals without 5 later days are not scored');
assert.equal(rec.hits, 1, 'the buy was right, the sell was wrong');
assert.equal(rec.baseline, 0.5, 'buy baseline 1 (always rose), sell baseline 0 (never fell)');
assert.equal(rec.enough, false);
assert.equal(trackRecord(rows, [], 'sma').baseline, null);
assert.equal(scoreSignals(rows, [sig(0, 'Buy', 'sma'), sig(1, 'Buy', 'rsi')]).scored, 2, 'scoreSignals scores every indicator');

// Verdict: the "about the same" band shrinks as signals add up (±1.96·√(p(1−p)/n))
assert.equal(verdictFor(0.42, 0.49, 45), 'same', 'the critique case: 7 points under on 45 signals is within chance (band ≈ 14.6)');
assert.equal(verdictFor(0.56, 0.50, 100), 'same', 'band 9.8 at n = 100');
assert.equal(verdictFor(0.60, 0.50, 100), 'better');
assert.equal(verdictFor(0.40, 0.50, 100), 'worse');
assert.equal(verdictFor(0.53, 0.50, 2000), 'better', 'band 2.2 at n = 2000');
assert.equal(verdictFor(0.52, 0.50, 2000), 'same');
assert.equal(verdictFor(0.9, 1, 10), 'worse', 'a 100% baseline has no band');
assert.ok(Math.abs(chanceBand(0.5, 100) - 0.098) < 1e-9, 'the record bar shades the same band verdictFor uses');

// Evidence pools only the indicators pointing today that have enough signals
const mkRec = (hits: number, scored: number, baseline: number) => ({ hits, scored, baseline, enough: scored >= 5 });
const records = { sma: mkRec(6, 10, 0.5), macd: mkRec(2, 10, 0.5), rsi: mkRec(1, 3, 0.5), stochastic: mkRec(9, 10, 0.5), bollinger: mkRec(0, 0, 0.5), obv: mkRec(5, 10, 0.5) };
const pointing = readAt([sig(1, 'Buy', 'sma'), sig(1, 'Sell', 'macd'), sig(1, 'Buy', 'rsi')], 2);
const ev = evidenceFor(pointing, records);
assert.ok(ev && ev.verdict === 'same' && Math.abs(ev.hit - 0.4) < 1e-9, 'sma 6/10 + macd 2/10 pooled = 40%, within ±21.9 on 20 signals; rsi has too few');
assert.ok(ev.verdict !== 'tooFew' && ev.pooled === 2 && ev.pointing === 3 && !ev.differsFromCards, 'both cards also read "same"');
const many = { ...records, sma: mkRec(40, 100, 0.5), macd: mkRec(40, 100, 0.5) };
assert.equal(evidenceFor(pointing, many)?.verdict, 'worse', 'the same 40% pooled over 200 signals is outside ±6.9');
const near = { ...records, sma: mkRec(42, 100, 0.5), macd: mkRec(42, 100, 0.5) };
const evNear = evidenceFor(pointing, near);
assert.ok(evNear && evNear.verdict === 'worse' && evNear.differsFromCards, '42% is "same" on each card (±9.8) but "worse" pooled over 200 (±6.9)');
assert.deepEqual(evidenceFor(readAt([sig(1, 'Buy', 'rsi')], 2), records), { verdict: 'tooFew', pointing: 1 });
assert.equal(evidenceFor(readAt([], 2), records), null, 'nothing pointing, nothing to judge');
// sma 6/10 and macd 2/10 are "same" and lean; rsi leans with too few signals; neutral cards never count
assert.deepEqual(noiseLeans(pointing, records), { n: 2, up: 1, down: 1, leaning: 3 }, 'sma up and macd down: a split, not "one way"');
assert.equal(noiseLeans(pointing, { ...records, sma: mkRec(10, 10, 0.5), macd: mkRec(10, 10, 0.5) }).n, 0, 'both beat chance');
assert.deepEqual(noiseLeans(pointing, { ...records, sma: mkRec(10, 10, 0.5), macd: mkRec(0, 10, 0.5) }), { n: 1, up: 0, down: 1, leaning: 3 }, '"worse" counts as noise too');

// Strength: the headline's first line
assert.equal(strengthFor(readAt([], 2), null), 'quiet');
assert.equal(strengthFor(pointing, ev), 'little', '"same" pooled says little');
assert.equal(strengthFor(pointing, evidenceFor(pointing, many)), 'little', '"worse" says little too, not "do the opposite"');
const strong = { ...records, sma: mkRec(70, 100, 0.5), macd: mkRec(70, 100, 0.5) };
assert.equal(strengthFor(pointing, evidenceFor(pointing, strong)), 'some');
const onlyRsi = readAt([sig(1, 'Buy', 'rsi')], 2);
assert.equal(strengthFor(onlyRsi, evidenceFor(onlyRsi, records)), 'tooFew');
const split = readAt([sig(1, 'Buy', 'sma'), sig(1, 'Sell', 'macd')], 2);
assert.equal(strengthFor(split, evidenceFor(split, strong)), 'little', 'a split read says little even on good records');

// Calendar ranges: month arithmetic clamps to month end
const d = (s: string) => new Date(s + 'T00:00:00');
assert.equal(rangeStart(d('2024-03-31'), '1M')!.toDateString(), d('2024-02-29').toDateString());
assert.equal(rangeStart(d('2024-11-06'), '1Y')!.toDateString(), d('2023-11-06').toDateString());
assert.equal(rangeStart(d('2024-11-06'), 'all'), null);

const daily = Array.from({ length: 400 }, (_, i) => {
    const day = d('2023-01-01');
    day.setDate(day.getDate() + i);
    return { date: day.toISOString() };
});
const lastMonth = sliceByRange(daily, '1M');
assert.ok(lastMonth.length >= 28 && lastMonth.length <= 32, `1M keeps about a month of calendar days (${lastMonth.length})`);
assert.equal(sliceByRange(daily, 'all').length, 400);
assert.equal(rangeAvailable(daily, '1Y'), true);
assert.equal(rangeAvailable(daily.slice(-300), '1Y'), false);
assert.equal(rangeAvailable([], 'all'), false);

// Stale data: Friday's close is still current on Tuesday, not a week later
const friday = d('2026-11-06').toISOString();
assert.equal(staleFor(friday, d('2026-11-10').getTime()), null);
assert.equal(staleFor(friday, d('2026-11-13').getTime()), 7);

// Axis scale: tight round bounds, whole-number labels when the step is whole
const sc = niceScale(240, 355);
assert.deepEqual(sc.domain, [225, 375], `domain ${sc.domain}`);
assert.equal(sc.digits, 0);
assert.equal(niceScale(0.12, 0.31).digits, 2);
assert.equal(niceScale(10, 20).digits, 0);

// Month ticks: first bar of each whole month, every 2 months over a year, aligned to Jan/Mar/May…
const days = Array.from({ length: 380 }, (_, i) => ({ date: new Date(2025, 10, 10 + i).toISOString() }));
const mt = monthTicks(days).map(d => new Date(d));
assert.ok(mt.length <= 6 && mt.length >= 5, `month ticks: ${mt.length}`);
assert.ok(mt.every(d => d.getDate() === 1 && d.getMonth() % 2 === 0), 'ticks on month starts, every 2 months');
// A month start right after the first bar is dropped so its label is not cut off at the edge
assert.equal(monthTicks(days.slice(45)).some(d => new Date(d).getMonth() === 0 && new Date(d).getFullYear() === 2026), false);

// Search ranking: US common stock, then other US listings, then other exchanges; order kept within each
const listing = (symbol: string, country: string, instrument_type: string) =>
    ({ symbol, country, instrument_type, instrument_name: '', exchange: '', mic_code: '', exchange_timezone: '', currency: '' });
const ranked = rankListings([
    listing('AAPL', 'Mexico', 'Common Stock'), listing('AAPD', 'United States', 'ETF'),
    listing('AAPL', 'United States', 'Common Stock'), listing('APC', 'Germany', 'Common Stock'), listing('AAPB', 'United States', 'ETF'),
]);
assert.deepEqual(ranked.map(r => `${r.symbol}/${r.country[0]}`), ['AAPL/U', 'AAPD/U', 'AAPB/U', 'AAPL/M', 'APC/G']);

console.log('check-read: all assertions passed');
