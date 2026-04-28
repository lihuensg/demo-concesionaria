import React from 'react'
import { Link } from 'react-router-dom'
import { whatsappLink } from '../../utils/whatsapp'

export default function CTASection({ settings }) {
  const whatsapp = settings?.whatsapp || ''

  return (
    <section className="section-block">
      <div className="cta-strip">
        <div className="container">
          <div className="section-header" style={{ marginBottom: 0 }}>
            <h2 className="section-heading">¿Listo para encontrar tu próximo auto?</h2>
            <p className="section-copy">
              Mandanos tu consulta o coordiná una prueba de manejo. Te contactamos para asesorarte de forma rápida y directa.
            </p>
          </div>

          <div className="cta-actions" style={{ marginTop: 24 }}>
            <Link className="btn-secondary" to="/vehiculos">Ver catálogo</Link>
            <Link className="btn-outline" to="/vehiculos">Pedir test drive</Link>
            <a className="btn" href={whatsappLink(whatsapp, 'Hola, quiero consultar por los vehículos disponibles.')} target="_blank" rel="noreferrer">Hablar por WhatsApp</a>
          </div>
        </div>
      </div>
    </section>
  )
}
