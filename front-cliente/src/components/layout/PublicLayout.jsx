import React, { useEffect, useState } from 'react'
import { Outlet } from 'react-router-dom'
import PublicNavbar from './PublicNavbar'
import PublicFooter from './PublicFooter'
import { getSettings } from '../../api/publicApi'

export default function PublicLayout() {
  const [settings, setSettings] = useState(null)

  useEffect(() => {
    getSettings()
      .then((s) => {
        setSettings(s)
        // set CSS variable for primary color
        if (s && s.primaryColor) {
          document.documentElement.style.setProperty('--primary', s.primaryColor)
        }
      })
      .catch(() => {})
  }, [])

  return (
    <div className="public-app">
      <PublicNavbar settings={settings} />
      <main className="public-main public-shell">
        <div className="container">
          <Outlet context={{ settings }} />
        </div>
      </main>
      <PublicFooter settings={settings} />
    </div>
  )
}
