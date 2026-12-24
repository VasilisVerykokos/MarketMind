// Self-check for the lessons' pictures, their saved progress and the word search. Run: npm run check
import assert from 'node:assert/strict';
import * as m from '../src/learn/visualMath.ts';
import { VISUAL_TEXT } from '../src/learn/visualText.ts';
import { nextUp, parseProgress } from '../src/learn/progress.ts';
import { plain } from '../src/learn/search.ts';

const near = (a: number, b: number, what: string, off = 1e-9) => assert.ok(Math.abs(a - b) <= off, `${what}: ${a} is not ${b}`);

// Slices: 10 of 1,000 is 1%, as in lesson 1
near(m.slice(10, 1000, 8000).part, 0.01, 'part of the company');
near(m.slice(10, 1000, 8000).profit, 80, 'part of the profit');

// Buyers push up, sellers push down, level sides leave the price where it is
assert.ok(m.nextPrice(20, 7, 5) > 20 && m.nextPrice(20, 5, 7) < 20);
assert.equal(m.nextPrice(20, 6, 6), 20);

// Index: weights by size add up to 1, and one big riser can lift it while most fall
const idx = m.indexMove([{ size: 600, change: 5 }, { size: 250, change: -2 }, { size: 100, change: -2 }, { size: 50, change: -2 }]);
near(idx.weights.reduce((a, b) => a + b), 1, 'weights');
near(idx.change, 0.6 * 5 - 0.4 * 2, 'index move');
assert.equal(m.indexMove([]).change, 0, 'an empty index stands still');

// Time: fewer of the 20 outcomes end below the start with more years, but never none
const below = (years: number) => m.outcomes(1000, years).filter(v => v < 1000).length;
for (let y = 2; y <= 20; y++) assert.ok(below(y) <= below(y - 1), `year ${y} has no more losing outcomes than year ${y - 1}`);
assert.ok(below(1) >= 7 && below(20) >= 1, 'a loss stays possible after 20 years');

near(m.belowPeak([100, 200, 150]), -25, 'below the highest point');
assert.equal(m.belowPeak([100, 120]), 0);

// The loss from one failure, as lesson 7 says: 1,000 / 200 / 50
assert.deepEqual([1, 5, 20].map(n => 1000 - m.leftAfterOneFails(1000, n)), [1000, 200, 50]);

// Fees: the SEC's published example, quoted in lesson 8
near(m.withFee(100000, 4, 0.25, 20)[20], 208000, 'SEC example, 0.25%', 600);
near(m.withFee(100000, 4, 1, 20)[20], 179000, 'SEC example, 1%', 600);
assert.equal(m.withFee(1000, 4, 1, 5).length, 6);

// Orders
const jump = [50, 49, 45, 38, 39];
assert.deepEqual(m.fillOrder('market', 0, jump), { at: 0, price: 50 });
assert.deepEqual(m.fillOrder('limit', 45, jump), { at: 2, price: 45 });
assert.deepEqual(m.fillOrder('stop', 42, jump), { at: 3, price: 38 }, 'a stop fills at the price after the jump, not at its level');
assert.equal(m.fillOrder('limit', 30, jump), null, 'a limit the price never reaches');

const { calm, jump: gap } = m.ORDER_DAYS;
assert.equal(calm.length, gap.length);
assert.equal(m.fillOrder('limit', 47, calm), null, 'the ordinary day never reaches a limit of 47');
assert.ok(m.fillOrder('stop', 48, gap)!.price < 45, 'the other day jumps past a stop of 48');

// The chart to explore falls over its last month and rises over its year
const yearRows = m.sampleYear(), monthRows = yearRows.slice(-m.MONTH_DAYS);
const rise = (rows: { price: number }[]) => rows[rows.length - 1].price - rows[0].price;
assert.ok(rise(yearRows) > 5 && rise(monthRows) < -3, `year ${rise(yearRows)}, month ${rise(monthRows)}`);
assert.equal(yearRows[yearRows.length - 1].date, '2026-11-30');

