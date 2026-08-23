import { useState } from 'react'
import { CatalogFiltersBar } from '../../components/devices/CatalogFiltersBar'
import { DeviceList } from '../../components/devices/DeviceList'
import {
  defaultCatalogFilters,
  useDeviceCatalog,
  type CatalogFilters,
} from '../../hooks/useDeviceCatalog'

export function HomePage() {
  const [filters, setFilters] = useState<CatalogFilters>(defaultCatalogFilters)
  const { devices, brands, categories, isLoading, error, reload } =
    useDeviceCatalog(filters)

  return (
    <section>
      <h1 className="h3 mb-3">Catálogo de dispositivos</h1>
      <p className="text-muted">
        Explora smartphones y laptops. Usa la búsqueda, los filtros y el orden
        para encontrar un dispositivo.
      </p>

      <CatalogFiltersBar
        filters={filters}
        brands={brands}
        categories={categories}
        onChange={setFilters}
      />

      {error ? (
        <div className="alert alert-danger" role="alert">
          <p className="mb-2">{error}</p>
          <button type="button" className="btn btn-sm btn-outline-danger" onClick={reload}>
            Reintentar
          </button>
        </div>
      ) : null}

      {isLoading ? (
        <p className="text-muted" role="status">
          Cargando catálogo…
        </p>
      ) : null}

      {!isLoading && !error && devices.length === 0 ? (
        <p className="text-muted" role="status">
          No hay dispositivos que coincidan con la búsqueda o los filtros
          seleccionados.
        </p>
      ) : null}

      {!isLoading && !error && devices.length > 0 ? (
        <DeviceList devices={devices} />
      ) : null}
    </section>
  )
}
