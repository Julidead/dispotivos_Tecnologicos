import { categories } from '../../data'
import type { Category } from '../../models'
import type { CategoryService } from '../types'

function getNextId(): number {
  return categories.length === 0
    ? 1
    : Math.max(...categories.map((category) => category.id)) + 1
}

export const categoryService: CategoryService = {
  async getCategories(): Promise<Category[]> {
    return categories.slice()
  },

  async getCategoryById(id: number): Promise<Category | null> {
    return categories.find((category) => category.id === id) ?? null
  },

  async createCategory(
    category: Omit<Category, 'id'>,
  ): Promise<Category> {
    const newCategory: Category = {
      ...category,
      id: getNextId(),
    }

    categories.push(newCategory)
    return newCategory
  },

  async updateCategory(
    id: number,
    changes: Partial<Omit<Category, 'id'>>,
  ): Promise<Category | null> {
    const index = categories.findIndex((category) => category.id === id)

    if (index === -1) {
      return null
    }

    categories[index] = {
      ...categories[index],
      ...changes,
      id,
    }

    return categories[index]
  },

  async deleteCategory(id: number): Promise<boolean> {
    const index = categories.findIndex((category) => category.id === id)

    if (index === -1) {
      return false
    }

    categories.splice(index, 1)
    return true
  },
}