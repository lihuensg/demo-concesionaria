import React, { useEffect, useMemo, useState } from 'react'
import { Link, useOutletContext, useParams } from 'react-router-dom'
import { getPublicVehicleById } from '../api/publicApi'
import VehicleGallery from '../components/vehicles/VehicleGallery'
import { formatCurrency } from '../utils/formatters'
import { getPromotionLabel, getStatusLabel } from '../utils/vehicle'
import { whatsappLink, vehicleWhatsAppMessage } from '../utils/whatsapp'

export default function VehicleDetailPage() {
  const { id } = useParams()
  const { settings } = useOutletContext()
  const [vehicle, setVehicle] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    let mounted = true

    getPublicVehicleById(id)
      .then((result) => {
        if (!mounted) return
        setVehicle(result)
      })
      .catch((err) => {
        if (!mounted) return
        setError(err?.message || 'No pudimos cargar el vehículo.')
      })
      .finally(() => {
        if (mounted) setLoading(false)
      })

    return () => {
      mounted = false
    }
  }, [id])

  const price = useMemo(() => formatCurrency(vehicle?.price, settings?.currency || 'USD'), [vehicle, settings])

  if (loading) {
    return <div className="loading-state">Cargando detalle del vehículo…</div>
  }

  if (error || !vehicle) {
    return (
      <div className="error-state">
        <h2 style={{ marginTop: 0 }}>No pudimos mostrar este vehículo.</h2>
        <p className="muted">Probá volver al catálogo o consultanos por WhatsApp para ayudarte a encontrar una opción similar.</p>
        <div className="detail-actions" style={{ marginTop: 18 }}>
          <Link className="btn" to="/vehiculos">Volver al catálogo</Link>
        </div>
      </div>
    )
  }

  const statusLabel = getStatusLabel(vehicle.status)
  const promotionLabel = getPromotionLabel(vehicle.promotionTag)
  const whatsapp = settings?.whatsapp || ''

  return (
    <section className="detail-grid">
      <div>
        <VehicleGallery vehicle={vehicle} />

        <div style={{ marginTop: 26 }} className="stacked">
          <div>
            <div className="chip-list" style={{ marginBottom: 14 }}>
              <span className="status-pill available">{statusLabel}</span>
              {promotionLabel && <span className="promo-pill">{promotionLabel}</span>}
              {vehicle.isFeatured && <span className="chip">Destacado</span>}
            </div>

            <h1 className="section-heading" style={{ marginBottom: 10 }}>
              {vehicle.brand} {vehicle.model}
            </h1>
            <p className="section-copy" style={{ marginTop: 0 }}>
              {vehicle.year} · {vehicle.mileage} km · {vehicle.description || 'Vehículo seleccionado para compra con confianza.'}
            </p>
          </div>

          <div className="chip-list">
            <span className="chip">Año {vehicle.year}</span>
            <span className="chip">{vehicle.mileage} km</span>
            <span className="chip">Estado {statusLabel}</span>
            {promotionLabel && <span className="chip">{promotionLabel}</span>}
          </div>

          <div className="trust-note">
            <p><strong>Coordiná una visita y recibí asesoramiento personalizado.</strong> Te ayudamos a resolver tus dudas antes de avanzar.</p>
          </div>
        </div>
      </div>

      <aside className="detail-panel">
        <p className="detail-price">{price}</p>
        <div className="chip-list" style={{ marginTop: 14 }}>
          <span className="chip">{vehicle.year}</span>
          <span className="chip">{vehicle.mileage} km</span>
        </div>

        <div className="detail-actions" style={{ marginTop: 22 }}>
          <Link className="btn btn-primary" to={`/vehiculos/${id}/consulta`}>Consultar ahora</Link>
          <Link className="btn btn-dark" to={`/vehiculos/${id}/test-drive`}>Agendar test drive</Link>
          <a className="btn-outline" href={whatsappLink(whatsapp, vehicleWhatsAppMessage(vehicle))} target="_blank" rel="noreferrer">WhatsApp</a>
        </div>

        <div className="trust-note" style={{ marginTop: 20 }}>
          <p>La concesionaria te responde por teléfono o WhatsApp con información clara y rápida.</p>
        </div>
      </aside>
    </section>
  )
}
