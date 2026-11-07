// Writes public/sample-stock.csv: made-up daily prices in Investing.com's CSV format, for "Try with sample data".
// Synthetic on purpose, so no third-party price data is redistributed. Seeded, so every run writes the same file.
// Run: node scripts/make-sample.ts
import { writeFileSync } from 'node:fs';

const END = new Date(Date.UTC(2026, 10, 6)); // a Friday
const SESSIONS = 780; // about three years of weekdays

// mulberry32: small seeded PRNG
let seed = 20261107;
const rand = () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};
const normal = () => Math.sqrt(-2 * Math.log(1 - rand())) * Math.cos(2 * Math.PI * rand());

const dates: Date[] = [];
for (const d = new Date(END); dates.length < SESSIONS; d.setUTCDate(d.getUTCDate() - 1)) {
    if (d.getUTCDay() !== 0 && d.getUTCDay() !== 6) dates.unshift(new Date(d));
}

// A random walk whose drift changes every few months, so there are rises, falls and flat stretches
let close = 100;
let drift = 0;
const rows = dates.map((date, i) => {
    if (i % 60 === 0) drift = (rand() - 0.5) * 0.004;
    const prev = close;
    const ret = drift + normal() * 0.016;
    close = Math.max(5, prev * (1 + ret));
    const open = prev * (1 + normal() * 0.004);
    const high = Math.max(open, close) * (1 + Math.abs(normal()) * 0.006);
    const low = Math.min(open, close) * (1 - Math.abs(normal()) * 0.006);
    const volume = 18 + Math.abs(ret) * 600 + rand() * 8; // millions; busier on big moves
    return { date, open, high, low, close, volume, change: (close / prev - 1) * 100 };
});

const mdy = (d: Date) => `${String(d.getUTCMonth() + 1).padStart(2, '0')}/${String(d.getUTCDate()).padStart(2, '0')}/${d.getUTCFullYear()}`;
const lines = ['"Date","Price","Open","High","Low","Vol.","Change %"'];
for (const r of rows.reverse()) { // Investing.com lists the newest day first
    lines.push([mdy(r.date), r.close.toFixed(2), r.open.toFixed(2), r.high.toFixed(2), r.low.toFixed(2), `${r.volume.toFixed(2)}M`, `${r.change.toFixed(2)}%`]
        .map(v => `"${v}"`).join(','));
}
writeFileSync(new URL('../public/sample-stock.csv', import.meta.url), lines.join('\n') + '\n');
console.log(`make-sample: wrote ${rows.length} sessions ending ${mdy(END)}`);
