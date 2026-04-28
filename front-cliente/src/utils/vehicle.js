export const DEFAULT_CAR_IMAGE =
  'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=1400&q=80'

export function getVehicleImage(vehicle) {
  return (
    vehicle?.mainImageUrl ||
    vehicle?.images?.[0]?.imageUrl ||
    vehicle?.images?.[0]?.url ||
    DEFAULT_CAR_IMAGE
  )
}

export function getVehicleGalleryImages(vehicle) {
  const images = [vehicle?.mainImageUrl, ...(vehicle?.images || []).map((image) => image.imageUrl || image.url)]
    .filter(Boolean)

  return images.length > 0 ? Array.from(new Set(images)) : [DEFAULT_CAR_IMAGE]
}

export function getStatusLabel(status) {
  if (status === 'AVAILABLE') return 'Disponible'
  if (status === 'RESERVED') return 'Reservado'
  if (status === 'SOLD') return 'Vendido'
  return status || 'Disponible'
}

export function getPromotionLabel(tag) {
  const labels = {
    NONE: '',
    OPPORTUNITY: 'Oportunidad',
    NEW_ARRIVAL: 'Nuevo ingreso',
    OFFER: 'Oferta',
    PREMIUM: 'Premium',
  }

  return labels[tag] || ''
}
