import React from 'react'
import { Link } from 'react-router-dom'
import { whatsappLink } from '../../utils/whatsapp'

export default function PublicFooter({ settings }) {
  const whatsapp = settings?.whatsapp || ''

  return (
    <footer className="footer">
      <div className="container footer-card">
        <div className="footer-grid">
          <div>
            <h3 className="footer-title">{settings?.dealershipName || 'Concesionaria'}</h3>
            <p className="section-copy">
              Vehículos seleccionados, asesoramiento personalizado y una experiencia de compra clara y confiable.
            </p>
            <div className="cta-actions" style={{ marginTop: 18 }}>
              <a className="btn" href={whatsappLink(whatsapp, 'Hola, quiero consultar por los vehículos disponibles.')} target="_blank" rel="noreferrer">WhatsApp</a>
              <Link className="btn-ghost" to="/vehiculos">Ver catálogo</Link>
            </div>
          </div>

          <div>
            <h4 className="footer-title">Contacto</h4>
            <ul className="footer-list" style={{ marginTop: 14 }}>
              <li><strong>WhatsApp:</strong> {settings?.whatsapp || '—'}</li>
              <li><strong>Dirección:</strong> {settings?.address || '—'}</li>
              <li><strong>Provincia:</strong> {settings?.province || '—'}</li>
            </ul>
          </div>

          <div>
            <h4 className="footer-title">Links rápidos</h4>
            <ul className="footer-list" style={{ marginTop: 14 }}>
              <li><Link to="/">Inicio</Link></li>
              <li><Link to="/vehiculos">Vehículos</Link></li>
              <li><Link to="/vehiculos">Test Drive</Link></li>
              <li><a href={whatsappLink(whatsapp)}>Contacto por WhatsApp</a></li>
            </ul>
          </div>
        </div>

        <div className="footer-copy">
          © {new Date().getFullYear()} {settings?.dealershipName || 'Concesionaria'} · Todos los derechos reservados.
        </div>
      </div>
    </footer>
  )
}
