import { useEffect, useState } from 'react'
import { brandService } from '../../services/mock/brandService'
import type { Brand } from '../../models'

const emptyForm = {
  name: '',
}

type BrandForm = typeof emptyForm

export function BrandAdmin() {
  const [brands, setBrands] = useState<Brand[]>([])
  const [form, setForm] = useState<BrandForm>(emptyForm)
  const [editingId, setEditingId] = useState<number | null>(null)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    async function load() {
      try {
        const data = await brandService.getBrands()
        setBrands(data)
      } catch {
        setError('No fue posible cargar las marcas.')
      }
    }

    void load()
  }, [])

  function resetForm() {
    setForm(emptyForm)
    setEditingId(null)
    setError(null)
  }

  function handleChange(event: React.ChangeEvent<HTMLInputElement>) {
    setForm({
      name: event.target.value,
    })
  }

  async function refreshBrands() {
    const data = await brandService.getBrands()
    setBrands(data)
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setError(null)

    if (!form.name.trim()) {
      setError('El nombre de la marca es obligatorio.')
      return
    }

    try {
      if (editingId === null) {
        await brandService.createBrand(form)
      } else {
        await brandService.updateBrand(editingId, form)
      }

      await refreshBrands()
      resetForm()
    } catch {
      setError('No fue posible guardar la marca.')
    }
  }

  function handleEdit(brand: Brand) {
    setEditingId(brand.id)
    setForm({
      name: brand.name,
    })
  }

  async function handleDelete(id: number) {
    if (!window.confirm('¿Seguro que quieres eliminar esta marca?')) {
      return
    }

    try {
      await brandService.deleteBrand(id)
      await refreshBrands()

      if (editingId === id) {
        resetForm()
      }
    } catch {
      setError('No fue posible eliminar la marca.')
    }
  }

  return (
    <div className="row g-4">
      <div className="col-lg-5">
        <div className="card">
          <div className="card-body">
            <h2 className="h5">
              {editingId === null ? 'Nueva marca' : 'Editar marca'}
            </h2>

            {error && <div className="alert alert-danger">{error}</div>}

            <form onSubmit={handleSubmit}>
              <div className="mb-3">
                <label htmlFor="brand-name" className="form-label">
                  Nombre
                </label>

                <input
                  id="brand-name"
                  type="text"
                  className="form-control"
                  value={form.name}
                  onChange={handleChange}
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
            <h2 className="h5">Marcas</h2>

            <div className="table-responsive">
              <table className="table align-middle">
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Marca</th>
                    <th>Acciones</th>
                  </tr>
                </thead>

                <tbody>
                  {brands.map((brand) => (
                    <tr key={brand.id}>
                      <td>{brand.id}</td>
                      <td>{brand.name}</td>
                      <td>
                        <div className="d-flex gap-2">
                          <button
                            type="button"
                            className="btn btn-sm btn-outline-primary"
                            onClick={() => handleEdit(brand)}
                          >
                            Editar
                          </button>

                          <button
                            type="button"
                            className="btn btn-sm btn-outline-danger"
                            onClick={() => void handleDelete(brand.id)}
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