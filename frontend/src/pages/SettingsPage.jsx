import { useEffect, useState } from 'react';
import Button from '../components/common/Button';
import Loader from '../components/common/Loader';
import Input from '../components/common/Input';
import Textarea from '../components/common/Textarea';
import { settingsApi } from '../api/settingsApi';
import { getErrorMessage, getFieldError } from '../utils/errors';

const emptySettings = {
  dealershipName: '',
  whatsapp: '',
  address: '',
  province: '',
};

export default function SettingsPage() {
  const [form, setForm] = useState(emptySettings);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);
  const [fieldErrors, setFieldErrors] = useState({});

  useEffect(() => {
    let alive = true;

    async function loadSettings() {
      try {
        const response = await settingsApi.get();
        if (alive) {
          setForm({
            dealershipName: response.dealershipName || '',
            whatsapp: response.whatsapp || '',
            address: response.address || '',
            province: response.province || '',
          });
        }
      } catch (caughtError) {
        if (alive) {
          setError(caughtError?.message || 'No se pudo cargar la configuración');
        }
      } finally {
        if (alive) {
          setLoading(false);
        }
      }
    }

    loadSettings();

    return () => {
      alive = false;
    };
  }, []);

  async function handleSubmit(event) {
    event.preventDefault();
    setSaving(true);
    setError(null);
    setSuccess(null);
    setFieldErrors({});

    try {
      await settingsApi.update(form);
      setSuccess('Configuración guardada correctamente');
    } catch (caughtError) {
      setError(getErrorMessage(caughtError, 'No se pudo guardar la configuración'));
      setFieldErrors(caughtError?.fieldErrors || {});
    } finally {
      setSaving(false);
    }
  }

  return (
    <section className="page-section">
      <div className="page-hero">
        <div>
          <h1>Configuración de la concesionaria</h1>
          <p>Actualizá los datos institucionales que se muestran en el panel.</p>
        </div>
      </div>

      <div className="page-card">
        <div className="page-card__body">
          {loading ? <Loader label="Cargando configuración" /> : null}
          {error ? <div className="alert alert--error">{error}</div> : null}
          {success ? <div className="alert alert--success">{success}</div> : null}

          {!loading ? (
            <form className="settings-form" onSubmit={handleSubmit}>
              <Input
                label="Nombre de la concesionaria"
                value={form.dealershipName}
                onChange={(event) => setForm((current) => ({ ...current, dealershipName: event.target.value }))}
                error={getFieldError({ fieldErrors }, 'dealershipName')}
                required
              />

              <Input
                label="WhatsApp con código de país"
                placeholder="+549..."
                value={form.whatsapp}
                onChange={(event) => setForm((current) => ({ ...current, whatsapp: event.target.value }))}
                error={getFieldError({ fieldErrors }, 'whatsapp')}
                required
              />

              <Textarea
                label="Dirección"
                value={form.address}
                onChange={(event) => setForm((current) => ({ ...current, address: event.target.value }))}
                error={getFieldError({ fieldErrors }, 'address')}
              />

              <Input
                label="Provincia"
                value={form.province}
                onChange={(event) => setForm((current) => ({ ...current, province: event.target.value }))}
                error={getFieldError({ fieldErrors }, 'province')}
              />

              <div className="form-actions">
                <Button type="submit" disabled={saving}>
                  {saving ? 'Guardando...' : 'Guardar configuración'}
                </Button>
              </div>
            </form>
          ) : null}
        </div>
      </div>
    </section>
  );
}
