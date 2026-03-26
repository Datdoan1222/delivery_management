const WHITESPACE_REGEX = /\s+/g
const NON_WORD_REGEX = /[^\p{L}\p{N}]+/gu

export function capitalize(value: string, locale?: string) {
  if (!value) return ""
  const [first, ...rest] = value.trim()
  if (!first) return ""
  return `${first.toLocaleUpperCase(locale)}${rest.join("").toLocaleLowerCase(locale)}`
}

export function titleCase(value: string, locale?: string) {
  return value
    .split(WHITESPACE_REGEX)
    .filter(Boolean)
    .map((word) => capitalize(word, locale))
    .join(" ")
}

export function slugify(value: string) {
  return value
    .trim()
    .toLowerCase()
    .normalize("NFKD")
    .replace(NON_WORD_REGEX, "-")
    .replace(/^-+|-+$/g, "")
    .replace(/-{2,}/g, "-")
}

export function truncate(value: string, maxLength: number, suffix = "…") {
  if (maxLength <= 0) return ""
  if (value.length <= maxLength) return value
  return `${value.slice(0, Math.max(0, maxLength - suffix.length))}${suffix}`
}

export function truncateUrl(url: string, maxLength: number): string {
  return url.length > maxLength ? `${url.slice(0, maxLength)}...` : url;
}

