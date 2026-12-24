
import Papa from 'papaparse';
import type { StockData } from '../types';

export const parseCSV = (file: File): Promise<StockData[]> => {
    return new Promise((resolve, reject) => {
        Papa.parse<Record<string, string | undefined>>(file, {
            header: true,
            skipEmptyLines: true,
            complete: (results) => {
                try {
                    const parsedData: StockData[] = results.data
                        .map((row) => {
                            // Map keys "Vol." to volume, "Change %" to changePercent
                            // Handle K/M/B suffixes
                            const volumeStr = row['Vol.'] || '0';
                            let volume = 0;
                            if (volumeStr !== '-' && volumeStr !== '0' && volumeStr !== '') {
                                const cleanVol = String(volumeStr).replace(/[KMB]/g, '');
                                const multiplier = String(volumeStr).includes('K') ? 1000 :
                                    String(volumeStr).includes('M') ? 1000000 :
                                        String(volumeStr).includes('B') ? 1000000000 : 1;
                                volume = parseFloat(cleanVol) * multiplier;
                            }

                            // No price is no row: as 0 it drew a flat chart and "NaN%" instead of the message about missing columns
                            const priceStr = row['Price'] ? String(row['Price']).replace(/,/g, '') : '';
                            const openStr = row['Open'] ? String(row['Open']).replace(/,/g, '') : '0';
                            const highStr = row['High'] ? String(row['High']).replace(/,/g, '') : '0';
                            const lowStr = row['Low'] ? String(row['Low']).replace(/,/g, '') : '0';
                            const changeStr = row['Change %'] ? String(row['Change %']).replace(/%/g, '') : '0';

                            const price = parseFloat(priceStr);
                            const open = parseFloat(openStr);
                            const high = parseFloat(highStr);
                            const low = parseFloat(lowStr);
                            const changePercent = parseFloat(changeStr);

                            const dateStr = row['Date'];
                            if (!dateStr || isNaN(price)) return null;

                            // Parse date "MM/DD/YYYY" or "YYYY-MM-DD"? 
                            // Notebook example "01/03/2023" -> MM/DD/YYYY usually for investing.com (US).
                            // But let's check if it parses natively.
                            const dateObj = new Date(dateStr);

                            return {
                                date: dateObj.toISOString(),
                                originalDate: dateStr,
                                price,
                                open,
                                high,
                                low,
                                volume,
                                changePercent
                            };
                        })
                        .filter((item): item is StockData => item !== null && !isNaN(item.price));

                    // Sort by date ascending (oldest first)
                    parsedData.sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());

                    resolve(parsedData);
                } catch (e) {
                    reject(e);
                }
            },
            error: (error) => reject(error),
        });
    });
};
