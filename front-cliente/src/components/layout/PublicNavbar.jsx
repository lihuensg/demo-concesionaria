import React, { useState } from 'react'
import { Link } from 'react-router-dom'

export default function PublicNavbar({ settings }) {
  const name = settings?.dealershipName || 'Concesionaria'
  const whatsapp = settings?.whatsapp || ''
  const [open, setOpen] = useState(false)

  return (
    <header className="public-header">
      <div className="container nav-wrap">
        <div className="brand">
          <Link className="brand-link" to="/" onClick={() => setOpen(false)}>
            {settings?.logoUrl ? (
              <img src={settings.logoUrl} alt={name} className="brand-logo" />
            ) : (
              <span className="brand-mark" aria-hidden="true" />
            )}
            <span className="brand-copy">
              <span className="brand-name">{name}</span>
              <span className="brand-tag">Vehículos seleccionados y atención personalizada</span>
            </span>
          </Link>
        </div>

        <button className="nav-toggle" onClick={() => setOpen(!open)} aria-label="menu">{open ? '✕' : '☰'}</button>

        <nav className={`main-nav ${open ? 'is-open' : ''}`} onClick={() => setOpen(false)}>
          <div className="nav-links">
            <Link className="nav-link" to="/">Inicio</Link>
            <Link className="nav-link" to="/vehiculos">Vehículos</Link>
            <Link className="nav-link" to="/vehiculos">Test Drive</Link>
            <Link className="nav-link" to="/vehiculos">Contacto</Link>
          </div>
          <a className="nav-cta" href={`https://wa.me/${whatsapp.replace(/[^0-9]/g, '')}`} target="_blank" rel="noreferrer">WhatsApp</a>
        </nav>
      </div>
    </header>
  )
}
