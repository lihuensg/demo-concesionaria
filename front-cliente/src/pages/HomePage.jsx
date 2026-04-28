import React, { useEffect, useMemo, useState } from 'react'
import { useOutletContext } from 'react-router-dom'
import { getPublicVehicles } from '../api/publicApi'
import HeroSection from '../components/sections/HeroSection'
import FeaturedVehiclesSection from '../components/sections/FeaturedVehiclesSection'
import BenefitsSection from '../components/sections/BenefitsSection'
import CTASection from '../components/sections/CTASection'

export default function HomePage() {
  const { settings } = useOutletContext()
  const [allVehicles, setAllVehicles] = useState([])
  const [featuredVehicles, setFeaturedVehicles] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let mounted = true

    Promise.all([
      getPublicVehicles({}),
      getPublicVehicles({ featured: true }),
    ])
      .then(([all, featured]) => {
        if (!mounted) return
        setAllVehicles(all)
        setFeaturedVehicles(featured)
      })
      .catch(() => {
        if (!mounted) return
        setAllVehicles([])
        setFeaturedVehicles([])
      })
      .finally(() => {
        if (mounted) setLoading(false)
      })

    return () => {
      mounted = false
    }
  }, [])

  const highlightedVehicles = useMemo(() => {
    if (featuredVehicles.length > 0) return featuredVehicles.slice(0, 6)
    return allVehicles.slice(0, 6)
  }, [featuredVehicles, allVehicles])

  const heroVehicle = highlightedVehicles[0] || allVehicles[0] || null

  return (
    <div>
      <HeroSection
        settings={settings}
        featuredVehicle={heroVehicle}
        totalVehicles={allVehicles.length}
      />

      <div className="container">
        {loading ? (
          <div className="loading-state" style={{ marginTop: 28 }}>Cargando vehículos destacados…</div>
        ) : (
          <FeaturedVehiclesSection
            vehicles={highlightedVehicles}
            currency={settings?.currency || 'USD'}
          />
        )}

        <BenefitsSection />
      </div>

      <CTASection settings={settings} />
    </div>
  )
}
