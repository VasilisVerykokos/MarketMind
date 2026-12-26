// Self-check for averages of averages: PMO, MACD and PPO. Run: npm run check
// Expected numbers are worked by hand; the sums are in the comments.
import assert from 'node:assert/strict';
import { calculatePMO, calculateMACD, calculatePPO } from '../src/utils/indicators.ts';

const nearAll = (actual: number[], expected: number[], what: string) => {
    assert.equal(actual.length, expected.length, `${what}: one value per day`);
    actual.forEach((v, i) => assert.ok(Object.is(v, expected[i]) || Math.abs(v - expected[i]) < 1e-9, `${what}, day ${i}: got ${v}, expected ${expected[i]}`));
};

// Day changes: 10%, 0, 20%, 0, 0. Every average spans 2 days, so a new value weighs 2/3 and the first is a plain mean.
// First smoothing, from day 2:  (10 + 0) / 2 = 5,  20 × 2/3 + 5/3 = 15,  15/3 = 5,  5/3
// Second smoothing, from day 3: (5 + 15) / 2 = 10,  5 × 2/3 + 10/3 = 20/3,  5/3 × 2/3 + 20/9 = 10/3;  PMO is ten times that
// Signal, from day 4:           (100 + 200/3) / 2 = 250/3,  100/3 × 2/3 + 250/9 = 50
const hand = calculatePMO([100, 110, 110, 132, 132, 132], 1, 2, 2, 2);
nearAll(hand.pmo, [NaN, NaN, NaN, 100, 200 / 3, 100 / 3], 'PMO');
nearAll(hand.signal, [NaN, NaN, NaN, NaN, 250 / 3, 50], 'PMO signal');

// Usual settings: empty only while the averages fill up, then a value every day
const prices = Array.from({ length: 200 }, (_, i) => 100 + 10 * Math.sin(i / 7) + i / 10);
const firstDay = (line: number[], what: string) => {
    const first = line.findIndex(v => !isNaN(v));
    assert.ok(first >= 0 && line.slice(first).every(Number.isFinite), `${what}: a value every day once it starts`);
    return first;
};
const [pmo, macd, ppo] = [calculatePMO(prices), calculateMACD(prices), calculatePPO(prices)];
assert.equal(firstDay(pmo.pmo, 'PMO'), 54, '1 + 34 + 19');
assert.equal(firstDay(pmo.signal, 'PMO signal'), 63, '54 + 9');
assert.equal(firstDay(macd.signalLine, 'MACD signal'), 33, '25 + 8');
assert.equal(firstDay(ppo.signal, 'PPO signal'), 33, '25 + 8');

// Too little history: no values, and still one entry per day
for (const days of [0, 1, 20, 40, 54]) {
    const short = calculatePMO(prices.slice(0, days));
    nearAll(short.pmo, Array(days).fill(NaN), `PMO of ${days} days`);
    nearAll(short.signal, Array(days).fill(NaN), `PMO signal of ${days} days`);
}

console.log('check-indicators: all assertions passed');
