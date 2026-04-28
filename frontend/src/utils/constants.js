export const VEHICLE_STATUS_OPTIONS = [
  { value: '', label: 'Todos' },
  { value: 'AVAILABLE', label: 'Disponibles' },
  { value: 'RESERVED', label: 'Reservados' },
  { value: 'SOLD', label: 'Vendidos' },
];

export const LEAD_STATUS_OPTIONS = [
  { value: '', label: 'Todos' },
  { value: 'NEW', label: 'Nuevo' },
  { value: 'CONTACTED', label: 'Contactados' },
  { value: 'NEGOTIATION', label: 'En negociación' },
  { value: 'CLOSED', label: 'Cerrados' },
];

export const VEHICLE_PROMOTION_OPTIONS = [
  { value: 'NONE', label: 'Sin etiqueta' },
  { value: 'OPPORTUNITY', label: 'Oportunidad' },
  { value: 'NEW_ARRIVAL', label: 'Nuevo ingreso' },
  { value: 'OFFER', label: 'Oferta' },
  { value: 'PREMIUM', label: 'Premium' },
];

export const DASHBOARD_CARD_META = {
  publishedVehicles: {
    label: 'Vehículos publicados',
    tone: 'blue',
  },
  monthlySales: {
    label: 'Ventas del mes',
    tone: 'green',
  },
  monthlyInquiries: {
    label: 'Consultas del mes',
    tone: 'orange',
  },
  activeLeads: {
    label: 'Leads activos',
    tone: 'violet',
  },
};

export const VEHICLE_STATUS_LABELS = {
  AVAILABLE: 'Disponible',
  RESERVED: 'Reservado',
  SOLD: 'Vendido',
};

export const LEAD_STATUS_LABELS = {
  NEW: 'Nuevo',
  CONTACTED: 'Contactado',
  NEGOTIATION: 'En negociación',
  CLOSED: 'Cerrado',
};

export const PROMOTION_LABELS = {
  NONE: 'Sin etiqueta',
  OPPORTUNITY: 'Oportunidad',
  NEW_ARRIVAL: 'Nuevo ingreso',
  OFFER: 'Oferta',
  PREMIUM: 'Premium',
};
