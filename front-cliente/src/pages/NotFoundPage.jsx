import React from 'react'
import { Link } from 'react-router-dom'

export default function NotFoundPage() {
  return (
    <div className="empty-state" style={{ textAlign: 'center' }}>
      <h1 style={{ marginTop: 0 }}>Página no encontrada</h1>
      <p className="muted">Probá volver al inicio o explorar el catálogo disponible.</p>
      <div className="cta-actions" style={{ justifyContent: 'center', marginTop: 18 }}>
        <Link className="btn btn-primary" to="/">Ir al inicio</Link>
        <Link className="btn-ghost" to="/vehiculos">Ver vehículos</Link>
      </div>
    </div>
  )
}
