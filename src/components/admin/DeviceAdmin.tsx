import { useEffect, useState } from 'react'
import { brandService } from '../../services/mock/brandService'
import { categoryService } from '../../services/mock/categoryService'
import { deviceService } from '../../services/mock/deviceService'
import type { Brand, Category, Device } from '../../models'

const emptyForm = {
  name: '',
  model: '',
  brandId: 0,
  categoryId: 0,
  releaseDate: '',
  description: '',
  review: '',
  price: 0,
}

type DeviceForm = typeof emptyForm

export function DeviceAdmin() {
  const [devices, setDevices] = useState<Device[]>([])
  const [brands, setBrands] = useState<Brand[]>([])
  const [categories, setCategories] = useState<Category[]>([])
  const [form, setForm] = useState<DeviceForm>(emptyForm)
  const [editingId, setEditingId] = useState<number | null>(null)
  const [error, setError] = useState<string | null>(null)

  async function loadData() {
    const [deviceData, brandData, categoryData] = await Promise.all([
      deviceService.getDevices(),
      brandService.getBrands(),
      categoryService.getCategories(),
    ])

    setDevices(deviceData)
    setBrands(brandData)
    setCategories(categoryData)
  }

  useEffect(() => {
    // La carga inicial es asíncrona y actualiza el estado al finalizar.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    void loadData()
  }, [])

  function resetForm() {
    setForm(emptyForm)
    setEditingId(null)
  }

  function handleChange(
    event: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) {
    const { name, value } = event.target

    setForm((current) => ({
      ...current,
      [name]:
        name === 'brandId' || name === 'categoryId' || name === 'price'
          ? Number(value)
          : value,
    }))
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setError(null)

    if (
      !form.name.trim() ||
      !form.model.trim() ||
      !form.releaseDate ||
      !form.description.trim() ||
      !form.review.trim()
    ) {
      setError('Completa todos los campos obligatorios.')
      return
    }

    if (form.brandId === 0 || form.categoryId === 0) {
      setError('Selecciona una marca y una categoría.')
      return
    }

    if (form.price < 0) {
      setError('El precio no puede ser negativo.')
      return
    }

    if (editingId === null) {
      await deviceService.createDevice(form)
    } else {
      await deviceService.updateDevice(editingId, form)
    }

    await loadData()
    resetForm()
  }

  function handleEdit(device: Device) {
    setEditingId(device.id)
    setForm({
      name: device.name,
      model: device.model,
      brandId: device.brandId,
      categoryId: device.categoryId,
      releaseDate: device.releaseDate,
      description: device.description,
      review: device.review,
      price: device.price,
    })
  }

  async function handleDelete(id: number) {
    const confirmed = window.confirm(
      '¿Seguro que quieres eliminar este dispositivo?',
    )

    if (!confirmed) {
      return
    }

    await deviceService.deleteDevice(id)
    await loadData()

    if (editingId === id) {
      resetForm()
    }
  }

  return (
    <div className="row g-4">
      <div className="col-lg-5">
        <div className="card">
          <div className="card-body">
            <h2 className="h5">
              {editingId === null ? 'Nuevo dispositivo' : 'Editar dispositivo'}
            </h2>

            {error && <div className="alert alert-danger">{error}</div>}

            <form onSubmit={handleSubmit}>
              <div className="mb-3">
                <label className="form-label">Nombre</label>
                <input
                  className="form-control"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="mb-3">
                <label className="form-label">Modelo</label>
                <input
                  className="form-control"
                  name="model"
                  value={form.model}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="mb-3">
                <label className="form-label">Marca</label>
                <select
                  className="form-select"
                  name="brandId"
                  value={form.brandId}
                  onChange={handleChange}
                  required
                >
                  <option value={0}>Seleccionar...</option>
                  {brands.map((brand) => (
                    <option key={brand.id} value={brand.id}>
                      {brand.name}
                    </option>
                  ))}
                </select>
              </div>

              <div className="mb-3">
                <label className="form-label">Categoría</label>
                <select
                  className="form-select"
                  name="categoryId"
                  value={form.categoryId}
                  onChange={handleChange}
                  required
                >
                  <option value={0}>Seleccionar...</option>
                  {categories.map((category) => (
                    <option key={category.id} value={category.id}>
                      {category.name}
                    </option>
                  ))}
                </select>
              </div>

              <div className="mb-3">
                <label className="form-label">Fecha de lanzamiento</label>
                <input
                  type="date"
                  className="form-control"
                  name="releaseDate"
                  value={form.releaseDate}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="mb-3">
                <label className="form-label">Precio</label>
                <input
                  type="number"
                  min="0"
                  className="form-control"
                  name="price"
                  value={form.price}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="mb-3">
                <label className="form-label">Descripción</label>
                <textarea
                  className="form-control"
                  name="description"
                  value={form.description}
                  onChange={handleChange}
                  rows={3}
                  required
                />
              </div>

              <div className="mb-3">
                <label className="form-label">Reseña</label>
                <textarea
                  className="form-control"
                  name="review"
                  value={form.review}
                  onChange={handleChange}
                  rows={3}
                  required
                />
              </div>

              <div className="d-flex gap-2">
                <button type="submit" className="btn btn-primary">
                  {editingId === null ? 'Crear' : 'Guardar cambios'}
                </button>

                {editingId !== null && (
                  <button
                    type="button"
                    className="btn btn-outline-secondary"
                    onClick={resetForm}
                  >
                    Cancelar
                  </button>
                )}
              </div>
            </form>
          </div>
        </div>
      </div>

      <div className="col-lg-7">
        <div className="card">
          <div className="card-body">
            <h2 className="h5">Dispositivos</h2>

            <div className="table-responsive">
              <table className="table align-middle">
                <thead>
                  <tr>
                    <th>Dispositivo</th>
                    <th>Modelo</th>
                    <th>Acciones</th>
                  </tr>
                </thead>

                <tbody>
                  {devices.map((device) => (
                    <tr key={device.id}>
                      <td>{device.name}</td>
                      <td>{device.model}</td>
                      <td>
                        <div className="d-flex gap-2">
                          <button
                            type="button"
                            className="btn btn-sm btn-outline-primary"
                            onClick={() => handleEdit(device)}
                          >
                            Editar
                          </button>

                          <button
                            type="button"
                            className="btn btn-sm btn-outline-danger"
                            onClick={() => void handleDelete(device.id)}
                          >
                            Eliminar
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}