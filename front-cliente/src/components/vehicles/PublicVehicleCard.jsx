import React from 'react'
import { Link } from 'react-router-dom'
import { formatCurrency } from '../../utils/formatters'
import { getPromotionLabel, getStatusLabel, getVehicleImage } from '../../utils/vehicle'

export default function PublicVehicleCard({ vehicle, currency = 'USD' }) {
  const image = getVehicleImage(vehicle)
  const statusLabel = getStatusLabel(vehicle.status)
  const promotionLabel = getPromotionLabel(vehicle.promotionTag)
  const description = vehicle.description || 'Vehículo disponible para consultar y coordinar una prueba de manejo.'

  return (
    <article className="vehicle-card">
      <div className="vehicle-media">
        <img src={image} alt={`${vehicle.brand} ${vehicle.model}`} />
        <div className="badge-stack">
          <span className={`status-pill ${vehicle.status?.toLowerCase() || 'available'}`}>{statusLabel}</span>
          {vehicle.isFeatured && <span className="promo-pill">Destacado</span>}
        </div>
      </div>

      <div className="vehicle-body">
        <div className="vehicle-heading">
          <div>
            <h3 className="vehicle-title">{vehicle.brand} {vehicle.model}</h3>
            <div className="vehicle-subtitle">{vehicle.year} · {vehicle.mileage} km</div>
          </div>
        </div>

        <p className="vehicle-price">{formatCurrency(vehicle.price, currency)}</p>

        <div className="chip-list">
          {promotionLabel && <span className="chip">{promotionLabel}</span>}
          <span className="chip">{vehicle.year}</span>
          <span className="chip">{vehicle.mileage} km</span>
        </div>

        <p className="vehicle-desc">{description}</p>

        <div className="vehicle-actions">
          <Link className="btn btn-dark" to={`/vehiculos/${vehicle.id}`}>Ver detalle</Link>
          <Link className="btn btn-outline" to={`/vehiculos/${vehicle.id}/consulta`}>Consultar</Link>
        </div>
      </div>
    </article>
  )
}
