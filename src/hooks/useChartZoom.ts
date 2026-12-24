import { useCallback, useEffect, useRef, useState } from 'react';

/** Space inside each end of the x axis, in px (give the XAxis `padding={{ left: X_PAD, right: X_PAD }}`). */
export const X_PAD = 8;
/** Fewest bars a zoom can show. */
const MIN_SPAN = 5;
/** Share of the remaining distance the view covers each frame: lower glides longer. */
const GLIDE = 0.4;

type Zoom = { start: number; end: number; of: readonly unknown[] };
const full = (of: readonly unknown[]): Zoom => ({ start: 0, end: of.length - 1, of });

/**
 * Glide zoom over a numeric bar axis (x = index into `rows`). start/end are fractional bar positions,
 * so the view slides between bars. Input moves a target; each frame the drawn view closes a share of the gap.
 * Wheel and two-finger scroll zoom around the pointer, pinch arrives as ctrl+wheel, a sideways swipe pans,
 * and a drag across the chart picks the bars to zoom into. Zoom belongs to the rows it was set on:
 * another stock or range shows everything again.
 */
export function useChartZoom(rows: readonly unknown[], axisWidth: number) {
    const [view, setView] = useState<Zoom | null>(null);
    // The tooltip re-measures itself every render (a forced layout): charts hide it while `gliding`
    const [gliding, setGliding] = useState(false);
    const target = useRef<Zoom | null>(null);
    const drawn = useRef<Zoom | null>(null);
    const frame = useRef(0);
    useEffect(() => () => cancelAnimationFrame(frame.current), []);
    const zoom = view && view.of === rows ? view : full(rows);

    const glideTo = useCallback((next: Zoom) => {
        target.current = next;
        if (frame.current) return;
        const tick = () => {
            const t = target.current!;
            const p = drawn.current && drawn.current.of === t.of ? drawn.current : full(t.of);
            const ds = t.start - p.start, de = t.end - p.end;
            const settled = Math.abs(ds) < 0.02 && Math.abs(de) < 0.02;
            drawn.current = settled ? t : { start: p.start + ds * GLIDE, end: p.end + de * GLIDE, of: t.of };
            setView(drawn.current);
            setGliding(!settled);
            frame.current = settled ? 0 : requestAnimationFrame(tick);
        };
        setGliding(true);
        frame.current = requestAnimationFrame(tick);
    }, []);

    /** Scale the span by `factor` around `anchor` (0 = left edge, 1 = right edge of what is drawn) and move it by `shift` spans. */
    const step = useCallback((factor: number, anchor: number, shift: number) => {
        const n = rows.length - 1;
        if (n < 1) return;
        const z = target.current && target.current.of === rows ? target.current : full(rows);
        const d = drawn.current && drawn.current.of === rows ? drawn.current : z;
        const span = Math.min(n, Math.max(Math.min(MIN_SPAN, n), (z.end - z.start) * factor));
        // Pivot on what is on screen under the pointer, so that date stays put while the view catches up
        const pivot = factor === 1 ? z.start + (z.end - z.start) * anchor : d.start + (d.end - d.start) * anchor;
        const start = Math.max(0, Math.min(pivot - span * anchor + shift * span, n - span));
        glideTo({ start, end: start + span, of: rows });
    }, [rows, glideTo]);

    const zoomArea = useRef<HTMLDivElement>(null);
    useEffect(() => {
        const el = zoomArea.current;
        if (!el) return;
        let factor = 1, shift = 0, anchor = 0.5, raf = 0;
        const onWheel = (e: WheelEvent) => {
            e.preventDefault();
            const unit = e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? 400 : 1;
            const r = el.getBoundingClientRect();
            const plotWidth = Math.max(1, r.width - axisWidth - 2 * X_PAD);
            anchor = Math.min(1, Math.max(0, (e.clientX - r.left - X_PAD) / plotWidth));
            factor *= Math.exp(e.deltaY * unit * (e.ctrlKey ? 0.01 : 0.0015));
            shift += (e.deltaX * unit) / plotWidth;
            // Many events per frame on a trackpad: apply them as one step
            if (!raf) raf = requestAnimationFrame(() => { step(factor, anchor, shift); factor = 1; shift = 0; raf = 0; });
        };
        el.addEventListener('wheel', onWheel, { passive: false });
        return () => { el.removeEventListener('wheel', onWheel); cancelAnimationFrame(raf); };
    }, [step, axisWidth]);

    const [drag, setDrag] = useState<{ from: number; to: number } | null>(null);
    type Pointer = { activeLabel?: string | number | null } | null | undefined;
    const dragHandlers = {
        onMouseDown: (s: Pointer) => s?.activeLabel != null && setDrag({ from: Number(s.activeLabel), to: Number(s.activeLabel) }),
        onMouseMove: (s: Pointer) => drag && s?.activeLabel != null && setDrag({ ...drag, to: Number(s.activeLabel) }),
        onMouseUp: () => {
            if (drag && Math.abs(drag.to - drag.from) >= 2) glideTo({ start: Math.min(drag.from, drag.to), end: Math.max(drag.from, drag.to), of: rows });
            setDrag(null);
        },
        onMouseLeave: () => setDrag(null),
    };

    return {
        zoom,
        /** Whole bars inside the view, for summaries, counts and value scales. */
        lo: Math.ceil(zoom.start - 0.5),
        hi: Math.floor(zoom.end + 0.5),
        /** One bar past each edge, so lines run off the side instead of stopping short of it. */
        from: Math.max(0, Math.floor(zoom.start) - 1),
        to: Math.min(rows.length - 1, Math.ceil(zoom.end) + 1),
        gliding,
        step,
        zoomArea,
        /** The bars being dragged over, for a ReferenceArea; null when not dragging. */
        drag: drag && drag.from !== drag.to ? drag : null,
        dragHandlers,
    };
}

/** Date-axis ticks as bar positions in [lo, hi], so they ride along with the data while zooming. */
export function barTicks(rows: readonly { date: string }[], lo: number, hi: number, monthStarts: string[] | null, max = 6): number[] {
    if (monthStarts) {
        const at = new Map(rows.map((r, i) => [r.date, i]));
        return monthStarts.map(d => at.get(d)).filter((i): i is number => i !== undefined && i >= lo && i <= hi);
    }
    const every = [1, 2, 5, 10, 20, 40, 60, 125, 250].find(s => (hi - lo) / s <= max) ?? 500;
    const ticks: number[] = [];
    for (let i = Math.ceil(lo / every) * every; i <= hi; i += every) ticks.push(i);
    return ticks;
}
