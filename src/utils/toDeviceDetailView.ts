import type { Brand, Category, Comment, Device, Image, Specification } from '../models'
import type { DeviceDetailView } from '../views/deviceViews'
import { toDeviceCardView } from './toDeviceCardView'

export function toDeviceDetailView(
  device: Device,
  brands: Brand[],
  categories: Category[],
  images: Image[],
  specifications: Specification[],
  comments: Comment[],
): DeviceDetailView {
  const sortedImages = images.slice().sort((a, b) => a.sortOrder - b.sortOrder)
  const coverImageUrl = sortedImages[0]?.url ?? null

  return {
    ...toDeviceCardView(device, brands, categories, coverImageUrl),
    review: device.review,
    specifications: specifications
      .slice()
      .sort((a, b) => a.sortOrder - b.sortOrder),
    images: sortedImages,
    comments,
  }
}
