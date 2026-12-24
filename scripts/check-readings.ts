// Self-check for the usual ranges and the chart pins. Run: npm run check
import assert from 'node:assert/strict';
import { readingFor, percentile, USUAL_DAYS, MIN_USUAL_VALUES, BAND_START, BAND_END } from '../src/utils/readings.ts';
import { findPins, biggestFall, longestAbove, MIN_STRETCH } from '../src/utils/pins.ts';
import type { IndicatorData, SignalEvent } from '../src/types/index.ts';

const row = (over: Partial<IndicatorData>): IndicatorData =>
    ({ date: '', originalDate: '', price: 100, open: 100, high: 100, low: 100, volume: 0, changePercent: 0, ...over });
const rsiRows = (values: number[]) => values.map(rsi => row({ rsi }));
const near = (a: number | null, b: number, what: string) => assert.ok(a !== null && Math.abs(a - b) < 1e-9, `${what}: ${a} is not ${b}`);

// Percentiles interpolate between neighbours
assert.equal(percentile([0, 10], 0.5), 5);
assert.equal(percentile([1, 2, 3, 4, 5], 0.1), 1.4);
assert.equal(percentile([7], 0.9), 7);

// 0..100 evenly: the usual range is 10 to 90 and the last value, 100, is above it
const even = Array.from({ length: 101 }, (_, i) => i);
const top = readingFor(rsiRows(even), 'rsi');
near(top.usual!.low, 10, 'low');
near(top.usual!.high, 90, 'high');
assert.equal(top.outside, 'above');
near(top.position, BAND_START + (90 / 80) * (BAND_END - BAND_START), 'just past the band');
// On the edge is inside; the middle of the range is the middle of the bar
const edge = readingFor(rsiRows([...even.slice(0, 90), 91, 92, 93, 94, 95, 96, 97, 98, 99, 100, 90]), 'rsi');
assert.equal(edge.outside, null, 'exactly at the 90th percentile is inside');
near(edge.position, BAND_END, 'edge of the band');
near(readingFor(rsiRows([...even.filter(v => v !== 50), 50]), 'rsi').position, 0.5, 'middle');
assert.equal(readingFor(rsiRows([...even].reverse()), 'rsi').outside, 'below');
// Far outside stays on the bar
assert.equal(readingFor(rsiRows([...even, 5000]), 'rsi').position, 0.98);

// Only the last 252 days count: an old extreme does not widen the range
const old = readingFor(rsiRows([...Array(50).fill(1000), ...Array.from({ length: USUAL_DAYS }, (_, i) => 40 + (i % 20))]), 'rsi');
assert.ok(old.usual!.high < 60, `old values are out of the window (${old.usual!.high})`);
// Too little history, or no value today: no range and no position, but the value still shows
const few = readingFor(rsiRows(even.slice(0, MIN_USUAL_VALUES - 1)), 'rsi');
assert.deepEqual([few.value, few.usual, few.position, few.outside], [MIN_USUAL_VALUES - 2, null, null, null]);
assert.equal(readingFor(rsiRows([...even, NaN]), 'rsi').value, null);
assert.equal(readingFor([], 'rsi').value, null);
// A flat reading has no width: the marker sits in the middle, inside
const flat = readingFor(rsiRows(Array(100).fill(50)), 'rsi');
assert.deepEqual([flat.position, flat.outside], [0.5, null]);

// What each number means
near(readingFor([row({ price: 98, sma: 100 })], 'sma').value, -2, 'percent from the average');
near(readingFor([row({ price: 110, bollingerBands: { upper: 120, middle: 100, lower: 80 } })], 'bollinger').value, 0.75, '%B');
near(readingFor([100, 0, 0, 0, 0, 350].map(obv => row({ obv })), 'obv').value, 250, 'OBV change over 5 days');
assert.equal(readingFor([row({ obv: 5 })], 'obv').value, null, 'no value 5 days back');

// Pins: the fall is the deepest percent drop from an earlier high, not the largest single day
const prices = (p: number[], sma?: number) => p.map(price => ({ price, sma }));
assert.deepEqual(biggestFall(prices([100, 120, 90, 110, 200, 160])), { kind: 'fall', index: 2, from: 1, change: -25 });
assert.equal(biggestFall(prices([1, 2, 3])), null, 'a steady rise has no fall');
assert.equal(biggestFall([]), null);
// The longest run above the average, pinned at its highest close
const run = longestAbove(prices([9, 11, 12, 9, 11, 12, 15, 13, 11, 9], 10));
assert.deepEqual(run, { kind: 'above', index: 6, from: 4, to: 8, days: 5 });
assert.equal(longestAbove(prices(Array(MIN_STRETCH - 1).fill(11), 10)), null, 'too short');
assert.equal(longestAbove(prices(Array(MIN_STRETCH).fill(11), 10))?.index, 0, 'a run to the last day counts');
assert.equal(longestAbove(prices(Array(20).fill(11))), null, 'no average yet');

const sig = (index: number): SignalEvent => ({ index, date: '', price: 1, type: 'Buy', reason: 'test', indicator: 'sma' });
const pins = findPins(prices([9, 11, 12, 9, 11, 12, 15, 13, 11, 9], 10), [sig(1), sig(4)]);
assert.deepEqual(pins.map(p => [p.kind, p.index]), [['signal', 4], ['above', 6], ['fall', 9]], 'date order, latest signal only');
assert.deepEqual(findPins([], []), []);

console.log('check-readings: all assertions passed');
