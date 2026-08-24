import type {
  Brand,
  Category,
  Comment,
  Device,
  Image,
  Specification,
} from '../models'

export interface DeviceQuery {
  search?: string
  brandId?: number
  categoryId?: number
  sort?: 'releaseDate'
  order?: 'asc' | 'desc'
}

export interface DeviceService {
  getDevices(query?: DeviceQuery): Promise<Device[]>
  getDeviceById(id: number): Promise<Device | null>
  getSpecificationsByDeviceId(deviceId: number): Promise<Specification[]>
  getImagesByDeviceId(deviceId: number): Promise<Image[]>

  createDevice(device: Omit<Device, 'id'>): Promise<Device>
  updateDevice(id: number, device: Partial<Omit<Device, 'id'>>): Promise<Device | null>
  deleteDevice(id: number): Promise<boolean>
}

export interface BrandService {
  getBrands(): Promise<Brand[]>
  getBrandById(id: number): Promise<Brand | null>

  createBrand(brand: Omit<Brand, 'id'>): Promise<Brand>
  updateBrand(id: number, brand: Partial<Omit<Brand, 'id'>>): Promise<Brand | null>
  deleteBrand(id: number): Promise<boolean>
}

export interface CategoryService {
  getCategories(): Promise<Category[]>
  getCategoryById(id: number): Promise<Category | null>

  createCategory(category: Omit<Category, 'id'>): Promise<Category>
  updateCategory(
    id: number,
    category: Partial<Omit<Category, 'id'>>,
  ): Promise<Category | null>
  deleteCategory(id: number): Promise<boolean>
}

export interface CommentService {
  getCommentsByDeviceId(deviceId: number): Promise<Comment[]>
  getComments(): Promise<Comment[]>
  deleteComment(id: number): Promise<boolean>
}