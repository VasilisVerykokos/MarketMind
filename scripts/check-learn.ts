// Self-check for the course texts and the word list. Run: npm run check
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { LESSONS } from '../src/learn/content/index.ts';
import { GLOSSARY } from '../src/learn/glossary.ts';
import { UNITS } from '../src/learn/types.ts';

const plan = readFileSync(new URL('../docs/superpowers/specs/2026-12-24-beginner-academy-design.md', import.meta.url), 'utf8');
/** [id, unit, visual] per lesson, read from the plan's course table so the two can't drift apart. */
const course = [...plan.matchAll(/^\| \d+ \| ([a-z-]+) \| ([a-z]+) \| .+ \| (\w+) \|$/gm)].map(m => m.slice(1));
assert.equal(course.length, 22, 'the course table in the plan lists 22 lessons');
assert.deepEqual(LESSONS.map(l => [l.id, l.unit, l.steps.find(s => s.visual)?.visual]), course, 'lessons follow the plan: ids, order, units and visuals');
assert.equal(new Set(LESSONS.map(l => l.id)).size, LESSONS.length, 'lesson ids are unique');
assert.deepEqual([...new Set(LESSONS.map(l => l.unit))], [...UNITS], 'units appear in order');

const words = new Set(GLOSSARY.map(g => g.id));
assert.equal(words.size, GLOSSARY.length, 'word ids are unique');

// Every text in both languages: not empty, and every marked word exists in the word list
const checkTexts = (value: unknown, path: string): void => {
    if (typeof value === 'string') {
        assert.ok(value.trim(), `${path} is empty`);
        for (const [, id] of value.matchAll(/\[\[([a-z0-9-]+)\|[^[\]|]+\]\]/g)) assert.ok(words.has(id), `${path} marks "${id}", which is not in the word list`);
        assert.ok(!/\[\[|\]\]/.test(value.replace(/\[\[[a-z0-9-]+\|[^[\]|]+\]\]/g, '')), `${path} has a broken [[id|words]] mark`);
    } else if (value && typeof value === 'object') {
        for (const [key, inner] of Object.entries(value)) checkTexts(inner, `${path}.${key}`);
    }
};
const marks = (text: string) => [...text.matchAll(/\[\[([a-z0-9-]+)\|/g)].map(m => m[1]).sort();

for (const lesson of LESSONS) {
    checkTexts(lesson, lesson.id);
    assert.ok(lesson.steps.length >= 3 && lesson.steps.length <= 5, `${lesson.id} has 3 to 5 steps`);
    assert.equal(lesson.steps.filter(s => s.visual).length, 1, `${lesson.id} has exactly one visual`);
    for (const step of lesson.steps) assert.deepEqual(marks(step.body.el), marks(step.body.en), `${lesson.id}, "${step.heading.en}": both languages mark the same words`);
    assert.ok(lesson.checks.length >= 1 && lesson.checks.length <= 2, `${lesson.id} has 1 or 2 checks`);
    for (const check of lesson.checks) {
        assert.equal(check.options.length, 3, `${lesson.id}, "${check.question.en}" has 3 options`);
        assert.equal(check.options.filter(o => o.correct).length, 1, `${lesson.id}, "${check.question.en}" has exactly one right option`);
    }
    assert.ok(lesson.sources.length, `${lesson.id} has a source`);
    for (const { url } of lesson.sources) assert.ok(url.startsWith('https://'), `${lesson.id}: ${url} is not https`);
}

for (const entry of GLOSSARY) {
    checkTexts(entry, `glossary.${entry.id}`);
    for (const lang of ['en', 'el'] as const) {
        const count = entry.short[lang].trim().split(/\s+/).length;
        assert.ok(count <= 30, `glossary.${entry.id}.${lang} has ${count} words, more than 30`);
    }
    if (entry.lesson) {
        const lesson = LESSONS.find(l => l.id === entry.lesson);
        assert.ok(lesson?.steps.some(s => marks(s.body.en).includes(entry.id)), `glossary.${entry.id} points to "${entry.lesson}", which does not mark it`);
    }
}

console.log(`learn: ${LESSONS.length} lessons and ${GLOSSARY.length} words OK`);
