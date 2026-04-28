import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import Badge from '../components/common/Badge';
import Button from '../components/common/Button';
import EmptyState from '../components/common/EmptyState';
import Loader from '../components/common/Loader';
import { dashboardApi } from '../api/dashboardApi';
import { DASHBOARD_CARD_META } from '../utils/constants';
import { formatDate, formatRelativeTime, formatVehicleTitle } from '../utils/formatters';

function MetricCard({ label, value, tone, note }) {
  return (
    <article className={`metric-card metric-card--${tone}`}>
      <div className="metric-card__label">
        <span>{label}</span>
        <span>{tone === 'blue' ? '◉' : tone === 'green' ? '↗' : tone === 'orange' ? '◆' : '●'}</span>
      </div>
      <div className="metric-card__value">{value}</div>
      {note ? <p className="metric-card__note">{note}</p> : null}
    </article>
  );
}

export default function DashboardPage() {
  const [summary, setSummary] = useState(null);
  const [salesByWeek, setSalesByWeek] = useState([]);
  const [recentLeads, setRecentLeads] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let alive = true;

    async function loadDashboard() {
      setLoading(true);
      setError(null);

      try {
        const [summaryData, salesData, leadsData] = await Promise.all([
          dashboardApi.getSummary(),
          dashboardApi.getSalesByWeek(),
          dashboardApi.getRecentLeads(3),
        ]);

        if (!alive) return;

        setSummary(summaryData);
        setSalesByWeek(salesData);
        setRecentLeads(leadsData);
      } catch (caughtError) {
        if (alive) {
          setError(caughtError?.message || 'No se pudo cargar el dashboard');
        }
      } finally {
        if (alive) {
          setLoading(false);
        }
      }
    }

    loadDashboard();

    return () => {
      alive = false;
    };
  }, []);

  const summaryCards = useMemo(() => {
    if (!summary) return [];

    return Object.entries(DASHBOARD_CARD_META).map(([key, meta]) => ({
      key,
      label: meta.label,
      tone: meta.tone,
      value: summary[key],
    }));
  }, [summary]);

  const maxSales = useMemo(() => {
    return Math.max(1, ...salesByWeek.map((item) => Number(item.sales) || 0));
  }, [salesByWeek]);

  return (
    <section className="page-section">
      <div className="page-hero">
        <div>
          <h1>Resumen de actividad de tu concesionaria</h1>
          <p>
            Estado general del inventario, ventas del mes, consultas recibidas y leads activos.
          </p>
        </div>
        <Link className="button button--secondary" to="/leads">
          Ver todos los leads
        </Link>
      </div>

      {loading ? <Loader label="Cargando resumen" /> : null}
      {error ? <div className="alert alert--error">{error}</div> : null}

      {!loading && summary ? (
        <div className="grid-4">
          {summaryCards.map((card) => (
            <MetricCard key={card.key} label={card.label} value={card.value} tone={card.tone} />
          ))}
        </div>
      ) : null}

      <div className="grid-2">
        <article className="page-card">
          <div className="page-card__body">
            <div className="card-header">
              <div>
                <h2>Ventas por semana</h2>
                <p>Comportamiento del mes actual</p>
              </div>
            </div>

            {!loading && salesByWeek.length > 0 ? (
              <div className="bar-chart">
                {salesByWeek.map((item) => {
                  const width = `${Math.max(6, Math.round(((Number(item.sales) || 0) / maxSales) * 100))}%`;

                  return (
                    <div className="bar-chart__row" key={item.week}>
                      <span>{item.week}</span>
                      <div className="bar-chart__track">
                        <div className="bar-chart__bar" style={{ width }} />
                      </div>
                      <span className="bar-chart__value">{item.sales}</span>
                    </div>
                  );
                })}
              </div>
            ) : !loading ? (
              <EmptyState
                title="Sin ventas registradas"
                description="Cuando existan operaciones en el mes, aparecerán aquí por semana."
              />
            ) : null}
          </div>
        </article>

        <article className="page-card">
          <div className="page-card__body">
            <div className="card-header">
              <div>
                <h2>Leads recientes</h2>
                <p>Últimas consultas recibidas por el equipo comercial</p>
              </div>
              <Link className="link-button" to="/leads">
                Ver todos
              </Link>
            </div>

            {!loading && recentLeads.length > 0 ? (
              <div className="lead-list">
                {recentLeads.map((lead) => (
                  <article key={lead.id} className="lead-card">
                    <div className="lead-card__body">
                      <div className="lead-card__header">
                        <div>
                          <h4>{lead.fullName}</h4>
                          <div className="lead-card__meta">
                            <span>{formatVehicleTitle(lead.vehicle) || 'Consulta general'}</span>
                            <span>{formatDate(lead.createdAt)}</span>
                          </div>
                        </div>
                        <Badge tone={lead.status === 'NEW' ? 'orange' : lead.status === 'CONTACTED' ? 'blue' : 'neutral'}>
                          {lead.status}
                        </Badge>
                      </div>
                      <p className="lead-card__message">{lead.message || 'Sin mensaje adicional'}</p>
                    </div>
                  </article>
                ))}
              </div>
            ) : !loading ? (
              <EmptyState
                title="No hay leads recientes"
                description="Las últimas 3 consultas aparecerán aquí en cuanto entren al sistema."
                actionLabel="Ver todos los leads"
                onAction={() => window.location.assign('/leads')}
              />
            ) : null}
          </div>
        </article>
      </div>
    </section>
  );
}
