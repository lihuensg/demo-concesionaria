import React, { useState } from 'react';
import { X, Check, Image as ImageIcon, Star } from 'lucide-react';
import { createVehicle, updateVehicle } from '../../api/vehiclesApi';
import './AddVehicleWizard.css';

const AddVehicleWizard = ({ initialData, onClose, onSuccess }) => {
  const [currentStep, setCurrentStep] = useState(1);
  const [loading, setLoading] = useState(false);
  
  const [formData, setFormData] = useState(() => {
    if (initialData) {
      return {
        brand: initialData.brand || '',
        model: initialData.model || '',
        year: initialData.year || new Date().getFullYear(),
        price: initialData.price || '',
        mileage: initialData.mileage || '',
        status: initialData.status || 'AVAILABLE',
        description: initialData.description || '',
        mainImageUrl: initialData.mainImageUrl || '',
        isFeatured: initialData.isFeatured || false,
        promotionTag: initialData.promotionTag || 'NONE'
      };
    }
    return {
      brand: '',
      model: '',
      year: new Date().getFullYear(),
      price: '',
      mileage: '',
      status: 'AVAILABLE',
      description: '',
      mainImageUrl: '',
      isFeatured: false,
      promotionTag: 'NONE'
    };
  });

  const handleNext = () => {
    if (currentStep < 4) setCurrentStep(currentStep + 1);
  };

  const handleBack = () => {
    if (currentStep > 1) setCurrentStep(currentStep - 1);
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSubmit = async () => {
    setLoading(true);
    try {
      const payload = {
        ...formData,
        year: parseInt(formData.year) || new Date().getFullYear(),
        price: parseFloat(formData.price) || 0,
        mileage: parseInt(formData.mileage) || 0
      };
      
      if (initialData && initialData.id) {
        await updateVehicle(initialData.id, payload);
      } else {
        await createVehicle(payload);
      }
      onSuccess();
    } catch (error) {
      console.error('Error creating vehicle:', error);
      alert('Hubo un error al guardar el vehículo.');
    } finally {
      setLoading(false);
    }
  };

  const formatPreviewPrice = (price) => {
    const val = parseFloat(price);
    if (isNaN(val)) return '$ 0';
    return new Intl.NumberFormat('es-AR', {
      style: 'currency',
      currency: 'ARS',
      maximumFractionDigits: 0
    }).format(val);
  };

  return (
    <div className="wizard-overlay">
      <div className="wizard-container">
        
        <div className="wizard-header">
          <div className="flex items-center gap-4">
            <button className="back-arrow-btn" onClick={onClose}><X size={20}/></button>
            <div>
              <h2>{initialData ? 'Editar vehículo' : 'Nuevo vehículo'}</h2>
              <p className="text-muted text-sm">{initialData ? 'Modificá los datos del vehículo seleccionado.' : 'Completá los pasos para publicar un vehículo en tu inventario.'}</p>
            </div>
          </div>
          <button className="text-muted flex items-center gap-1 hover:text-main" onClick={onClose}>
            <X size={16} /> Cancelar
          </button>
        </div>

        <div className="wizard-stepper">
          <div className={`step ${currentStep >= 1 ? 'active' : ''} ${currentStep > 1 ? 'completed' : ''}`}>
            <div className="step-circle">{currentStep > 1 ? <Check size={14} /> : '1'}</div>
            <div className="step-text">
              <strong>Datos básicos</strong>
              <span>Marca, modelo, año y precio</span>
            </div>
          </div>
          <div className="step-line"></div>
          
          <div className={`step ${currentStep >= 2 ? 'active' : ''} ${currentStep > 2 ? 'completed' : ''}`}>
            <div className="step-circle">{currentStep > 2 ? <Check size={14} /> : '2'}</div>
            <div className="step-text">
              <strong>Detalles</strong>
              <span>Kilometraje, estado y descripción</span>
            </div>
          </div>
          <div className="step-line"></div>

          <div className={`step ${currentStep >= 3 ? 'active' : ''} ${currentStep > 3 ? 'completed' : ''}`}>
            <div className="step-circle">{currentStep > 3 ? <Check size={14} /> : '3'}</div>
            <div className="step-text">
              <strong>Imágenes</strong>
              <span>Galería y foto principal</span>
            </div>
          </div>
          <div className="step-line"></div>

          <div className={`step ${currentStep >= 4 ? 'active' : ''}`}>
            <div className="step-circle">4</div>
            <div className="step-text">
              <strong>Publicación</strong>
              <span>Etiquetas y resumen final</span>
            </div>
          </div>
        </div>

        <div className="wizard-body">
          {currentStep === 1 && (
            <div className="step-content">
              <h3>Datos básicos del vehículo</h3>
              <p className="text-muted text-sm mb-6">Esta información es lo primero que verán los clientes en la lista.</p>
              
              <div className="form-grid">
                <div className="form-group">
                  <label>Marca</label>
                  <input type="text" name="brand" value={formData.brand} onChange={handleChange} placeholder="Ej: Toyota" />
                </div>
                <div className="form-group">
                  <label>Modelo</label>
                  <input type="text" name="model" value={formData.model} onChange={handleChange} placeholder="Ej: Corolla XEI" />
                </div>
                <div className="form-group">
                  <label>Año</label>
                  <input type="number" name="year" value={formData.year} onChange={handleChange} />
                </div>
                <div className="form-group">
                  <label>Precio (ARS)</label>
                  <input type="number" name="price" value={formData.price} onChange={handleChange} placeholder="0" />
                  <span className="help-text">Ingresá el precio en pesos. Lo formateamos automáticamente.</span>
                </div>
              </div>
            </div>
          )}

          {currentStep === 2 && (
            <div className="step-content">
              <h3>Detalles del vehículo</h3>
              <p className="text-muted text-sm mb-6">Cuanto más completo el detalle, más rápido se vende.</p>
              
              <div className="form-grid">
                <div className="form-group">
                  <label>Kilometraje</label>
                  <input type="number" name="mileage" value={formData.mileage} onChange={handleChange} placeholder="0" />
                  <span className="help-text">Si es 0 km, dejalo en cero.</span>
                </div>
                <div className="form-group">
                  <label>Estado</label>
                  <select name="status" value={formData.status} onChange={handleChange}>
                    <option value="AVAILABLE">Disponible</option>
                    <option value="RESERVED">Reservado</option>
                    <option value="SOLD">Vendido</option>
                  </select>
                  <span className="help-text">Solo los disponibles aparecen como activos en el listado.</span>
                </div>
                <div className="form-group full-width">
                  <div className="flex justify-between">
                    <label>Descripción</label>
                    <span className="text-xs text-muted">{formData.description.length} caracteres</span>
                  </div>
                  <textarea 
                    name="description" 
                    rows="4" 
                    value={formData.description} 
                    onChange={handleChange} 
                    placeholder="Ej: Único dueño, service oficial al día, equipamiento full..."
                  ></textarea>
                  <span className="help-text">Mencioná equipamiento, mantenimiento y todo lo que destaque al vehículo.</span>
                </div>
              </div>
            </div>
          )}

          {currentStep === 3 && (
            <div className="step-content">
              <h3>Imágenes del vehículo</h3>
              <p className="text-muted text-sm mb-6">Las publicaciones con buenas fotos venden hasta 3 veces más rápido.</p>
              
              {/* Para simplificar en esta demo, permitimos cargar la URL directamente */}
              <div className="image-upload-area">
                {!formData.mainImageUrl ? (
                  <div className="upload-placeholder">
                    <div className="icon-circle"><ImageIcon size={24} className="text-muted" /></div>
                    <strong>Agregá la URL de una imagen</strong>
                    <p className="text-muted text-sm mb-4">Pega el link de una imagen externa para usar como principal.</p>
                    <input 
                      type="text" 
                      name="mainImageUrl" 
                      value={formData.mainImageUrl} 
                      onChange={handleChange} 
                      className="url-input"
                      placeholder="https://ejemplo.com/auto.jpg"
                    />
                  </div>
                ) : (
                  <div className="image-preview-box">
                    <img src={formData.mainImageUrl} alt="Preview" />
                    <button className="remove-img-btn" onClick={() => setFormData({...formData, mainImageUrl: ''})}><X size={16}/></button>
                  </div>
                )}
              </div>
            </div>
          )}

          {currentStep === 4 && (
            <div className="step-content">
              <h3>Publicación y resumen</h3>
              <p className="text-muted text-sm mb-6">Resaltá el vehículo y revisá cómo se va a ver antes de guardar.</p>
              
              <div className="publication-grid">
                <div className="publication-options">
                  <div className={`feature-toggle ${formData.isFeatured ? 'active' : ''}`} onClick={() => setFormData({...formData, isFeatured: !formData.isFeatured})}>
                    <div className="feature-icon"><Star size={20} fill={formData.isFeatured ? 'currentColor' : 'none'} /></div>
                    <div className="feature-text">
                      <strong>Destacar vehículo</strong>
                      <p>Aparece primero en el listado y en la home con un sello especial.</p>
                    </div>
                    <div className="toggle-badge">{formData.isFeatured ? 'Activado' : 'Desactivado'}</div>
                  </div>

                  <div className="tags-section">
                    <label>Etiqueta promocional</label>
                    <p className="text-muted text-sm mb-3">Opcional. Ayuda a captar la atención del cliente.</p>
                    <div className="tags-grid">
                      <button type="button" className={`tag-btn ${formData.promotionTag === 'NONE' ? 'active' : ''}`} onClick={() => setFormData({...formData, promotionTag: 'NONE'})}>Sin etiqueta</button>
                      <button type="button" className={`tag-btn ${formData.promotionTag === 'OPPORTUNITY' ? 'active' : ''}`} onClick={() => setFormData({...formData, promotionTag: 'OPPORTUNITY'})}>Oportunidad</button>
                      <button type="button" className={`tag-btn ${formData.promotionTag === 'NEW_ARRIVAL' ? 'active' : ''}`} onClick={() => setFormData({...formData, promotionTag: 'NEW_ARRIVAL'})}>Nuevo ingreso</button>
                      <button type="button" className={`tag-btn ${formData.promotionTag === 'OFFER' ? 'active' : ''}`} onClick={() => setFormData({...formData, promotionTag: 'OFFER'})}>Oferta</button>
                      <button type="button" className={`tag-btn ${formData.promotionTag === 'PREMIUM' ? 'active' : ''}`} onClick={() => setFormData({...formData, promotionTag: 'PREMIUM'})}>Premium</button>
                    </div>
                  </div>
                </div>

                <div className="preview-section">
                  <label className="preview-label">VISTA PREVIA</label>
                  <div className="vehicle-card preview-card">
                    <div className="vehicle-image-container">
                      <span className="vehicle-badge badge-green">DISPONIBLE</span>
                      {formData.isFeatured && <span className="vehicle-badge featured-badge"><Star size={10} fill="currentColor"/> DESTACADO</span>}
                      <img 
                        src={formData.mainImageUrl || 'https://via.placeholder.com/400x250?text=Sin+Imagen'} 
                        alt="Preview" 
                        className="vehicle-image"
                      />
                    </div>
                    <div className="vehicle-details">
                      <div className="vehicle-header">
                        <h3 className="vehicle-title">{formData.brand || 'Marca'} {formData.model || 'Modelo'}</h3>
                        <span className="vehicle-price">{formatPreviewPrice(formData.price)}</span>
                      </div>
                      <div className="vehicle-meta">
                        <span>{formData.year || new Date().getFullYear()}</span>
                      </div>
                      <div className="preview-desc text-sm text-muted mb-4 line-clamp-2">
                        {formData.description || 'Sin descripción'}
                      </div>
                      <div className="vehicle-footer text-muted text-sm">
                        <span className="flex items-center gap-1">
                          {formData.mileage || 0} km
                        </span>
                        <span className="flex items-center gap-1">
                          Sucursal Central
                        </span>
                      </div>
                    </div>
                  </div>
                  <p className="text-xs text-muted mt-2 text-center">Así se va a ver el vehículo en el listado público.</p>
                </div>
              </div>
            </div>
          )}
        </div>

        <div className="wizard-footer">
          <button className="btn btn-ghost" onClick={handleBack} disabled={currentStep === 1}>
            &larr; Atrás
          </button>
          
          <div className="flex items-center gap-4">
            <span className="text-sm text-muted">Paso {currentStep} de 4</span>
            {currentStep < 4 ? (
              <button className="btn btn-primary" onClick={handleNext}>
                Siguiente &rarr;
              </button>
            ) : (
              <button className="btn btn-primary flex items-center gap-2" onClick={handleSubmit} disabled={loading}>
                {loading ? 'Guardando...' : initialData ? 'Guardar cambios' : 'Publicar vehículo'}
              </button>
            )}
          </div>
        </div>

      </div>
    </div>
  );
};

export default AddVehicleWizard;
