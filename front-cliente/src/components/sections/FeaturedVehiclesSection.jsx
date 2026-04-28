import React from 'react'
import PublicVehicleCard from '../vehicles/PublicVehicleCard'

export default function FeaturedVehiclesSection({ vehicles = [], currency = 'USD' }) {
  return (
    <section className="section-block featured-section">
      <div className="section-header">
        <h2 className="section-heading">Vehículos destacados</h2>
        <p className="section-copy">
          Modelos seleccionados para comprar con confianza. Miralos en detalle y pedí asesoramiento cuando quieras.
        </p>
      </div>

      {vehicles.length === 0 ? (
        <div className="empty-state">No hay vehículos destacados por ahora.</div>
      ) : (
        <div className="vehicle-grid">
          {vehicles.map((vehicle) => (
            <PublicVehicleCard key={vehicle.id} vehicle={vehicle} currency={currency} />
          ))}
        </div>
      )}
    </section>
  )
}
