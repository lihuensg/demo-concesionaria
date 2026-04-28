import { LEAD_STATUS_LABELS, PROMOTION_LABELS, VEHICLE_STATUS_LABELS } from './constants';

const currencyFormatterCache = new Map();

export function formatCurrency(value, currency = 'USD') {
  if (value === undefined || value === null || value === '') {
    return '-';
  }

  const cacheKey = `${currency}:${typeof value}`;
  if (!currencyFormatterCache.has(cacheKey)) {
    currencyFormatterCache.set(
      cacheKey,
      new Intl.NumberFormat('es-AR', {
        style: 'currency',
        currency,
        maximumFractionDigits: 2,
      })
    );
  }

  const numericValue = typeof value === 'string' ? Number(value) : value;

  return currencyFormatterCache.get(cacheKey).format(Number.isFinite(numericValue) ? numericValue : 0);
}

export function formatNumber(value) {
  if (value === undefined || value === null || value === '') {
    return '-';
  }

  return new Intl.NumberFormat('es-AR').format(Number(value));
}

export function formatDate(value, options = {}) {
  if (!value) return '-';

  return new Intl.DateTimeFormat('es-AR', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    ...options,
  }).format(new Date(value));
}

export function formatRelativeTime(value) {
  if (!value) return '-';

  const date = new Date(value);
  const diffMs = date.getTime() - Date.now();
  const diffMinutes = Math.round(diffMs / 60000);
  const diffHours = Math.round(diffMs / 3600000);
  const diffDays = Math.round(diffMs / 86400000);

  if (Math.abs(diffMinutes) < 60) {
    return diffMinutes === 0
      ? 'Ahora mismo'
      : diffMinutes > 0
        ? `En ${diffMinutes} min`
        : `Hace ${Math.abs(diffMinutes)} min`;
  }

  if (Math.abs(diffHours) < 24) {
    return diffHours > 0 ? `En ${diffHours} h` : `Hace ${Math.abs(diffHours)} h`;
  }

  return diffDays > 0 ? `En ${diffDays} d` : `Hace ${Math.abs(diffDays)} d`;
}

export function getInitials(fullName = '') {
  return fullName
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join('');
}

export function formatVehicleTitle(vehicle) {
  if (!vehicle) return '-';
  return `${vehicle.brand || ''} ${vehicle.model || ''} ${vehicle.year || ''}`.trim();
}

export function normalizeWhatsappUrl(phone = '') {
  const digits = String(phone).replace(/\D/g, '');
  return digits ? `https://wa.me/${digits}` : 'https://wa.me/';
}

export function getVehicleStatusLabel(status) {
  return VEHICLE_STATUS_LABELS[status] || status || '-';
}

export function getLeadStatusLabel(status) {
  return LEAD_STATUS_LABELS[status] || status || '-';
}

export function getPromotionLabel(value) {
  return PROMOTION_LABELS[value] || value || '-';
}

export function toInputDate(value) {
  if (!value) return '';

  return new Date(value).toISOString().slice(0, 10);
}
