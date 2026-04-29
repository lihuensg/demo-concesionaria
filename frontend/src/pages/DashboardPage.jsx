import React, { useEffect, useState } from 'react';
import { getDashboardSummary, getSalesByWeek, getRecentLeads } from '../api/dashboardApi';
import { formatDistanceToNow } from 'date-fns';
import { es } from 'date-fns/locale';
import { CarFront, Tag, MessageSquare, Users } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import { Link } from 'react-router-dom';
import './DashboardPage.css';

const DashboardPage = () => {
  const [summary, setSummary] = useState(null);
  const [sales, setSales] = useState([]);
  const [leads, setLeads] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [summaryData, salesData, leadsData] = await Promise.all([
          getDashboardSummary(),
          getSalesByWeek(),
          getRecentLeads(3)
        ]);
        setSummary(summaryData);
        setSales(salesData);
        setLeads(leadsData);
      } catch (error) {
        console.error('Error fetching dashboard data:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  if (loading) {
    return <div>Cargando dashboard...</div>;
  }

  return (
    <div className="dashboard-page">
      <div className="page-header">
        <h1>Dashboard</h1>
        <p className="text-muted">Resumen de actividad de tu concesionaria.</p>
      </div>

      <div className="summary-cards">
        <div className="card">
          <div className="card-content">
            <div className="card-info">
              <span className="card-label">Vehículos publicados</span>
              <span className="card-value">{summary?.publishedVehicles || 0}</span>
            </div>
            <div className="card-icon bg-blue-100 text-blue-600">
              <CarFront size={24} />
            </div>
          </div>
        </div>
        
        <div className="card">
          <div className="card-content">
            <div className="card-info">
              <span className="card-label">Ventas (Mes)</span>
              <span className="card-value">{summary?.monthlySales || 0}</span>
            </div>
            <div className="card-icon bg-green-100 text-green-600">
              <Tag size={24} />
            </div>
          </div>
        </div>
        
        <div className="card">
          <div className="card-content">
            <div className="card-info">
              <span className="card-label">Consultas (Mes)</span>
              <span className="card-value">{summary?.monthlyQueries || 0}</span>
            </div>
            <div className="card-icon bg-purple-100 text-purple-600">
              <MessageSquare size={24} />
            </div>
          </div>
        </div>
        
        <div className="card">
          <div className="card-content">
            <div className="card-info">
              <span className="card-label">Leads activos</span>
              <span className="card-value">{summary?.activeLeads || 0}</span>
            </div>
            <div className="card-icon bg-orange-100 text-orange-600">
              <Users size={24} />
            </div>
          </div>
        </div>
      </div>

      <div className="dashboard-grid">
        <div className="chart-container card">
          <h2 className="card-title">Ventas por semana (Mes actual)</h2>
          <div className="chart-wrapper">
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={sales} margin={{ top: 20, right: 30, left: 0, bottom: 5 }}>
                <XAxis dataKey="week" tickLine={false} axisLine={false} />
                <YAxis tickLine={false} axisLine={false} allowDecimals={false} />
                <Tooltip cursor={{fill: 'transparent'}} contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)' }} />
                <Bar dataKey="sales" fill="#3b82f6" radius={[4, 4, 0, 0]} barSize={40} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="recent-leads card">
          <div className="card-header flex justify-between items-center">
            <h2 className="card-title">Leads recientes</h2>
            <Link to="/leads" className="text-primary text-sm font-medium">Ver todos</Link>
          </div>
          <div className="leads-list">
            {leads.length === 0 ? (
              <p className="text-muted text-sm py-4">No hay leads recientes.</p>
            ) : (
              leads.map(lead => (
                <div key={lead.id} className="lead-item">
                  <div className="lead-header flex justify-between">
                    <span className="lead-name font-medium">{lead.fullName}</span>
                    <span className="badge badge-blue">NUEVO</span>
                  </div>
                  <div className="lead-vehicle text-sm text-muted mb-1">
                    {lead.vehicle?.brand} {lead.vehicle?.model} {lead.vehicle?.year}
                  </div>
                  <p className="lead-message text-sm mb-2 line-clamp-2">
                    {lead.message || 'Sin mensaje.'}
                  </p>
                  <div className="lead-time text-xs text-muted text-right">
                    hace {formatDistanceToNow(new Date(lead.createdAt), { locale: es })}
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;
