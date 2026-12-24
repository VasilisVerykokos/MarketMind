// Numbers as people type them: "12,5", "1.000" or "1,234.56". Money depends on this, so a doubtful string is NaN.

export function parseNumber(typed: string, lang: 'en' | 'el'): number {
    const text = typed.replace(/\s/g, '');
    const match = /^(-?)([\d.,]*)$/.exec(text);
    if (!match || !/\d/.test(text)) return NaN;
    const [, sign, body] = match;

    const marks = body.match(/[.,]/g) ?? [];
    const last = marks[marks.length - 1];
    const group = lang === 'el' ? '.' : ',';
    // The last mark is the decimal one, unless it repeats or is the language's thousands mark before three digits
    const grouping = last !== undefined
        && marks.every(m => m === last)
        && (marks.length > 1 || (last === group && /^[1-9]\d{0,2}[.,]\d{3}$/.test(body)));
    const at = last === undefined || grouping ? body.length : body.lastIndexOf(last);
    const whole = body.slice(0, at), fraction = body.slice(at + 1);

    // Thousands marks must be of one kind, differ from the decimal mark, and split off groups of three
    const wholeMarks = whole.match(/[.,]/g) ?? [];
    if (wholeMarks.length) {
        const sep = wholeMarks[0];
        if ((!grouping && sep === last) || !wholeMarks.every(m => m === sep)) return NaN;
        if (!/^\d{1,3}([.,]\d{3})+$/.test(whole)) return NaN;
    }
    return Number(`${sign}${whole.replace(/[.,]/g, '')}.${fraction}`);
}
