import { useCallback, useEffect, useState } from 'react'
import type { Brand, Category } from '../models'
import { brandService, categoryService, deviceService } from '../services'
import type { DeviceQuery } from '../services'
import { toDeviceCardView } from '../utils/toDeviceCardView'
import type { DeviceCardView } from '../views/deviceViews'

export interface CatalogFilters {
  search: string
  brandId: number | undefined
  categoryId: number | undefined
  order: 'asc' | 'desc'
}

export const defaultCatalogFilters: CatalogFilters = {
  search: '',
  brandId: undefined,
  categoryId: undefined,
  order: 'desc',
}

interface CatalogState {
  devices: DeviceCardView[]
  brands: Brand[]
  categories: Category[]
  isLoading: boolean
  error: string | null
}

const initialState: CatalogState = {
  devices: [],
  brands: [],
  categories: [],
  isLoading: true,
  error: null,
}

function toDeviceQuery(filters: CatalogFilters): DeviceQuery {
  const search = filters.search.trim()

  return {
    search: search === '' ? undefined : search,
    brandId: filters.brandId,
    categoryId: filters.categoryId,
    sort: 'releaseDate',
    order: filters.order,
  }
}

export function useDeviceCatalog(filters: CatalogFilters) {
  const [state, setState] = useState<CatalogState>(initialState)
  const [reloadToken, setReloadToken] = useState(0)

  const reload = useCallback(() => {
    setReloadToken((token) => token + 1)
  }, [])

  useEffect(() => {
    let cancelled = false

    async function loadCatalog() {
      setState((current) => ({ ...current, isLoading: true, error: null }))

      try {
        const query = toDeviceQuery(filters)
        const [devices, brands, categories] = await Promise.all([
          deviceService.getDevices(query),
          brandService.getBrands(),
          categoryService.getCategories(),
        ])

        const deviceCards = await Promise.all(
          devices.map(async (device) => {
            const images = await deviceService.getImagesByDeviceId(device.id)
            const coverImageUrl = images[0]?.url ?? null
            return toDeviceCardView(device, brands, categories, coverImageUrl)
          }),
        )

        if (!cancelled) {
          setState({
            devices: deviceCards,
            brands,
            categories,
            isLoading: false,
            error: null,
          })
        }
      } catch {
        if (!cancelled) {
          setState((current) => ({
            ...current,
            isLoading: false,
            error: 'No se pudo cargar el catálogo. Inténtalo de nuevo.',
          }))
        }
      }
    }

    void loadCatalog()

    return () => {
      cancelled = true
    }
  }, [filters, reloadToken])

  return {
    devices: state.devices,
    brands: state.brands,
    categories: state.categories,
    isLoading: state.isLoading,
    error: state.error,
    reload,
  }
}
