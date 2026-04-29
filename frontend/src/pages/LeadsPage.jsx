import React, { useState, useEffect } from 'react';
import { getLeads, changeLeadStatus } from '../api/leadsApi';
import { Search, MoreVertical, X, ExternalLink } from 'lucide-react';
import { format } from 'date-fns';
import { es } from 'date-fns/locale';
import './LeadsPage.css';

const LeadsPage = () => {
  const [leads, setLeads] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  
  // Modal state
  const [selectedLead, setSelectedLead] = useState(null);

  const fetchLeads = async () => {
    setLoading(true);
    try {
      const data = await getLeads({ search, status: statusFilter });
      setLeads(data.data || data);
    } catch (error) {
      console.error('Error fetching leads:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchLeads();
  }, [search, statusFilter]);

  const handleStatusChange = async (leadId, newStatus) => {
    try {
      await changeLeadStatus(leadId, newStatus);
      if (selectedLead && selectedLead.id === leadId) {
        setSelectedLead({ ...selectedLead, status: newStatus });
      }
      fetchLeads();
    } catch (error) {
      console.error('Error changing lead status:', error);
      alert('Error al cambiar el estado');
    }
  };

  const getStatusBadge = (status) => {
    switch (status) {
      case 'NEW': return <span className="lead-badge badge-blue">NUEVO</span>;
      case 'CONTACTED': return <span className="lead-badge badge-yellow">CONTACTADO</span>;
      case 'NEGOTIATION': return <span className="lead-badge badge-orange">EN NEGOCIACIÓN</span>;
      case 'CLOSED': return <span className="lead-badge badge-green">CERRADO</span>;
      default: return <span className="lead-badge">{status}</span>;
    }
  };

  return (
    <div className="leads-page">
      <div className="page-header">
        <h1>Leads</h1>
        <p className="text-muted">Administra las consultas y oportunidades de venta.</p>
      </div>

      <div className="filters-bar">
        <div className="search-input">
          <Search size={18} className="text-muted" />
          <input 
            type="text" 
            placeholder="Buscar por nombre, teléfono o vehículo..." 
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <select 
          className="status-select"
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
        >
          <option value="">Todos los estados</option>
          <option value="NEW">Nuevos</option>
          <option value="CONTACTED">Contactados</option>
          <option value="NEGOTIATION">En Negociación</option>
          <option value="CLOSED">Cerrados</option>
        </select>
      </div>

      <div className="card">
        <div className="table-responsive">
          <table className="leads-table">
            <thead>
              <tr>
                <th>Nombre</th>
                <th>Contacto</th>
                <th>Interés / Vehículo</th>
                <th>Fecha</th>
                <th>Estado</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr><td colSpan="5" className="text-center py-8">Cargando leads...</td></tr>
              ) : leads.length === 0 ? (
                <tr><td colSpan="5" className="text-center py-8 text-muted">No se encontraron leads.</td></tr>
              ) : (
                leads.map(lead => (
                  <tr key={lead.id} onClick={() => setSelectedLead(lead)} className="cursor-pointer hover-bg">
                    <td className="font-medium">{lead.fullName}</td>
                    <td>
                      <div className="text-sm">{lead.phone}</div>
                      <div className="text-xs text-muted">{lead.email}</div>
                    </td>
                    <td>
                      <div className="text-sm font-medium">
                        {lead.vehicle ? `${lead.vehicle.brand} ${lead.vehicle.model}` : 'Consulta general'}
                      </div>
                      <div className="text-xs text-muted truncate max-w-xs">
                        {lead.message}
                      </div>
                    </td>
                    <td>
                      <div className="text-sm">
                        {format(new Date(lead.createdAt), "dd MMM, HH:mm", { locale: es })}
                      </div>
                    </td>
                    <td>{getStatusBadge(lead.status)}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {selectedLead && (
        <div className="modal-overlay">
          <div className="modal-container lead-modal">
            <div className="modal-header">
              <h2>Detalles del Lead</h2>
              <button className="close-btn" onClick={() => setSelectedLead(null)}>
                <X size={20} />
              </button>
            </div>
            
            <div className="modal-body">
              <div className="lead-detail-grid">
                <div className="detail-group">
                  <label>Nombre</label>
                  <p className="font-medium">{selectedLead.fullName}</p>
                </div>
                <div className="detail-group">
                  <label>Teléfono</label>
                  <p>{selectedLead.phone}</p>
                </div>
                <div className="detail-group">
                  <label>Email</label>
                  <p>{selectedLead.email || 'No especificado'}</p>
                </div>
                <div className="detail-group">
                  <label>Fecha de consulta</label>
                  <p>{format(new Date(selectedLead.createdAt), "dd/MM/yyyy HH:mm")}</p>
                </div>
                
                <div className="detail-group full-width">
                  <label>Vehículo de interés</label>
                  <p className="font-medium">
                    {selectedLead.vehicle ? `${selectedLead.vehicle.brand} ${selectedLead.vehicle.model} (${selectedLead.vehicle.year})` : 'Ninguno especificado'}
                  </p>
                </div>
                
                <div className="detail-group full-width">
                  <label>Mensaje</label>
                  <div className="message-box">
                    {selectedLead.message || 'Sin mensaje adicional.'}
                  </div>
                </div>
                
                <div className="detail-group full-width status-change-section">
                  <label>Cambiar estado</label>
                  <select 
                    value={selectedLead.status} 
                    onChange={(e) => handleStatusChange(selectedLead.id, e.target.value)}
                    className="status-select w-full"
                  >
                    <option value="NEW">Nuevo</option>
                    <option value="CONTACTED">Contactado</option>
                    <option value="NEGOTIATION">En Negociación</option>
                    <option value="CLOSED">Cerrado</option>
                  </select>
                </div>
              </div>
            </div>
            
            <div className="modal-footer flex justify-between items-center">
              <a 
                href={`https://wa.me/${selectedLead.phone.replace(/\D/g, '')}`} 
                target="_blank" 
                rel="noreferrer"
                className="btn btn-primary flex items-center gap-2 bg-green-600 hover:bg-green-700"
              >
                <ExternalLink size={16} /> Contactar por WhatsApp
              </a>
              <button className="btn" onClick={() => setSelectedLead(null)}>Cerrar</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default LeadsPage;
