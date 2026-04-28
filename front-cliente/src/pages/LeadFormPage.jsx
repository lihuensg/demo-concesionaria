import React, { useEffect, useState } from 'react'
import { Link, useOutletContext, useParams } from 'react-router-dom'
import { createPublicLead, getPublicVehicleById } from '../api/publicApi'
import { formatCurrency } from '../utils/formatters'
import { getVehicleImage } from '../utils/vehicle'

export default function LeadFormPage() {
  const { id } = useParams()
  const { settings } = useOutletContext()
  const [vehicle, setVehicle] = useState(null)
  const [form, setForm] = useState({ fullName: '', phone: '', email: '', message: '' })
  const [loading, setLoading] = useState(false)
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
      await createPublicLead({
        ...form,
        vehicleId: Number(id),
      })

      setSuccess('Tu consulta fue enviada correctamente. La concesionaria se contactará con vos.')
      setForm({ fullName: '', phone: '', email: '', message: '' })
    } catch (error) {
      setErrors(error?.errors || [{ message: error?.message || 'No pudimos enviar tu consulta.' }])
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <section className="form-shell">
      <div className="stacked">
        <div>
          <h1 className="section-heading">Consultá por este vehículo</h1>
          <p className="section-copy">Te responderemos a la brevedad por teléfono o WhatsApp.</p>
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
          <form onSubmit={onSubmit} className="stacked">
            <div className="field-grid">
              <label className="field">
                <span className="label">Nombre completo</span>
                <input
                  name="fullName"
                  value={form.fullName}
                  onChange={(event) => setForm({ ...form, fullName: event.target.value })}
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

            <label className="field">
              <span className="label">Mensaje</span>
              <textarea
                name="message"
                value={form.message}
                onChange={(event) => setForm({ ...form, message: event.target.value })}
                placeholder="Hola, quiero más información sobre este vehículo."
              />
            </label>

            <div className="form-actions">
              <button className="btn btn-primary" type="submit" disabled={submitting}>
                {submitting ? 'Enviando…' : 'Enviar consulta'}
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
          <p>Te ayudamos a resolver tus dudas antes de avanzar y te contactamos con información clara.</p>
        </div>
      </aside>
    </section>
  )
}
