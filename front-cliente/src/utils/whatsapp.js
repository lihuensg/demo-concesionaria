export function sanitizePhone(number = '') {
  return number.replace(/[^0-9]/g, '')
}

export function whatsappLink(number, message = '') {
  const phone = sanitizePhone(number)
  const text = encodeURIComponent(message || '')
  return `https://wa.me/${phone}${text ? `?text=${text}` : ''}`
}

export function vehicleWhatsAppMessage(vehicle) {
  if (!vehicle) return 'Hola, quiero consultar por los vehículos disponibles.'
  const name = `${vehicle.brand} ${vehicle.model} ${vehicle.year || ''}`.trim()
  return `Hola, me interesa el ${name} que vi en la página. ¿Está disponible?`
}
