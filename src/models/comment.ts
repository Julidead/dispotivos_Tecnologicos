export interface Comment {
  id: number
  deviceId: number
  userName: string
  content: string
  rating: number
  /** ISO datetime string */
  createdAt: string
}
