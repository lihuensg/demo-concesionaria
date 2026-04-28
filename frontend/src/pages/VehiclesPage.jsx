import { useEffect, useMemo, useState } from 'react';
import Button from '../components/common/Button';
import Badge from '../components/common/Badge';
import EmptyState from '../components/common/EmptyState';
import Loader from '../components/common/Loader';
import Modal from '../components/common/Modal';
import Input from '../components/common/Input';
import Select from '../components/common/Select';
import Textarea from '../components/common/Textarea';
import useAuth from '../hooks/useAuth';
import { vehiclesApi } from '../api/vehiclesApi';
import { vehicleImagesApi } from '../api/vehicleImagesApi';
import { VEHICLE_PROMOTION_OPTIONS, VEHICLE_STATUS_OPTIONS } from '../utils/constants';
import {
  formatCurrency,
  formatNumber,
  formatVehicleTitle,
  getPromotionLabel,
  getVehicleStatusLabel,
} from '../utils/formatters';
import { getErrorMessage, getFieldError } from '../utils/errors';

const emptyForm = {
  brand: '',
  model: '',
  year: '',
  price: '',
  mileage: '0',
  status: 'AVAILABLE',
  description: '',
  isFeatured: false,
  promotionTag: 'NONE',
  mainImageUrl: '',
};

function normalizeImagesFromVehicle(vehicle) {
  const images = [...(vehicle?.images || [])].sort((left, right) => (left.sortOrder || 0) - (right.sortOrder || 0));
  const mainImage = images.find((image) => image.isMain)?.imageUrl || vehicle?.mainImageUrl || images[0]?.imageUrl || '';
  const galleryImages = images.filter((image) => image.imageUrl !== mainImage).map((image) => image.imageUrl);

  return {
    mainImageUrl: mainImage,
    galleryImages: galleryImages.length > 0 ? galleryImages : [''],
    currentImages: images,
  };
}

function uniqueImages(images) {
  return images.map((item) => item.trim()).filter(Boolean).filter((item, index, array) => array.indexOf(item) === index);
}

async function syncVehicleImages(vehicleId, desiredImages, existingImages) {
  const existingByUrl = new Map((existingImages || []).map((image) => [image.imageUrl, image]));
  const desiredSet = new Set(desiredImages);

  for (const imageUrl of desiredImages) {
    const image = existingByUrl.get(imageUrl);

    if (!image) {
      const sortOrder = desiredImages.indexOf(imageUrl);
      await vehicleImagesApi.add(vehicleId, {
        imageUrl,
        isMain: sortOrder === 0,
        sortOrder,
      });
      continue;
    }

    const sortOrder = desiredImages.indexOf(imageUrl);

    if (sortOrder === 0 && !image.isMain) {
      await vehicleImagesApi.setMain(image.id);
    }

    if (Number(image.sortOrder) !== sortOrder) {
      await vehicleImagesApi.updateOrder(image.id, sortOrder);
    }
  }

  for (const image of existingImages || []) {
    if (!desiredSet.has(image.imageUrl)) {
      await vehicleImagesApi.remove(image.id);
    }
  }
}

