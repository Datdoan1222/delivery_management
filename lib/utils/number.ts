type IntlOptions = Intl.NumberFormatOptions & { locale?: string }

export function clamp(value: number, min: number, max: number) {
  if (min > max) throw new Error("min must be less than or equal to max")
  return Math.min(Math.max(value, min), max)
}

export function roundTo(value: number, decimals = 0) {
  const factor = 10 ** decimals
  return Math.round((value + Number.EPSILON) * factor) / factor
}

export function formatNumber(value: number, options: IntlOptions = {}) {
  const { locale = "en-US", ...intlOptions } = options
  return new Intl.NumberFormat(locale, intlOptions).format(value)
}

export function formatCurrency(value: number, currency: string = 'VND', locale: string = 'vi-VN') {
  return formatNumber(value, {
    locale,
    style: 'currency',
    currency,
  });
}

export function toPercent(value: number, total: number, decimals = 2) {
  if (total === 0) return "0%"
  const percent = (value / total) * 100
  return `${roundTo(percent, decimals)}%`
}

/**
 * Format currency value to Vietnamese format (vi-VN)
 * @param value - The value to format (can be number, string, or unknown)
 * @returns Formatted string in Vietnamese number format
 */
export function formatCurrencyVN(value: unknown): string {
  const numValue =
    typeof value === 'string' ? Number.parseFloat(value) : typeof value === 'number' ? value : 0;
  if (isNaN(numValue)) return '0';
  return new Intl.NumberFormat('vi-VN').format(numValue);
}