// P/E: lesson 12's example (€20 a share, 10 million shares, €1 profit a share), and none for a loss
assert.deepEqual(m.valuation(20, 10, 10), { marketValue: 200, pe: 20 });
assert.equal(m.valuation(20, 10, 0).pe, null);
assert.equal(m.valuation(20, 10, -5).pe, null);

// RSI comes from the app's own calculation
const days = (up: number) => Array.from({ length: 14 }, (_, i) => i < up);
near(m.rsiOf(days(7)), 50, 'as many days up as down');
assert.ok(m.rsiOf(days(10)) > 70 && m.rsiOf(days(4)) < 30 && m.rsiOf(days(9)) < 70);
assert.ok(m.rsiOf(days(14)) > 99 && m.rsiOf(days(0)) === 0);

// Averages: every length turns after the price, a longer one later, a shorter one more often
const price = m.turningPrice(), shown = price.slice(m.TURN_LEAD);
const late = (n: number) => m.peakAt(m.smooth(price, n)) - m.peakAt(shown);
for (let n = 5; n <= 50; n++) assert.ok(late(n) > 0, `the ${n}-day average turns after the price (${late(n)})`);
assert.ok(late(50) > late(20) && late(20) > late(5));
assert.ok(m.turns(m.smooth(price, 5)) > m.turns(m.smooth(price, 50)));

// Bands: wilder prices, wider bands, and some closes outside at every setting
const width = (w: number) => { const b = m.bandsFor(w); return b.upper[59] - b.lower[59]; };
for (let w = 1; w <= 5; w++) {
    assert.ok(m.bandsFor(w).outside.length > 0, `some days close outside at ${w}`);
    if (w > 1) assert.ok(width(w) > width(w - 1));
}

// Coins: lesson 18 says 6 to 14 heads happens in about 96 of 100 rounds
near(m.coinChance(20, 0, 20), 1, 'all rounds');
assert.equal(Math.round(m.coinChance(20, 6, 14) * 100), 96);

// Busy trading: no trades costs nothing; each one costs its share
near(m.busyTrader(10000, 5, 0, 0.5, 5)[5], 10000 * 1.05 ** 5, 'no trades');
near(m.busyTrader(10000, 0, 2, 1, 1)[1], 10000 * 0.99 ** 2, 'two trades at 1%');

// Texts: both languages, and the same {numbers} in each
const checkText = (v: unknown, path: string): void => {
    if (!v || typeof v !== 'object') throw new Error(`${path} is not a text`);
    if ('en' in v && 'el' in v) {
        const { en, el } = v as { en: string; el: string };
        assert.ok(en.trim() && el.trim(), `${path} is empty`);
        const holes = (s: string) => [...new Set(s.match(/\{\w+\}/g) ?? [])].sort();
        assert.deepEqual(holes(el), holes(en), `${path}: both languages use the same {numbers}`);
        return;
    }
    for (const [k, inner] of Object.entries(v)) checkText(inner, `${path}.${k}`);
};
checkText(VISUAL_TEXT, 'visualText');

// Saved progress is checked on read
const none = { done: [], last: null, step: 0 };
for (const bad of [null, '', 'x{', '[]', '3', '{"done":"all","last":7,"step":-1}']) assert.deepEqual(parseProgress(bad), none, `${bad}`);
assert.deepEqual(parseProgress('{"done":["a","a",5,"<b>"],"last":"b","step":2}'), { done: ['a'], last: 'b', step: 2 });

// The lesson to continue with
const ids = ['a', 'b', 'c'];
assert.equal(nextUp(ids, none), 'a');
assert.equal(nextUp(ids, { done: [], last: 'b', step: 1 }), 'b', 'the open, unfinished lesson');
assert.equal(nextUp(ids, { done: ['b'], last: 'b', step: 0 }), 'c', 'the one after a finished lesson');
assert.equal(nextUp(ids, { done: ['b', 'c'], last: 'c', step: 0 }), 'a', 'one skipped earlier');
assert.equal(nextUp(ids, { done: ids, last: 'c', step: 0 }), null);

// Search ignores accents, capitals and the final sigma
assert.equal(plain('Μετοχή'), plain('ΜΕΤΟΧΗ'));
assert.equal(plain('Κίνδυνος'), plain('κινδυνοσ'));

console.log('check-visuals: all assertions passed');
