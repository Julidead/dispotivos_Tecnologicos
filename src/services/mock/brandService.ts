import { brands } from '../../data'
import type { Brand } from '../../models'
import type { BrandService } from '../types'

function getNextId(): number {
  return brands.length === 0
    ? 1
    : Math.max(...brands.map((brand) => brand.id)) + 1
}

export const brandService: BrandService = {
  async getBrands(): Promise<Brand[]> {
    return brands.slice()
  },

  async getBrandById(id: number): Promise<Brand | null> {
    return brands.find((brand) => brand.id === id) ?? null
  },

  async createBrand(brand: Omit<Brand, 'id'>): Promise<Brand> {
    const newBrand: Brand = {
      ...brand,
      id: getNextId(),
    }

    brands.push(newBrand)
    return newBrand
  },

  async updateBrand(
    id: number,
    changes: Partial<Omit<Brand, 'id'>>,
  ): Promise<Brand | null> {
    const index = brands.findIndex((brand) => brand.id === id)

    if (index === -1) {
      return null
    }

    brands[index] = {
      ...brands[index],
      ...changes,
      id,
    }

    return brands[index]
  },

  async deleteBrand(id: number): Promise<boolean> {
    const index = brands.findIndex((brand) => brand.id === id)

    if (index === -1) {
      return false
    }

    brands.splice(index, 1)
    return true
  },
}