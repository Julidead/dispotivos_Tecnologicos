import { devices, images, specifications } from '../../data'
import type { Device, Image, Specification } from '../../models'
import type { DeviceQuery, DeviceService } from '../types'

function matchesSearch(device: Device, search: string | undefined): boolean {
  if (!search?.trim()) {
    return true
  }

  const term = search.trim().toLowerCase()

  return (
    device.name.toLowerCase().includes(term) ||
    device.model.toLowerCase().includes(term)
  )
}

function getNextId(items: { id: number }[]): number {
  return items.length === 0 ? 1 : Math.max(...items.map((item) => item.id)) + 1
}

export const deviceService: DeviceService = {
  async getDevices(query: DeviceQuery = {}): Promise<Device[]> {
    const order = query.order === 'asc' ? 1 : -1

    return devices
      .filter((device) => matchesSearch(device, query.search))
      .filter(
        (device) =>
          query.brandId == null || device.brandId === query.brandId,
      )
      .filter(
        (device) =>
          query.categoryId == null || device.categoryId === query.categoryId,
      )
      .slice()
      .sort((a, b) => a.releaseDate.localeCompare(b.releaseDate) * order)
  },

  async getDeviceById(id: number): Promise<Device | null> {
    return devices.find((device) => device.id === id) ?? null
  },

  async getSpecificationsByDeviceId(
    deviceId: number,
  ): Promise<Specification[]> {
    return specifications
      .filter((specification) => specification.deviceId === deviceId)
      .slice()
      .sort((a, b) => a.sortOrder - b.sortOrder)
  },

  async getImagesByDeviceId(deviceId: number): Promise<Image[]> {
    return images
      .filter((image) => image.deviceId === deviceId)
      .slice()
      .sort((a, b) => a.sortOrder - b.sortOrder)
  },

  async createDevice(device: Omit<Device, 'id'>): Promise<Device> {
    const newDevice: Device = {
      ...device,
      id: getNextId(devices),
    }

    devices.push(newDevice)
    return newDevice
  },

  async updateDevice(
    id: number,
    changes: Partial<Omit<Device, 'id'>>,
  ): Promise<Device | null> {
    const index = devices.findIndex((device) => device.id === id)

    if (index === -1) {
      return null
    }

    devices[index] = {
      ...devices[index],
      ...changes,
      id,
    }

    return devices[index]
  },

  async deleteDevice(id: number): Promise<boolean> {
    const index = devices.findIndex((device) => device.id === id)

    if (index === -1) {
      return false
    }

    devices.splice(index, 1)

    return true
  },
}