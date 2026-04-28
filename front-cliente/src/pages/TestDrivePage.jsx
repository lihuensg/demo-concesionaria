import React, { useEffect, useState } from 'react'
import { Link, useOutletContext, useParams } from 'react-router-dom'
import { createPublicTestDrive, getPublicVehicleById } from '../api/publicApi'
import { formatCurrency } from '../utils/formatters'
import { getVehicleImage } from '../utils/vehicle'

export default function TestDrivePage() {
  const { id } = useParams()
  const { settings } = useOutletContext()
  const [vehicle, setVehicle] = useState(null)
  const [form, setForm] = useState({ customerName: '', phone: '', email: '', date: '', time: '', notes: '' })
  const [submitting, setSubmitting] = useState(false)
  const [success, setSuccess] = useState('')
  const [errors, setErrors] = useState([])

  useEffect(() => {
    let mounted = true
    getPublicVehicleById(id)
      .then((result) => mounted && setVehicle(result))
      .catch(() => {})

    return () => {
      mounted = false
    }
  }, [id])

  async function onSubmit(event) {
    event.preventDefault()
    setSubmitting(true)
    setErrors([])
    setSuccess('')

    try {
      await createPublicTestDrive({
        ...form,
        vehicleId: Number(id),
      })

      setSuccess('Solicitud enviada. Te contactaremos para confirmar el test drive.')
      setForm({ customerName: '', phone: '', email: '', date: '', time: '', notes: '' })
    } catch (error) {
      setErrors(error?.errors || [{ message: error?.message || 'No pudimos enviar tu solicitud.' }])
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <section className="form-shell">
      <div className="stacked">
        <div>
          <h1 className="section-heading">Agendá un test drive</h1>
          <p className="section-copy">Dejanos tus datos y te llamamos para confirmar la visita.</p>
        </div>

        {success && <div className="success-banner">{success}</div>}
        {errors.length > 0 && (
          <div className="error-banner">
            {errors.map((error, index) => (
              <div key={`${error.field || 'error'}-${index}`}>
                {error.field ? `${error.field}: ` : ''}{error.message}
              </div>
            ))}
          </div>
        )}

        <div className="form-card">
          <p className="section-copy" style={{ marginTop: 0 }}>
            La solicitud quedará pendiente de confirmación telefónica.
          </p>

          <form onSubmit={onSubmit} className="stacked">
            <div className="field-grid">
              <label className="field">
                <span className="label">Nombre del cliente</span>
                <input
                  name="customerName"
                  value={form.customerName}
                  onChange={(event) => setForm({ ...form, customerName: event.target.value })}
                  required
                />
              </label>

              <label className="field">
                <span className="label">Teléfono</span>
                <input
                  name="phone"
                  value={form.phone}
                  onChange={(event) => setForm({ ...form, phone: event.target.value })}
                  required
                />
              </label>
            </div>

            <label className="field">
              <span className="label">Email opcional</span>
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={(event) => setForm({ ...form, email: event.target.value })}
              />
            </label>

            <div className="field-grid">
              <label className="field">
                <span className="label">Fecha</span>
                <input
                  type="date"
                  name="date"
                  value={form.date}
                  onChange={(event) => setForm({ ...form, date: event.target.value })}
                  required
                />
              </label>

              <label className="field">
                <span className="label">Hora</span>
                <input
                  type="time"
                  name="time"
                  value={form.time}
                  onChange={(event) => setForm({ ...form, time: event.target.value })}
                  required
                />
              </label>
            </div>

            <label className="field">
              <span className="label">Notas</span>
              <textarea
                name="notes"
                value={form.notes}
                onChange={(event) => setForm({ ...form, notes: event.target.value })}
                placeholder="Quiero probar este vehículo en horario de tarde."
              />
            </label>

            <div className="form-actions">
              <button className="btn btn-primary" type="submit" disabled={submitting}>
                {submitting ? 'Enviando…' : 'Solicitar test drive'}
              </button>
              <Link className="btn-ghost" to={`/vehiculos/${id}`}>Volver al detalle</Link>
            </div>
          </form>
        </div>
      </div>

      <aside className="panel-card">
        <div className="summary-card">
          <img className="summary-thumb" src={vehicle ? getVehicleImage(vehicle) : 'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=1400&q=80'} alt="vehículo" />
          <div>
            <p className="summary-title">{vehicle ? `${vehicle.brand} ${vehicle.model}` : 'Cargando vehículo…'}</p>
            {vehicle && <div className="summary-meta">{vehicle.year} · {vehicle.mileage} km · {formatCurrency(vehicle.price, settings?.currency || 'USD')}</div>}
          </div>
        </div>

        <div className="trust-note" style={{ marginTop: 18 }}>
          <p>Coordinamos tu visita por teléfono para asegurar que el auto esté listo al momento de probarlo.</p>
        </div>
      </aside>
    </section>
  )
}
