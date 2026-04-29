import React, { useState, useEffect } from 'react';
import { getSettings, updateSettings } from '../api/settingsApi';
import { Save } from 'lucide-react';
import './SettingsPage.css';

const SettingsPage = () => {
  const [formData, setFormData] = useState({
    dealershipName: '',
    whatsapp: '',
    address: '',
    province: ''
  });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    const fetchSettings = async () => {
      try {
        const data = await getSettings();
        if (data) {
          setFormData({
            dealershipName: data.dealershipName || '',
            whatsapp: data.whatsapp || '',
            address: data.address || '',
            province: data.province || ''
          });
        }
      } catch (error) {
        console.error('Error fetching settings:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchSettings();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      await updateSettings(formData);
      alert('Configuración guardada correctamente.');
    } catch (error) {
      console.error('Error saving settings:', error);
      alert('Error al guardar la configuración.');
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <div className="py-8">Cargando configuración...</div>;

  return (
    <div className="settings-page">
      <div className="page-header">
        <h1>Configuración</h1>
        <p className="text-muted">Ajusta los datos y preferencias de tu concesionaria.</p>
      </div>

      <div className="card settings-card">
        <form onSubmit={handleSubmit} className="settings-form">
          <div className="form-group">
            <label>Nombre de la concesionaria *</label>
            <input 
              required 
              type="text" 
              value={formData.dealershipName} 
              onChange={e => setFormData({...formData, dealershipName: e.target.value})} 
            />
          </div>
          
          <div className="form-group">
            <label>WhatsApp (con código de país) *</label>
            <input 
              required 
              type="text" 
              placeholder="Ej: +5491112345678"
              value={formData.whatsapp} 
              onChange={e => setFormData({...formData, whatsapp: e.target.value})} 
            />
          </div>
          
          <div className="form-group full-width">
            <label>Dirección</label>
            <input 
              type="text" 
              value={formData.address} 
              onChange={e => setFormData({...formData, address: e.target.value})} 
            />
          </div>
          
          <div className="form-group">
            <label>Provincia</label>
            <input 
              type="text" 
              value={formData.province} 
              onChange={e => setFormData({...formData, province: e.target.value})} 
            />
          </div>
          
          <div className="settings-footer">
            <button type="submit" className="btn btn-primary flex items-center gap-2" disabled={saving}>
              <Save size={18} /> {saving ? 'Guardando...' : 'Guardar configuración'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default SettingsPage;
