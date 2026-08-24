import { useEffect, useState } from 'react'
import { categoryService } from '../../services/mock/categoryService'
import type { Category } from '../../models'

const emptyForm = {
  name: '',
}

type CategoryForm = typeof emptyForm

export function CategoryAdmin() {
  const [categories, setCategories] = useState<Category[]>([])
  const [form, setForm] = useState<CategoryForm>(emptyForm)
  const [editingId, setEditingId] = useState<number | null>(null)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    let cancelled = false

    async function load() {
      const data = await categoryService.getCategories()

      if (!cancelled) {
        setCategories(data)
      }
    }

    void load()

    return () => {
      cancelled = true
    }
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

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setError(null)

    if (!form.name.trim()) {
      setError('El nombre es obligatorio.')
      return
    }

    if (editingId === null) {
      await categoryService.createCategory(form)
    } else {
      await categoryService.updateCategory(editingId, form)
    }

    const data = await categoryService.getCategories()
    setCategories(data)
    resetForm()
  }

  function handleEdit(category: Category) {
    setEditingId(category.id)

    setForm({
      name: category.name,
    })
  }

  async function handleDelete(id: number) {
    const confirmed = window.confirm(
      '¿Seguro que quieres eliminar esta categoría?',
    )

    if (!confirmed) {
      return
    }

    await categoryService.deleteCategory(id)

    const data = await categoryService.getCategories()
    setCategories(data)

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
              {editingId === null ? 'Nueva categoría' : 'Editar categoría'}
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
            <h2 className="h5">Categorías</h2>

            <div className="table-responsive">
              <table className="table align-middle">
                <thead>
                  <tr>
                    <th>Nombre</th>
                    <th>Acciones</th>
                  </tr>
                </thead>

                <tbody>
                  {categories.map((category) => (
                    <tr key={category.id}>
                      <td>{category.name}</td>

                      <td>
                        <div className="d-flex gap-2">
                          <button
                            type="button"
                            className="btn btn-sm btn-outline-primary"
                            onClick={() => handleEdit(category)}
                          >
                            Editar
                          </button>

                          <button
                            type="button"
                            className="btn btn-sm btn-outline-danger"
                            onClick={() => void handleDelete(category.id)}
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