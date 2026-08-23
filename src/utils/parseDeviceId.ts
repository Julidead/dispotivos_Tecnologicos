export function parseDeviceId(value: string | undefined): number | null {
  if (value == null || !/^\d+$/.test(value)) {
    return null
  }

  const id = Number(value)

  if (!Number.isInteger(id) || id <= 0) {
    return null
  }

  return id
}
