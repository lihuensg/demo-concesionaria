import React from 'react'
import { Routes, Route } from 'react-router-dom'
import PublicLayout from '../components/layout/PublicLayout'
import HomePage from '../pages/HomePage'
import VehiclesPage from '../pages/VehiclesPage'
import VehicleDetailPage from '../pages/VehicleDetailPage'
import LeadFormPage from '../pages/LeadFormPage'
import TestDrivePage from '../pages/TestDrivePage'
import NotFoundPage from '../pages/NotFoundPage'

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<PublicLayout />}>
        <Route index element={<HomePage />} />
        <Route path="vehiculos" element={<VehiclesPage />} />
        <Route path="vehiculos/:id" element={<VehicleDetailPage />} />
        <Route path="vehiculos/:id/consulta" element={<LeadFormPage />} />
        <Route path="vehiculos/:id/test-drive" element={<TestDrivePage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  )
}
