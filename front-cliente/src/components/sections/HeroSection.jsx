import React from 'react'
import { useNavigate } from 'react-router-dom'
import { whatsappLink, vehicleWhatsAppMessage } from '../../utils/whatsapp'
import { getVehicleImage } from '../../utils/vehicle'

export default function HeroSection({ settings, featuredVehicle, totalVehicles = 0 }) {
  const navigate = useNavigate()
  const image = getVehicleImage(featuredVehicle)
  const whatsapp = settings?.whatsapp || ''

  return (
    <section className="hero-section">
      <div className="hero-backdrop" style={{ backgroundImage: `url(${image})` }} />
      <div className="hero-overlay" />

      <div className="container hero-content-wrap">
        <div className="hero-copy">
          <span className="eyebrow">Tu próximo auto está más cerca de lo que pensás</span>
          <h1 className="hero-title">Encontrá el auto que querés manejar</h1>
          <p className="hero-text">
            Vehículos seleccionados, atención personalizada y test drives coordinados para que compres con confianza.
          </p>

          <div className="hero-actions">
            <button type="button" className="btn" onClick={() => navigate('/vehiculos')}>Ver vehículos</button>
            <button type="button" className="btn-secondary" onClick={() => navigate('/vehiculos')}>Agendar test drive</button>
            <a
              className="btn-outline"
              href={whatsappLink(whatsapp, vehicleWhatsAppMessage(featuredVehicle))}
              target="_blank"
              rel="noreferrer"
            >
              WhatsApp
            </a>
          </div>
        </div>

        <div className="hero-highlight">
          <div className="hero-highlight-card glass-card">
            <div className="hero-highlight-title">Vehículos disponibles</div>
            <div className="hero-highlight-copy">{totalVehicles} unidades visibles para que encuentres la mejor opción.</div>
          </div>
          <div className="hero-highlight-card glass-card">
            <div className="hero-highlight-title">Atención personalizada</div>
            <div className="hero-highlight-copy">Asesoramiento directo para acompañarte en cada paso de la compra.</div>
          </div>
          <div className="hero-highlight-card glass-card">
            <div className="hero-highlight-title">Test drive coordinado</div>
            <div className="hero-highlight-copy">Pedí una prueba de manejo y confirmamos la visita telefónicamente.</div>
          </div>
        </div>
      </div>
    </section>
  )
}
