import { useEffect, useMemo, useState } from 'react';
import Button from '../components/common/Button';
import Badge from '../components/common/Badge';
import EmptyState from '../components/common/EmptyState';
import Loader from '../components/common/Loader';
import Modal from '../components/common/Modal';
import Input from '../components/common/Input';
import Select from '../components/common/Select';
import { leadsApi } from '../api/leadsApi';
import { LEAD_STATUS_OPTIONS } from '../utils/constants';
import {
  formatDate,
  formatRelativeTime,
  formatVehicleTitle,
  getLeadStatusLabel,
  normalizeWhatsappUrl,
  toInputDate,
} from '../utils/formatters';

export default function LeadsPage() {
  const [leads, setLeads] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('');
  const [date, setDate] = useState('');
  const [selectedLead, setSelectedLead] = useState(null);
  const [selectedLeadLoading, setSelectedLeadLoading] = useState(false);
  const [leadStatusDraft, setLeadStatusDraft] = useState('NEW');
  const [savingStatus, setSavingStatus] = useState(false);

  const refreshLeads = useMemo(() => async () => {
    setLoading(true);
    setError(null);

    try {
      const response = await leadsApi.getAll({ search, status, date });
      setLeads(response);
    } catch (caughtError) {
      setError(caughtError?.message || 'No se pudieron cargar los leads');
    } finally {
      setLoading(false);
    }
  }, [search, status, date]);

  useEffect(() => {
    const timeoutId = window.setTimeout(() => {
      refreshLeads();
    }, 300);

    return () => window.clearTimeout(timeoutId);
  }, [refreshLeads]);

  async function openLeadDetail(lead) {
    setSelectedLeadLoading(true);
    setSelectedLead(lead);
    setLeadStatusDraft(lead.status || 'NEW');

    try {
      const detail = await leadsApi.getById(lead.id);
      setSelectedLead(detail);
      setLeadStatusDraft(detail.status || 'NEW');
    } catch {
      setSelectedLead(lead);
    } finally {
      setSelectedLeadLoading(false);
    }
  }

  async function saveLeadStatus() {
    if (!selectedLead) return;

    setSavingStatus(true);

    try {
      const updatedLead = await leadsApi.updateStatus(selectedLead.id, leadStatusDraft);
      setSelectedLead(updatedLead);
      await refreshLeads();
    } catch (caughtError) {
      setError(caughtError?.message || 'No se pudo actualizar el estado del lead');
    } finally {
      setSavingStatus(false);
    }
  }

  function closeModal() {
    setSelectedLead(null);
    setLeadStatusDraft('NEW');
  }

  return (
    <section className="page-section">
      <div className="page-hero">
        <div>
          <h1>Administración de leads</h1>
          <p>Consultas entrantes, estados del pipeline y contacto rápido por WhatsApp.</p>
        </div>
      </div>

      <div className="page-card">
        <div className="page-card__body">
          <div className="filters-grid">
            <Input
              label="Buscar por nombre, teléfono o vehículo"
              placeholder="Juan, +54, Corolla..."
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />

            <Select label="Estado" value={status} onChange={(event) => setStatus(event.target.value)}>
              {LEAD_STATUS_OPTIONS.map((option) => (
                <option key={option.value || 'all'} value={option.value}>
                  {option.label}
                </option>
              ))}
            </Select>

            <Input
              label="Fecha"
              type="date"
              value={date}
              onChange={(event) => setDate(event.target.value)}
            />

            <Button variant="secondary" onClick={refreshLeads}>
              Refrescar
            </Button>
          </div>
        </div>
      </div>

      {loading ? <Loader label="Cargando leads" /> : null}
      {error ? <div className="alert alert--error">{error}</div> : null}

      {!loading && leads.length > 0 ? (
        <div className="page-card">
          <div className="page-card__body table-wrap">
            <table className="table">
              <thead>
                <tr>
                  <th>Nombre</th>
                  <th>Contacto</th>
                  <th>Interés</th>
                  <th>Fecha</th>
                  <th>Estado</th>
                </tr>
              </thead>
              <tbody>
                {leads.map((lead) => (
                  <tr key={lead.id} onClick={() => openLeadDetail(lead)}>
                    <td>{lead.fullName}</td>
                    <td>
                      <div className="table-card__meta">
                        <span>{lead.phone}</span>
                        <span>{lead.email || 'Sin email'}</span>
                      </div>
                    </td>
                    <td>{formatVehicleTitle(lead.vehicle) || 'Consulta general'}</td>
                    <td>
                      <div className="table-card__meta">
                        <span>{formatDate(lead.createdAt)}</span>
                        <span>{formatRelativeTime(lead.createdAt)}</span>
                      </div>
                    </td>
                    <td>
                      <Badge tone={lead.status === 'NEW' ? 'orange' : lead.status === 'CONTACTED' ? 'blue' : lead.status === 'NEGOTIATION' ? 'violet' : 'success'}>
                        {getLeadStatusLabel(lead.status)}
                      </Badge>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ) : !loading ? (
        <EmptyState title="No hay leads" description="Probá ajustar los filtros o revisar las consultas entrantes." />
      ) : null}

      <Modal
        open={Boolean(selectedLead)}
        onClose={closeModal}
        title="Detalle del lead"
        size="md"
        footer={
          selectedLead ? (
            <div className="form-actions" style={{ width: '100%', justifyContent: 'space-between' }}>
              <a className="button button--secondary" href={normalizeWhatsappUrl(selectedLead.phone)} target="_blank" rel="noreferrer">
                Contactar por WhatsApp
              </a>
              <div className="form-actions">
                <Button variant="ghost" onClick={closeModal}>
                  Cerrar
                </Button>
                <Button onClick={saveLeadStatus} disabled={savingStatus}>
                  {savingStatus ? 'Guardando...' : 'Guardar estado'}
                </Button>
              </div>
            </div>
          ) : null
        }
      >
        {selectedLeadLoading ? (
          <Loader label="Cargando detalle" />
        ) : selectedLead ? (
          <div className="form-grid">
            <div className="grid-2">
              <div className="table-card__meta">
                <strong>Nombre</strong>
                <span>{selectedLead.fullName}</span>
              </div>
              <div className="table-card__meta">
                <strong>Contacto</strong>
                <span>{selectedLead.phone}</span>
                <span>{selectedLead.email || 'Sin email'}</span>
              </div>
              <div className="table-card__meta">
                <strong>Vehículo de interés</strong>
                <span>{formatVehicleTitle(selectedLead.vehicle) || 'Consulta general'}</span>
              </div>
              <div className="table-card__meta">
                <strong>Fecha</strong>
                <span>{formatDate(selectedLead.createdAt)}</span>
              </div>
            </div>

            <div className="table-card__meta">
              <strong>Mensaje</strong>
              <span>{selectedLead.message || 'Sin mensaje adicional'}</span>
            </div>

            <Select
              label="Estado actual"
              value={leadStatusDraft}
              onChange={(event) => setLeadStatusDraft(event.target.value)}
            >
              <option value="NEW">Nuevo</option>
              <option value="CONTACTED">Contactado</option>
              <option value="NEGOTIATION">En negociación</option>
              <option value="CLOSED">Cerrado</option>
            </Select>
          </div>
        ) : null}
      </Modal>
    </section>
  );
}
