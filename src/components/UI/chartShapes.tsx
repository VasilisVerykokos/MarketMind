import { useId } from 'react';
import { usePlotArea } from 'recharts';
import { X_PAD } from '../../hooks/useChartZoom';

/**
 * Pixel mapping for shapes drawn by hand inside a chart: the same linear domains the axes are given.
 * Hundreds of recharts <Bar> rectangles cost a component each per frame, which made zooming lag.
 */
function usePlotScale(x0: number, x1: number, y0: number, y1: number) {
    const plot = usePlotArea();
    if (!plot || x1 <= x0 || y1 <= y0) return null;
    const left = plot.x + X_PAD, width = plot.width - 2 * X_PAD;
    return {
        plot,
        sx: (v: number) => left + ((v - x0) / (x1 - x0)) * width,
        sy: (v: number) => plot.y + ((y1 - v) / (y1 - y0)) * plot.height,
        barWidth: (share: number) => Math.max(1, (width / (x1 - x0)) * share),
    };
}

const Clipped = ({ plot, children }: { plot: { x: number; y: number; width: number; height: number }; children: React.ReactNode }) => {
    const id = useId();
    return (
        <g clipPath={`url(#${id})`}>
            <defs><clipPath id={id}><rect x={plot.x} y={plot.y} width={plot.width} height={plot.height} /></clipPath></defs>
            {children}
        </g>
    );
};

/** A histogram (bars from zero) as one path. `points` are bar positions and values. */
export const Histogram = ({ points, x0, x1, y0, y1, fill }: { points: { x: number; v: number | null }[]; x0: number; x1: number; y0: number; y1: number; fill: string }) => {
    const s = usePlotScale(x0, x1, y0, y1);
    if (!s) return null;
    const w = s.barWidth(0.7), base = s.sy(0);
    let d = '';
    for (const p of points) if (p.v !== null) d += `M${s.sx(p.x) - w / 2} ${base}V${s.sy(p.v)}h${w}V${base}Z`;
    return <Clipped plot={s.plot}><path d={d} fill={fill} /></Clipped>;
};

/** Signal triangles as one path, the tip on (x, y): up signals sit under it, down signals over it. The bar at `big` gets a larger one. */
export const Markers = ({ points, x0, x1, y0, y1, up, fill, stroke, big }: {
    points: { x: number; y: number }[];
    x0: number; x1: number; y0: number; y1: number; up: boolean; fill: string; stroke: string; big: number | null;
}) => {
    const s = usePlotScale(x0, x1, y0, y1);
    if (!s) return null;
    const tri = (x: number, y: number, size: number) => {
        const h = size * 1.75, tip = up ? y + 1 : y - 1, base = up ? tip + h : tip - h;
        return `M${x} ${tip}L${x + size} ${base}L${x - size} ${base}Z`;
    };
    let d = '', bigD = '';
    for (const p of points) {
        // Not clipped (a marker at the top or bottom may poke past the plot), so markers outside the view are skipped
        if (p.x < x0 || p.x > x1 || !Number.isFinite(p.y)) continue;
        if (p.x === big) bigD = tri(s.sx(p.x), s.sy(p.y), 8);
        else d += tri(s.sx(p.x), s.sy(p.y), 5.5);
    }
    return (
        <g>
            <path d={d} fill={fill} stroke={stroke} strokeWidth={1.5} strokeLinejoin="round" />
            {bigD && <path d={bigD} fill={fill} stroke={stroke} strokeWidth={1.5} strokeLinejoin="round" />}
        </g>
    );
};

/** Candlesticks as four paths: wicks and bodies, up and down. Up bodies hollow, down filled, so direction doesn't rely on colour alone. */
export const Candles = ({ points, x0, x1, y0, y1, up, down, surface }: {
    points: { x: number; open: number; close: number; high: number; low: number }[];
    x0: number; x1: number; y0: number; y1: number; up: string; down: string; surface: string;
}) => {
    const s = usePlotScale(x0, x1, y0, y1);
    if (!s) return null;
    const w = Math.min(10, s.barWidth(0.6));
    const paths = { upWick: '', downWick: '', upBody: '', downBody: '' };
    for (const p of points) {
        if (![p.open, p.close, p.high, p.low].every(Number.isFinite)) continue;
        const isUp = p.close >= p.open, x = s.sx(p.x);
        const top = s.sy(Math.max(p.open, p.close)), bottom = s.sy(Math.min(p.open, p.close));
        const wick = `M${x} ${s.sy(p.high)}V${s.sy(p.low)}`;
        // A flat candle still shows a 1px line
        const body = `M${x - w / 2} ${top}h${w}V${Math.max(bottom, top + 1)}h${-w}Z`;
        if (isUp) { paths.upWick += wick; paths.upBody += body; } else { paths.downWick += wick; paths.downBody += body; }
    }
    return (
        <Clipped plot={s.plot}>
            <path d={paths.upWick} stroke={up} strokeWidth={1} />
            <path d={paths.downWick} stroke={down} strokeWidth={1} />
            <path d={paths.upBody} fill={surface} stroke={up} strokeWidth={1} />
            <path d={paths.downBody} fill={down} stroke={down} strokeWidth={1} />
        </Clipped>
    );
};
