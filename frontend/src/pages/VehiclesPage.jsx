import React, { useState, useEffect } from 'react';
import { getVehicles, deleteVehicle } from '../api/vehiclesApi';
import { Plus, Search, MapPin, MoreVertical } from 'lucide-react';
import AddVehicleWizard from '../components/vehicles/AddVehicleWizard';
import Toast from '../components/common/Toast';
import './VehiclesPage.css';

const VehiclesPage = () => {
  const [vehicles, setVehicles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('');
  const [openDropdownId, setOpenDropdownId] = useState(null);
  const [vehicleToEdit, setVehicleToEdit] = useState(null);
  
  const [isWizardOpen, setIsWizardOpen] = useState(false);
  const [toastInfo, setToastInfo] = useState(null);

  const fetchVehicles = async () => {
    setLoading(true);
    try {
      const data = await getVehicles({ search, status });
      setVehicles(data.data || data); // Dependiendo si viene paginado
    } catch (error) {
      console.error('Error fetching vehicles:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchVehicles();
  }, [search, status]);

  // Cierra el dropdown si se hace click fuera
  useEffect(() => {
    const handleClickOutside = () => setOpenDropdownId(null);
    window.addEventListener('click', handleClickOutside);
    return () => window.removeEventListener('click', handleClickOutside);
  }, []);

  const handleDelete = async (e, id) => {
    e.stopPropagation();
    setOpenDropdownId(null);
    if (window.confirm('¿Seguro que deseas eliminar este vehículo? Esta acción no se puede deshacer.')) {
      try {
        await deleteVehicle(id);
        setToastInfo({ message: 'Vehículo eliminado', type: 'success' });
        fetchVehicles();
      } catch (error) {
        console.error('Error deleting vehicle:', error);
        setToastInfo({ message: 'Error al eliminar vehículo', type: 'error' });
      }
    }
  };

  const handleEdit = (e, vehicle) => {
    e.stopPropagation();
    setOpenDropdownId(null);
    setVehicleToEdit(vehicle);
    setIsWizardOpen(true);
  };

  const toggleDropdown = (e, id) => {
    e.stopPropagation();
    setOpenDropdownId(openDropdownId === id ? null : id);
  };

  const formatPrice = (price) => {
    return new Intl.NumberFormat('es-AR', {
      style: 'currency',
      currency: 'ARS',
      maximumFractionDigits: 0
    }).format(price);
  };

  const getStatusBadge = (status) => {
    switch (status) {
      case 'AVAILABLE': return <span className="vehicle-badge badge-green">DISPONIBLE</span>;
      case 'RESERVED': return <span className="vehicle-badge badge-yellow">RESERVADO</span>;
      case 'SOLD': return <span className="vehicle-badge badge-red">VENDIDO</span>;
      default: return null;
    }
  };

  return (
    <div className="vehicles-page">
      <div className="page-header flex justify-between items-center">
        <div>
          <h1>Vehículos</h1>
          <p className="text-muted">Gestiona el inventario de tu concesionaria.</p>
        </div>
        <button 
          className="btn btn-primary flex items-center gap-2" 
          onClick={() => {
            setVehicleToEdit(null);
            setIsWizardOpen(true);
          }}
        >
          <Plus size={18} /> Agregar Vehículo
        </button>
      </div>

      <div className="filters-bar">
        <div className="search-input">
          <Search size={18} className="text-muted" />
          <input 
            type="text" 
            placeholder="Buscar por marca o modelo..." 
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <select 
          className="status-select"
          value={status}
          onChange={(e) => setStatus(e.target.value)}
        >
          <option value="">Todos los estados</option>
          <option value="AVAILABLE">Disponibles</option>
          <option value="RESERVED">Reservados</option>
          <option value="SOLD">Vendidos</option>
        </select>
      </div>

      {loading ? (
        <div className="flex justify-center py-8">Cargando vehículos...</div>
      ) : (
        <div className="vehicles-grid">
          {vehicles.map(vehicle => (
            <div key={vehicle.id} className="vehicle-card">
              <div className="vehicle-image-container">
                {getStatusBadge(vehicle.status)}
                
                <div style={{ position: 'absolute', top: '0.75rem', right: '0.75rem', zIndex: 2 }}>
                  <button 
                    className="vehicle-menu-btn" 
                    style={{ position: 'relative', top: 0, right: 0 }}
                    onClick={(e) => toggleDropdown(e, vehicle.id)}
                  >
                    <MoreVertical size={18} />
                  </button>
                  
                  {openDropdownId === vehicle.id && (
                    <div className="dropdown-menu" style={{ display: 'block', top: '100%', right: 0, marginTop: '0.25rem' }}>
                      <button onClick={(e) => handleEdit(e, vehicle)}>
                        Editar
                      </button>
                      <button className="text-danger" onClick={(e) => handleDelete(e, vehicle.id)}>
                        Eliminar
                      </button>
                    </div>
                  )}
                </div>

                <img 
                  src={vehicle.mainImageUrl || 'https://via.placeholder.com/400x250?text=Sin+Imagen'} 
                  alt={`${vehicle.brand} ${vehicle.model}`} 
                  className="vehicle-image"
                />
              </div>
              <div className="vehicle-details">
                <div className="vehicle-header">
                  <h3 className="vehicle-title">{vehicle.brand} {vehicle.model}</h3>
                  <span className="vehicle-price">{formatPrice(vehicle.price)}</span>
                </div>
                <div className="vehicle-meta">
                  <span>{vehicle.year}</span>
                </div>
                <div className="vehicle-footer text-muted text-sm">
                  <span className="flex items-center gap-1">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
                    {vehicle.mileage.toLocaleString('es-AR')} km
                  </span>
                  <span className="flex items-center gap-1">
                    <MapPin size={14} />
                    Sucursal Central
                  </span>
                </div>
              </div>
            </div>
          ))}
          {vehicles.length === 0 && (
            <div className="col-span-full text-center py-8 text-muted">
              No se encontraron vehículos.
            </div>
          )}
        </div>
      )}

      {isWizardOpen && (
        <AddVehicleWizard 
          initialData={vehicleToEdit}
          onClose={() => {
            setIsWizardOpen(false);
            setVehicleToEdit(null);
          }} 
          onSuccess={() => {
            setIsWizardOpen(false);
            setVehicleToEdit(null);
            setToastInfo({ message: vehicleToEdit ? 'Vehículo actualizado' : 'Vehículo agregado', type: 'success' });
            fetchVehicles();
          }} 
        />
      )}

      {toastInfo && (
        <Toast 
          message={toastInfo.message} 
          type={toastInfo.type} 
          onClose={() => setToastInfo(null)} 
        />
      )}
    </div>
  );
};

export default VehiclesPage;
