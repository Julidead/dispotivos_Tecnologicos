export interface Device {
  id: number
  name: string
  model: string
  brandId: number
  categoryId: number
  /** ISO date string, YYYY-MM-DD */
  releaseDate: string
  description: string
  review: string
  price: number
}
