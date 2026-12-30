const DIGITS = 1;

export const toPercent = (count: number, total: number) => `${((count / total) * 100).toFixed(DIGITS)}%`;
