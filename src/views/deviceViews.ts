import type { Comment, Image, Specification } from '../models'

/** Flattened device data intended for catalog cards. */
export interface DeviceCardView {
  id: number
  name: string
  model: string
  brandName: string
  categoryName: string
  releaseDate: string
  price: number
  description: string
  coverImageUrl: string | null
}

/** Flattened device data intended for the detail page. */
export interface DeviceDetailView extends DeviceCardView {
  description: string
  review: string
  specifications: Specification[]
  images: Image[]
  comments: Comment[]
}
