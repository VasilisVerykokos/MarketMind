// Writes docs/greek-review.md: every course text in English and Greek side by side.
// Refresh with: node scripts/greek-review.ts
import { writeFileSync } from 'node:fs';
import { LESSONS } from '../src/learn/content/index.ts';
import { GLOSSARY } from '../src/learn/glossary.ts';
import type { L10n } from '../src/learn/types.ts';

// "|" would end a table cell; a blank line can't exist inside one
const cell = (text: string) => text.replaceAll('|', '\\|').replaceAll('\n\n', '<br><br>');
const row = (where: string, text: L10n) => `| ${where} | ${cell(text.en)} | ${cell(text.el)} |`;
const table = (rows: string[]) => ['| Where | English | Ελληνικά |', '|---|---|---|', ...rows, ''];

const out = [
    '# Greek review: the course',
    '',
    'Made by `node scripts/greek-review.ts`. To correct a text, change it in `src/learn/content/<lesson>.ts` or `src/learn/glossary.ts`, then run the script again. `[[id|words]]` marks a word the reader can tap: change only the part after `|`.',
    '',
];

LESSONS.forEach((lesson, n) => {
    out.push(`## ${n + 1}. ${lesson.title.en} (\`${lesson.id}\`)`, '', ...table([
        row('Title', lesson.title),
        row('Summary', lesson.summary),
        ...lesson.steps.flatMap((step, i) => [row(`Step ${i + 1}, heading`, step.heading), row(`Step ${i + 1}, text`, step.body)]),
        ...lesson.checks.flatMap((check, i) => [
            row(`Question ${i + 1}`, check.question),
            ...check.options.flatMap((option, j) => [
                row(`Answer ${j + 1}${option.correct ? ' (right)' : ''}`, option.text),
                row(`Answer ${j + 1}, why`, option.why),
            ]),
        ]),
        row('Takeaway', lesson.takeaway),
        ...(lesson.tryIt ? [row('Try it', lesson.tryIt.label)] : []),
    ]));
});

out.push('## Word list', '', ...table(GLOSSARY.flatMap(entry => [row(`\`${entry.id}\``, entry.term), row('meaning', entry.short)])));

writeFileSync(new URL('../docs/greek-review.md', import.meta.url), out.join('\n'));
console.log(`docs/greek-review.md: ${LESSONS.length} lessons, ${GLOSSARY.length} words`);