function VehiclePreview({ form, imageUrl }) {
  return (
    <div className="vehicle-editor__preview">
      <div className="vehicle-editor__preview-card">
        <div className="vehicle-editor__preview-image">
          {imageUrl ? <img src={imageUrl} alt={`${form.brand} ${form.model}`} /> : null}
        </div>
        <div className="vehicle-editor__preview-body">
          <div className="vehicle-card__header">
            <div>
              <h3 className="vehicle-card__title">{formatVehicleTitle(form) || 'Vista previa del vehículo'}</h3>
              <div className="vehicle-card__meta">
                <span>{form.description || 'Descripción comercial del vehículo'}</span>
              </div>
            </div>
            <Badge tone={form.status === 'AVAILABLE' ? 'green' : form.status === 'RESERVED' ? 'orange' : 'danger'}>
              {getVehicleStatusLabel(form.status)}
            </Badge>
          </div>

          <div className="vehicle-card__specs">
            <span>Año: {form.year || '-'}</span>
            <span>Km: {formatNumber(form.mileage)}</span>
            <span>Precio: {formatCurrency(form.price)}</span>
            <span>Etiqueta: {getPromotionLabel(form.promotionTag)}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function VehiclesPage() {
  const { user } = useAuth();
  const canManageVehicles = user?.role === 'ADMIN';
  const canChangeStatus = user?.role === 'ADMIN' || user?.role === 'SELLER';

  const [vehicles, setVehicles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('');
  const [editorOpen, setEditorOpen] = useState(false);
  const [editorMode, setEditorMode] = useState('create');
  const [editingVehicle, setEditingVehicle] = useState(null);
  const [editorForm, setEditorForm] = useState(emptyForm);
  const [galleryImages, setGalleryImages] = useState(['']);
  const [currentImages, setCurrentImages] = useState([]);
  const [editorError, setEditorError] = useState(null);
  const [editorFieldErrors, setEditorFieldErrors] = useState({});
  const [saving, setSaving] = useState(false);
  const [statusModalOpen, setStatusModalOpen] = useState(false);
  const [statusVehicle, setStatusVehicle] = useState(null);
  const [statusDraft, setStatusDraft] = useState('AVAILABLE');

  const refreshVehicles = useMemo(() => async () => {
    setLoading(true);
    setError(null);

    try {
      const response = await vehiclesApi.getAll({ search, status });
      setVehicles(response);
    } catch (caughtError) {
      setError(caughtError?.message || 'No se pudieron cargar los vehículos');
    } finally {
      setLoading(false);
    }
  }, [search, status]);

  useEffect(() => {
    const timeoutId = window.setTimeout(() => {
      refreshVehicles();
    }, 300);

    return () => window.clearTimeout(timeoutId);
  }, [refreshVehicles]);

  function openCreateModal() {
    setEditorMode('create');
    setEditingVehicle(null);
    setEditorForm(emptyForm);
    setGalleryImages(['']);
    setCurrentImages([]);
    setEditorError(null);
    setEditorFieldErrors({});
    setEditorOpen(true);
  }

  function openEditModal(vehicle) {
    const normalized = normalizeImagesFromVehicle(vehicle);

    setEditorMode('edit');
    setEditingVehicle(vehicle);
    setEditorForm({
      brand: vehicle.brand || '',
      model: vehicle.model || '',
      year: vehicle.year ?? '',
      price: vehicle.price ?? '',
      mileage: vehicle.mileage ?? '0',
      status: vehicle.status || 'AVAILABLE',
      description: vehicle.description || '',
      isFeatured: Boolean(vehicle.isFeatured),
      promotionTag: vehicle.promotionTag || 'NONE',
      mainImageUrl: normalized.mainImageUrl,
    });
    setGalleryImages(normalized.galleryImages);
    setCurrentImages(normalized.currentImages);
    setEditorError(null);
    setEditorFieldErrors({});
    setEditorOpen(true);
  }

  function openStatusModal(vehicle) {
    setStatusVehicle(vehicle);
    setStatusDraft(vehicle.status || 'AVAILABLE');
    setStatusModalOpen(true);
  }

  function updateGalleryImage(index, value) {
    setGalleryImages((current) => current.map((item, currentIndex) => (currentIndex === index ? value : item)));
  }

  function addGalleryImage() {
    setGalleryImages((current) => [...current, '']);
  }

  function removeGalleryImage(index) {
    setGalleryImages((current) => current.filter((_, currentIndex) => currentIndex !== index));
  }

  function moveGalleryImage(index, direction) {
    setGalleryImages((current) => {
      const next = [...current];
      const targetIndex = index + direction;

      if (targetIndex < 0 || targetIndex >= next.length) {
        return current;
      }

      [next[index], next[targetIndex]] = [next[targetIndex], next[index]];
      return next;
    });
  }

  function promoteGalleryImage(index) {
    setEditorForm((current) => ({ ...current, mainImageUrl: galleryImages[index] || '' }));
    setGalleryImages((current) => {
      const next = [...current];
      const [selected] = next.splice(index, 1);
      return [selected, ...next].filter(Boolean);
    });
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setSaving(true);
    setEditorError(null);
    setEditorFieldErrors({});

    const imageCandidates = uniqueImages([editorForm.mainImageUrl, ...galleryImages]);
    const primaryImage = imageCandidates[0] || editorForm.mainImageUrl || '';
    const desiredImages = primaryImage ? uniqueImages([primaryImage, ...imageCandidates.slice(1)]) : [];

    const payload = {
      brand: editorForm.brand,
      model: editorForm.model,
      year: editorForm.year,
      price: editorForm.price,
      mileage: editorForm.mileage,
      status: editorForm.status,
      description: editorForm.description,
      isFeatured: editorForm.isFeatured,
      promotionTag: editorForm.promotionTag,
      mainImageUrl: primaryImage || null,
    };

    try {
      const vehicle = editorMode === 'create'
        ? await vehiclesApi.create(payload)
        : await vehiclesApi.update(editingVehicle.id, payload);

      if (desiredImages.length > 0) {
        await syncVehicleImages(vehicle.id, desiredImages, editorMode === 'edit' ? currentImages : []);
      }

      setEditorOpen(false);
      await refreshVehicles();
    } catch (caughtError) {
      setEditorError(getErrorMessage(caughtError, 'No se pudo guardar el vehículo'));
      setEditorFieldErrors(caughtError?.fieldErrors || {});
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(vehicle) {
    const confirmed = window.confirm(`¿Eliminar ${formatVehicleTitle(vehicle)}?`);

    if (!confirmed) return;

    try {
      await vehiclesApi.remove(vehicle.id);
      await refreshVehicles();
    } catch (caughtError) {
      setError(caughtError?.message || 'No se pudo eliminar el vehículo');
    }
  }

  async function handleStatusSave() {
    if (!statusVehicle) return;

    try {
      await vehiclesApi.updateStatus(statusVehicle.id, statusDraft);
      setStatusModalOpen(false);
      await refreshVehicles();
    } catch (caughtError) {
      setError(caughtError?.message || 'No se pudo actualizar el estado');
    }
  }

  const previewImage = editorForm.mainImageUrl || galleryImages.find(Boolean) || editingVehicle?.mainImageUrl || '';

  return (
    <section className="page-section">
      <div className="page-hero">
        <div>
          <h1>Gestiona el inventario de tu concesionaria</h1>
          <p>Buscá, filtrá, editá y destacá vehículos publicados en la API.</p>
        </div>
        {canManageVehicles ? <Button onClick={openCreateModal}>Agregar vehículo</Button> : null}
      </div>

      <div className="page-card">
        <div className="page-card__body">
          <div className="filters-grid">
            <Input
              label="Buscar por marca o modelo"
              placeholder="Toyota, Corolla..."
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />

            <Select label="Estado" value={status} onChange={(event) => setStatus(event.target.value)}>
              {VEHICLE_STATUS_OPTIONS.map((option) => (
                <option key={option.value || 'all'} value={option.value}>
                  {option.label}
                </option>
              ))}
            </Select>

            <div className="helper-text">Estados: Disponible, Reservado o Vendido.</div>

            <Button variant="secondary" onClick={refreshVehicles}>
              Refrescar
            </Button>
          </div>
        </div>
      </div>

      {loading ? <Loader label="Cargando vehículos" /> : null}
      {error ? <div className="alert alert--error">{error}</div> : null}

      {!loading && vehicles.length > 0 ? (
        <div className="vehicle-grid">
          {vehicles.map((vehicle) => (
            <article key={vehicle.id} className="vehicle-card">
              <div className="vehicle-card__image">
                {vehicle.mainImageUrl ? <img src={vehicle.mainImageUrl} alt={formatVehicleTitle(vehicle)} /> : <div className="vehicle-card__image--empty">SIN FOTO</div>}

                <div className="vehicle-card__badges">
                  <Badge tone={vehicle.status === 'AVAILABLE' ? 'green' : vehicle.status === 'RESERVED' ? 'orange' : 'danger'}>
                    {getVehicleStatusLabel(vehicle.status)}
                  </Badge>
                  {vehicle.isFeatured ? <Badge tone="violet">Destacado</Badge> : null}
                  <Badge tone="neutral">{getPromotionLabel(vehicle.promotionTag)}</Badge>
                </div>
              </div>

              <div className="vehicle-card__body">
                <div className="vehicle-card__header">
                  <div>
                    <h3 className="vehicle-card__title">{formatVehicleTitle(vehicle)}</h3>
                    <div className="vehicle-card__meta">
                      <span>{vehicle.brand}</span>
                      <span>{vehicle.model}</span>
                    </div>
                  </div>
                  <div className="vehicle-card__price">{formatCurrency(vehicle.price)}</div>
                </div>

                <div className="vehicle-card__specs">
                  <span>Año: {vehicle.year}</span>
                  <span>Km: {formatNumber(vehicle.mileage)}</span>
                  <span>Imagenes: {vehicle.images?.length || 0}</span>
                  <span>{vehicle.isFeatured ? 'Publicado como destacado' : 'Publicación estándar'}</span>
                </div>

                <p className="lead-card__message">{vehicle.description || 'Sin descripción cargada'}</p>

                {canManageVehicles || canChangeStatus ? (
                  <div className="vehicle-card__actions">
                    {canManageVehicles ? <Button size="sm" variant="secondary" onClick={() => openEditModal(vehicle)}>Editar</Button> : null}
                    {canChangeStatus ? <Button size="sm" variant="ghost" onClick={() => openStatusModal(vehicle)}>Cambiar estado</Button> : null}
                    {canManageVehicles ? <Button size="sm" variant="danger" onClick={() => handleDelete(vehicle)}>Eliminar</Button> : null}
                  </div>
                ) : null}
              </div>
            </article>
          ))}
        </div>
      ) : !loading ? (
        <EmptyState
          title="No hay vehículos para mostrar"
          description="Probá con otro filtro o agregá el primer vehículo del inventario."
          actionLabel={canManageVehicles ? 'Agregar vehículo' : undefined}
          onAction={canManageVehicles ? openCreateModal : undefined}
        />
      ) : null}

      <Modal
        open={editorOpen}
        onClose={() => setEditorOpen(false)}
        title={editorMode === 'create' ? 'Agregar vehículo' : 'Editar vehículo'}
        size="md"
        footer={
          <div className="form-actions" style={{ width: '100%', justifyContent: 'space-between' }}>
            <Button variant="ghost" onClick={() => setEditorOpen(false)}>
              Cancelar
            </Button>
            <Button onClick={handleSubmit} disabled={saving}>
              {saving ? 'Guardando...' : 'Guardar cambios'}
            </Button>
          </div>
        }
      >
        <form className="vehicle-editor" onSubmit={handleSubmit}>
          {editorError ? <div className="alert alert--error">{editorError}</div> : null}

          <div className="grid-2">
            <Input
              label="Marca"
              value={editorForm.brand}
              onChange={(event) => setEditorForm((current) => ({ ...current, brand: event.target.value }))}
              error={getFieldError({ fieldErrors: editorFieldErrors }, 'brand')}
              required
            />
            <Input
              label="Modelo"
              value={editorForm.model}
              onChange={(event) => setEditorForm((current) => ({ ...current, model: event.target.value }))}
              error={getFieldError({ fieldErrors: editorFieldErrors }, 'model')}
              required
            />
            <Input
              label="Año"
              type="number"
              value={editorForm.year}
              onChange={(event) => setEditorForm((current) => ({ ...current, year: event.target.value }))}
              error={getFieldError({ fieldErrors: editorFieldErrors }, 'year')}
              required
            />
            <Input
              label="Precio"
              type="number"
              value={editorForm.price}
              onChange={(event) => setEditorForm((current) => ({ ...current, price: event.target.value }))}
              error={getFieldError({ fieldErrors: editorFieldErrors }, 'price')}
              required
            />
            <Input
              label="Kilometraje"
              type="number"
              value={editorForm.mileage}
              onChange={(event) => setEditorForm((current) => ({ ...current, mileage: event.target.value }))}
              error={getFieldError({ fieldErrors: editorFieldErrors }, 'mileage')}
            />
            <Select
              label="Estado"
              value={editorForm.status}
              onChange={(event) => setEditorForm((current) => ({ ...current, status: event.target.value }))}
            >
              <option value="AVAILABLE">Disponible</option>
              <option value="RESERVED">Reservado</option>
              <option value="SOLD">Vendido</option>
            </Select>
          </div>

          <Textarea
            label="Descripción"
            value={editorForm.description}
            onChange={(event) => setEditorForm((current) => ({ ...current, description: event.target.value }))}
            error={getFieldError({ fieldErrors: editorFieldErrors }, 'description')}
          />

          <div className="grid-2">
            <Select
              label="Etiqueta promocional"
              value={editorForm.promotionTag}
              onChange={(event) => setEditorForm((current) => ({ ...current, promotionTag: event.target.value }))}
            >
              {VEHICLE_PROMOTION_OPTIONS.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </Select>

            <label className="field">
              <span className="field__label">Vehículo destacado</span>
              <div className="field__input" style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <input
                  type="checkbox"
                  checked={editorForm.isFeatured}
                  onChange={(event) => setEditorForm((current) => ({ ...current, isFeatured: event.target.checked }))}
                />
                <span>Publicar como destacado</span>
              </div>
            </label>
          </div>

          <div className="vehicle-editor__images">
            <Input
              label="Imagen principal"
              placeholder="https://..."
              value={editorForm.mainImageUrl}
              onChange={(event) => setEditorForm((current) => ({ ...current, mainImageUrl: event.target.value }))}
              error={getFieldError({ fieldErrors: editorFieldErrors }, 'mainImageUrl')}
            />

            <div className="card-header">
              <div>
                <h3>Galería de imágenes</h3>
                <p>Podés agregar URLs, reordenarlas, marcarlas como principal o eliminarlas.</p>
              </div>
              <Button variant="secondary" size="sm" onClick={addGalleryImage}>
                Agregar imagen
              </Button>
            </div>

            {galleryImages.map((imageUrl, index) => (
              <div key={`${index}-${imageUrl || 'image'}`} className="image-row">
                <Input
                  placeholder="https://..."
                  value={imageUrl}
                  onChange={(event) => updateGalleryImage(index, event.target.value)}
                />
                <div className="image-row__actions">
                  <button type="button" className="pill-button" onClick={() => promoteGalleryImage(index)}>
                    Principal
                  </button>
                  <button type="button" className="pill-button" onClick={() => moveGalleryImage(index, -1)}>
                    ↑
                  </button>
                  <button type="button" className="pill-button" onClick={() => moveGalleryImage(index, 1)}>
                    ↓
                  </button>
                  <button type="button" className="pill-button" onClick={() => removeGalleryImage(index)}>
                    Eliminar
                  </button>
                </div>
              </div>
            ))}
          </div>

          <VehiclePreview form={editorForm} imageUrl={previewImage} />
        </form>
      </Modal>

      <Modal
        open={statusModalOpen}
        onClose={() => setStatusModalOpen(false)}
        title="Cambiar estado del vehículo"
        size="sm"
        footer={
          <div className="form-actions" style={{ width: '100%', justifyContent: 'space-between' }}>
            <Button variant="ghost" onClick={() => setStatusModalOpen(false)}>
              Cancelar
            </Button>
            <Button onClick={handleStatusSave}>Guardar estado</Button>
          </div>
        }
      >
        <div className="form-grid">
          <p className="helper-text">{statusVehicle ? formatVehicleTitle(statusVehicle) : ''}</p>
          <Select label="Estado" value={statusDraft} onChange={(event) => setStatusDraft(event.target.value)}>
            <option value="AVAILABLE">Disponible</option>
            <option value="RESERVED">Reservado</option>
            <option value="SOLD">Vendido</option>
          </Select>
        </div>
      </Modal>
    </section>
  );
}
