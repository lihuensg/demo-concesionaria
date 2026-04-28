import React from 'react'

function IconMark() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M5 13.5l4.5-4.5 3 3L19 6.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M19 6.5v4h-4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

const benefits = [
  {
    title: 'Vehículos verificados',
    copy: 'Stock seleccionado y presentado de forma clara para que compres con más confianza.',
  },
  {
    title: 'Atención personalizada',
    copy: 'Te asesoramos por WhatsApp o teléfono para ayudarte a elegir la mejor opción.',
  },
  {
    title: 'Test drive coordinado',
    copy: 'Agendá una visita y probá el vehículo antes de tomar una decisión.',
  },
  {
    title: 'Compra segura',
    copy: 'Una experiencia de compra simple, clara y profesional desde el primer contacto.',
  },
]

export default function BenefitsSection() {
  return (
    <section className="section-block benefits-section">
      <div className="section-header">
        <h2 className="section-heading">Por qué elegirnos</h2>
        <p className="section-copy">Una experiencia comercial moderna, ordenada y pensada para transmitir confianza.</p>
      </div>

      <div className="benefits-grid">
        {benefits.map((benefit) => (
          <article key={benefit.title} className="benefit-card">
            <div className="benefit-icon">
              <IconMark />
            </div>
            <h3 className="benefit-title">{benefit.title}</h3>
            <p className="benefit-copy">{benefit.copy}</p>
          </article>
        ))}
      </div>
    </section>
  )
}
