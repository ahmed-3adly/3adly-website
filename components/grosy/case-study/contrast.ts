const LINEAR_CUTOFF = 0.04045;
const LUMINANCE_OFFSET = 0.05;

function getLuminance(hex: string): number {
  const [red, green, blue] = [1, 3, 5].map((start) => {
    const channel = parseInt(hex.slice(start, start + 2), 16) / 255;
    return channel <= LINEAR_CUTOFF ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * red + 0.7152 * green + 0.0722 * blue;
}

/** WCAG 2 contrast ratio between two #rrggbb colours. */
export function getContrast(first: string, second: string): number {
  const [light, dark] = [getLuminance(first), getLuminance(second)].sort((a, b) => b - a);
  return (light + LUMINANCE_OFFSET) / (dark + LUMINANCE_OFFSET);
}
