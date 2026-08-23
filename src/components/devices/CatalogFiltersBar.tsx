import type { Brand, Category } from '../../models'
import type { CatalogFilters } from '../../hooks/useDeviceCatalog'

interface CatalogFiltersBarProps {
  filters: CatalogFilters
  brands: Brand[]
  categories: Category[]
  onChange: (filters: CatalogFilters) => void
}

export function CatalogFiltersBar({
  filters,
  brands,
  categories,
  onChange,
}: CatalogFiltersBarProps) {
  return (
    <form className="row g-3 mb-4" onSubmit={(event) => event.preventDefault()}>
      <div className="col-12 col-md-4">
        <label htmlFor="catalog-search" className="form-label">
          Buscar
        </label>
        <input
          id="catalog-search"
          type="search"
          className="form-control"
          placeholder="Nombre o modelo"
          value={filters.search}
          onChange={(event) =>
            onChange({ ...filters, search: event.target.value })
          }
        />
      </div>
      <div className="col-12 col-sm-6 col-md-3">
        <label htmlFor="catalog-brand" className="form-label">
          Marca
        </label>
        <select
          id="catalog-brand"
          className="form-select"
          value={filters.brandId ?? ''}
          onChange={(event) =>
            onChange({
              ...filters,
              brandId:
                event.target.value === ''
                  ? undefined
                  : Number(event.target.value),
            })
          }
        >
          <option value="">Todas</option>
          {brands.map((brand) => (
            <option key={brand.id} value={brand.id}>
              {brand.name}
            </option>
          ))}
        </select>
      </div>
      <div className="col-12 col-sm-6 col-md-3">
        <label htmlFor="catalog-category" className="form-label">
          Categoría
        </label>
        <select
          id="catalog-category"
          className="form-select"
          value={filters.categoryId ?? ''}
          onChange={(event) =>
            onChange({
              ...filters,
              categoryId:
                event.target.value === ''
                  ? undefined
                  : Number(event.target.value),
            })
          }
        >
          <option value="">Todas</option>
          {categories.map((category) => (
            <option key={category.id} value={category.id}>
              {category.name}
            </option>
          ))}
        </select>
      </div>
      <div className="col-12 col-md-2">
        <label htmlFor="catalog-sort" className="form-label">
          Orden
        </label>
        <select
          id="catalog-sort"
          className="form-select"
          value={filters.order}
          onChange={(event) =>
            onChange({
              ...filters,
              order: event.target.value === 'asc' ? 'asc' : 'desc',
            })
          }
        >
          <option value="desc">Más recientes</option>
          <option value="asc">Más antiguos</option>
        </select>
      </div>
    </form>
  )
}
