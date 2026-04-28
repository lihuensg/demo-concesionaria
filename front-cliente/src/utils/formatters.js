export function formatCurrency(value, currency) {
  try {
    if (value == null) return ''
    return new Intl.NumberFormat(undefined, { style: 'currency', currency: currency || 'USD', maximumFractionDigits: 0 }).format(Number(value))
  } catch (e) {
    return `${value} ${currency || ''}`
  }
}
