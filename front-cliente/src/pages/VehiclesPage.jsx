import React, { useEffect, useMemo, useState } from 'react'
import { useOutletContext } from 'react-router-dom'
import { getPublicVehicles } from '../api/publicApi'
import PublicVehicleCard from '../components/vehicles/PublicVehicleCard'

const initialFilters = {
  status: '',
  minPrice: '',
  maxPrice: '',
  year: '',
  promotionTag: '',
}

export default function VehiclesPage() {
  const { settings } = useOutletContext()
  const [vehicles, setVehicles] = useState([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [filters, setFilters] = useState(initialFilters)

  const currency = settings?.currency || 'USD'

  useEffect(() => {
    let mounted = true

    getPublicVehicles({})
      .then((items) => {
        if (!mounted) return
        setVehicles(items)
      })
      .catch(() => {
        if (!mounted) return
        setVehicles([])
      })
      .finally(() => {
        if (mounted) setLoading(false)
      })

    return () => {
      mounted = false
    }
  }, [])

  const visibleVehicles = useMemo(() => {
    const term = search.trim().toLowerCase()

    return vehicles.filter((vehicle) => {
      const matchesSearch = !term || `${vehicle.brand} ${vehicle.model}`.toLowerCase().includes(term)
      const matchesStatus = !filters.status || vehicle.status === filters.status
      const matchesYear = !filters.year || String(vehicle.year) === String(filters.year)
      const matchesPromotion = !filters.promotionTag || vehicle.promotionTag === filters.promotionTag
      const priceValue = Number(vehicle.price)
      const matchesMinPrice = !filters.minPrice || priceValue >= Number(filters.minPrice)
      const matchesMaxPrice = !filters.maxPrice || priceValue <= Number(filters.maxPrice)

      return matchesSearch && matchesStatus && matchesYear && matchesPromotion && matchesMinPrice && matchesMaxPrice
    })
  }, [vehicles, search, filters])

  function updateFilter(event) {
    const { name, value } = event.target
    setFilters((current) => ({ ...current, [name]: value }))
  }

  function applySearch(event) {
    event.preventDefault()
  }

  function resetFilters() {
    setSearch('')
    setFilters(initialFilters)
  }

  return (
    <div className="stacked">
      <section className="vehicles-header-card">
        <div className="section-header" style={{ marginBottom: 0 }}>
          <h1 className="section-heading">Vehículos disponibles</h1>
          <p className="section-copy">
            Explorá nuestro stock y encontrá tu próximo auto con una experiencia visual clara, moderna y profesional.
          </p>
        </div>
      </section>

      <section className="catalog-toolbar-card">
        <form onSubmit={applySearch} className="stacked">
          <div className="search-row">
            <input
              className="search-input"
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Buscá por marca, modelo o año"
            />
            <button className="btn" type="submit">Buscar</button>
          </div>

          <div className="filters-panel">
            <select className="filter-select" name="status" value={filters.status} onChange={updateFilter}>
              <option value="">Estado</option>
              <option value="AVAILABLE">Disponible</option>
              <option value="RESERVED">Reservado</option>
            </select>

            <input className="filter-input" name="minPrice" value={filters.minPrice} onChange={updateFilter} placeholder="Precio mínimo" />
            <input className="filter-input" name="maxPrice" value={filters.maxPrice} onChange={updateFilter} placeholder="Precio máximo" />
            <input className="filter-input" name="year" value={filters.year} onChange={updateFilter} placeholder="Año" />

            <select className="filter-select" name="promotionTag" value={filters.promotionTag} onChange={updateFilter}>
              <option value="">Etiqueta</option>
              <option value="OPPORTUNITY">Oportunidad</option>
              <option value="NEW_ARRIVAL">Nuevo ingreso</option>
              <option value="OFFER">Oferta</option>
              <option value="PREMIUM">Premium</option>
            </select>

            <button type="button" className="btn-ghost" onClick={resetFilters}>Limpiar filtros</button>
          </div>
        </form>
      </section>

      {loading ? (
        <div className="loading-state">Cargando vehículos…</div>
      ) : visibleVehicles.length === 0 ? (
        <div className="empty-state">
          <h3 style={{ marginTop: 0 }}>No encontramos vehículos para esos filtros.</h3>
          <p className="muted">Probá ampliar la búsqueda o consultanos por WhatsApp para recibir asesoramiento.</p>
        </div>
      ) : (
        <section className="catalog-grid">
          {visibleVehicles.map((vehicle) => (
            <PublicVehicleCard key={vehicle.id} vehicle={vehicle} currency={currency} />
          ))}
        </section>
      )}
    </div>
  )
}
