import { BAND_START, BAND_END, type Reading } from '../../utils/readings';

const pct = (share: number) => `${share * 100}%`;

/**
 * The signature mark: a reading on its usual range. The band is always in the same place, so six bars read alike;
 * the marker is ink inside the band and amber outside it. Decorative: the row says the same in words.
 */
export const UsualRange: React.FC<{ reading: Pick<Reading, 'position' | 'outside'> }> = ({ reading: { position, outside } }) => (
    <span aria-hidden="true" className="relative block h-3 rounded-md bg-surface-2">
        {position !== null && (
            <>
                <span className="absolute inset-y-0 rounded-sm bg-band" style={{ left: pct(BAND_START), right: pct(1 - BAND_END) }} />
                <span
                    className={`usual-marker absolute -top-[5px] h-[22px] w-1.5 -translate-x-1/2 rounded-sm ring-2 ring-surface ${outside ? 'bg-flag' : 'bg-ink'}`}
                    style={{ left: pct(position) }}
                />
            </>
        )}
    </span>
);
