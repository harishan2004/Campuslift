// Locale-neutral formatting helpers. Nothing here assumes one country,
// currency or date format; pass `locale` (e.g. from user settings) later.
const DEFAULT_LOCALE = typeof navigator !== 'undefined' ? navigator.language : 'en'

export function formatDate(value, { locale = DEFAULT_LOCALE, timeZone } = {}) {
  const date = value instanceof Date ? value : new Date(value)
  if (Number.isNaN(date.getTime())) return ''
  return new Intl.DateTimeFormat(locale, { dateStyle: 'medium', timeZone }).format(date)
}

export function formatCurrency(amount, currency = 'USD', locale = DEFAULT_LOCALE) {
  return new Intl.NumberFormat(locale, { style: 'currency', currency, maximumFractionDigits: 0 }).format(amount)
}

// "in 5 days", "tomorrow", "2 days ago" for deadlines.
export function formatDeadline(value, { locale = DEFAULT_LOCALE, now = new Date() } = {}) {
  const date = value instanceof Date ? value : new Date(value)
  if (Number.isNaN(date.getTime())) return ''
  const days = Math.round((date - now) / 86400000)
  return new Intl.RelativeTimeFormat(locale, { numeric: 'auto' }).format(days, 'day')
}
