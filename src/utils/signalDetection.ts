// ============================================
// SIGNAL DETECTION UTILITIES
// ============================================

/**
 * Detect if a value crosses above a level
 * @param prevValue Previous value
 * @param currValue Current value
 * @param prevLevel Previous level (can be dynamic like a moving average)
 * @param currLevel Current level
 * @returns true if crossed above
 */
export function detectCrossAbove(
    prevValue: number,
    currValue: number,
    prevLevel: number,
    currLevel: number
): boolean {
    if (isNaN(prevValue) || isNaN(currValue) || isNaN(prevLevel) || isNaN(currLevel)) {
        return false;
    }
    return prevValue <= prevLevel && currValue > currLevel;
}

/**
 * Detect if a value crosses below a level
 */
export function detectCrossBelow(
    prevValue: number,
    currValue: number,
    prevLevel: number,
    currLevel: number
): boolean {
    if (isNaN(prevValue) || isNaN(currValue) || isNaN(prevLevel) || isNaN(currLevel)) {
        return false;
    }
    return prevValue >= prevLevel && currValue < currLevel;
}

/**
 * Calculate slope over a period using linear regression
 * @param values Array of values
 * @param period Number of values to use
 * @returns Slope value
 */
export function calculateSlope(values: number[], period: number): number {
    if (values.length < period) return NaN;

    const slice = values.slice(-period);
    const n = slice.length;

    // Linear regression: y = mx + b
    let sumX = 0;
    let sumY = 0;
    let sumXY = 0;
    let sumX2 = 0;

    for (let i = 0; i < n; i++) {
        const x = i;
        const y = slice[i];
        if (isNaN(y)) return NaN;

        sumX += x;
        sumY += y;
        sumXY += x * y;
        sumX2 += x * x;
    }

    // Slope = (n*sumXY - sumX*sumY) / (n*sumX2 - sumX*sumX)
    const slope = (n * sumXY - sumX * sumY) / (n * sumX2 - sumX * sumX);
    return slope;
}

/**
 * Detect if slope crosses from negative to positive or vice versa
 */
export function detectSlopeCross(prevSlope: number, currSlope: number): 'up' | 'down' | null {
    if (isNaN(prevSlope) || isNaN(currSlope)) return null;

    if (prevSlope <= 0 && currSlope > 0) return 'up';
    if (prevSlope >= 0 && currSlope < 0) return 'down';
    return null;
}

/**
 * Detect zone entry for oscillators with upper/lower thresholds
 * Returns the zone that was entered, or null if no zone change
 */
export function detectZoneEntry(
    prevValue: number,
    currValue: number,
    lowerThreshold: number,
    upperThreshold: number
): 'oversold' | 'overbought' | 'neutral_from_oversold' | 'neutral_from_overbought' | null {
    if (isNaN(prevValue) || isNaN(currValue)) return null;

    // Entry into oversold
    if (prevValue > lowerThreshold && currValue <= lowerThreshold) {
        return 'oversold';
    }

    // Exit from oversold
    if (prevValue <= lowerThreshold && currValue > lowerThreshold) {
        return 'neutral_from_oversold';
    }

    // Entry into overbought
    if (prevValue < upperThreshold && currValue >= upperThreshold) {
        return 'overbought';
    }

    // Exit from overbought
    if (prevValue >= upperThreshold && currValue < upperThreshold) {
        return 'neutral_from_overbought';
    }

    return null;
}
