import React, { useState, useEffect } from 'react';
import { getTestDrives, createTestDrive, changeTestDriveStatus, deleteTestDrive } from '../api/testDrivesApi';
import { getVehicles } from '../api/vehiclesApi';
import { Plus, Search, MoreVertical, X } from 'lucide-react';
import { format } from 'date-fns';
import { es } from 'date-fns/locale';
import './TestDrivesPage.css';

const TestDrivesPage = () => {
  const [testDrives, setTestDrives] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  
  // Modal state
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [availableVehicles, setAvailableVehicles] = useState([]);
  const [formData, setFormData] = useState({
    customerName: '',
    phone: '',
    email: '',
    vehicleId: '',
    date: '',
    time: '',
    status: 'PENDING_CONFIRMATION',
    notes: ''
  });

  const fetchTestDrives = async () => {
    setLoading(true);
    try {
      const data = await getTestDrives({ search, status: statusFilter });
      setTestDrives(data.data || data);
    } catch (error) {
      console.error('Error fetching test drives:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTestDrives();
  }, [search, statusFilter]);

  const loadVehiclesForModal = async () => {
    try {
      const data = await getVehicles();
      const vehiclesData = data.data || data;
      setAvailableVehicles(vehiclesData);
    } catch (error) {
      console.error('Error loading vehicles:', error);
    }
  };

  const handleOpenNewModal = () => {
    setFormData({
      customerName: '',
      phone: '',
      email: '',
      vehicleId: '',
      date: '',
      time: '',
      status: 'PENDING_CONFIRMATION',
      notes: ''
    });
    loadVehiclesForModal();
    setIsModalOpen(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await createTestDrive(formData);
      setIsModalOpen(false);
      fetchTestDrives();
    } catch (error) {
      console.error('Error creating test drive:', error);
      alert('Error al crear el test drive');
    }
  };

  const getStatusBadge = (status) => {
    switch (status) {
      case 'PENDING_CONFIRMATION': return <span className="td-badge badge-yellow">Pendiente de confirmación por teléfono</span>;
      case 'PENDING_VISIT': return <span className="td-badge badge-blue">Pendiente de visita</span>;
      case 'ABSENT': return <span className="td-badge badge-orange">Ausente</span>;
      case 'CANCELLED': return <span className="td-badge badge-red">Cancelado</span>;
      case 'COMPLETED': return <span className="td-badge badge-green">Completado</span>;
      default: return <span className="td-badge">{status}</span>;
    }
  };

  const tabs = [
    { id: '', label: 'Todos' },
    { id: 'PENDING_CONFIRMATION', label: 'Pendientes de confirmación' },
    { id: 'PENDING_VISIT', label: 'Pendientes de visita' },
    { id: 'ABSENT', label: 'Ausentes' },
    { id: 'CANCELLED', label: 'Cancelados' },
    { id: 'COMPLETED', label: 'Completados' }
  ];

  return (
    <div className="test-drives-page">
      <div className="page-header flex justify-between items-center">
        <div>
          <h1>Test Drives</h1>
          <p className="text-muted">Gestioná las solicitudes de prueba y el seguimiento de los clientes.</p>
        </div>
        <button className="btn btn-primary flex items-center gap-2" onClick={handleOpenNewModal}>
          <Plus size={18} /> Nuevo Test Drive
        </button>
      </div>

      <div className="td-filters">
        <div className="tabs-container">
          {tabs.map(tab => (
            <button 
              key={tab.id}
              className={`tab-btn ${statusFilter === tab.id ? 'active' : ''}`}
              onClick={() => setStatusFilter(tab.id)}
            >
              {tab.label}
            </button>
          ))}
        </div>
        <div className="search-input td-search">
          <Search size={18} className="text-muted" />
          <input 
            type="text" 
            placeholder="Buscar por nombre, teléfono o vehículo..." 
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>

      <div className="card">
        <div className="table-responsive">
          <table className="td-table">
            <thead>
              <tr>
                <th>Cliente</th>
                <th>Teléfono</th>
                <th>Vehículo</th>
                <th>Cuándo</th>
                <th>Estado</th>
                <th className="text-right">Acciones</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr><td colSpan="6" className="text-center py-8">Cargando...</td></tr>
              ) : testDrives.length === 0 ? (
                <tr><td colSpan="6" className="text-center py-8 text-muted">No se encontraron solicitudes.</td></tr>
              ) : (
                testDrives.map(td => (
                  <tr key={td.id}>
                    <td className="font-medium">{td.customerName}</td>
                    <td>{td.phone}</td>
                    <td>
                      <div className="text-sm">
                        {td.vehicle?.brand} {td.vehicle?.model}
                      </div>
                    </td>
                    <td>
                      <div className="text-sm">
                        {format(new Date(td.scheduledAt), "dd MMM yyyy, HH:mm", { locale: es })}
                      </div>
                    </td>
                    <td>{getStatusBadge(td.status)}</td>
                    <td className="text-right">
                      <button className="action-btn">
                        <MoreVertical size={16} />
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {isModalOpen && (
        <div className="modal-overlay">
          <div className="modal-container">
            <div className="modal-header">
              <h2>Nuevo Test Drive</h2>
              <button className="close-btn" onClick={() => setIsModalOpen(false)}>
                <X size={20} />
              </button>
            </div>
            
            <form onSubmit={handleSubmit} className="modal-body">
              <div className="form-grid">
                <div className="form-group">
                  <label>Nombre del cliente *</label>
                  <input required type="text" value={formData.customerName} onChange={e => setFormData({...formData, customerName: e.target.value})} />
                </div>
                
                <div className="form-group">
                  <label>Teléfono *</label>
                  <input required type="text" value={formData.phone} onChange={e => setFormData({...formData, phone: e.target.value})} />
                </div>
                
                <div className="form-group full-width">
                  <label>Email (Opcional)</label>
                  <input type="email" value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} />
                </div>
                
                <div className="form-group full-width">
                  <label>Vehículo *</label>
                  <select required value={formData.vehicleId} onChange={e => setFormData({...formData, vehicleId: Number(e.target.value)})}>
                    <option value="">Selecciona un vehículo...</option>
                    {availableVehicles.map(v => (
                      <option key={v.id} value={v.id}>{v.brand} {v.model} ({v.year})</option>
                    ))}
                  </select>
                </div>
                
                <div className="form-group">
                  <label>Fecha *</label>
                  <input required type="date" value={formData.date} onChange={e => setFormData({...formData, date: e.target.value})} />
                </div>
                
                <div className="form-group">
                  <label>Hora *</label>
                  <input required type="time" value={formData.time} onChange={e => setFormData({...formData, time: e.target.value})} />
                </div>
                
                <div className="form-group full-width">
                  <label>Notas</label>
                  <textarea rows="3" value={formData.notes} onChange={e => setFormData({...formData, notes: e.target.value})}></textarea>
                </div>
              </div>
              
              <div className="modal-footer">
                <button type="button" className="btn" onClick={() => setIsModalOpen(false)}>Cancelar</button>
                <button type="submit" className="btn btn-primary">Crear test drive</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default TestDrivesPage;
