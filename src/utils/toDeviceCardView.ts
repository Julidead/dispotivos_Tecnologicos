import type { Brand, Category, Device } from '../models'
import type { DeviceCardView } from '../views/deviceViews'

export function toDeviceCardView(
  device: Device,
  brands: Brand[],
  categories: Category[],
  coverImageUrl: string | null,
): DeviceCardView {
  return {
    id: device.id,
    name: device.name,
    model: device.model,
    brandName: brands.find((brand) => brand.id === device.brandId)?.name ?? 'Marca desconocida',
    categoryName:
      categories.find((category) => category.id === device.categoryId)?.name ??
      'Categoría desconocida',
    releaseDate: device.releaseDate,
    price: device.price,
    description: device.description,
    coverImageUrl,
  }
}
