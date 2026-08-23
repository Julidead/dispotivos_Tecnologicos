import { useState } from 'react'
import { DeviceAdmin } from '../../components/admin/DeviceAdmin'
import { BrandAdmin } from '../../components/admin/BrandAdmin'

type AdminSection = 'devices' | 'brands' | 'categories' | 'comments'

export function AdminPage() {
  const [section, setSection] = useState<AdminSection>('devices')

  return (
    <section className="container py-4">
      <div className="mb-4">
        <h1 className="h3">Administración</h1>

        <p className="text-muted">
          Gestiona dispositivos, marcas, categorías y comentarios.
        </p>
      </div>

      <div className="btn-group mb-4" role="group">
        <button
          type="button"
          className={`btn ${
            section === 'devices' ? 'btn-primary' : 'btn-outline-primary'
          }`}
          onClick={() => setSection('devices')}
        >
          Dispositivos
        </button>

        <button
          type="button"
          className={`btn ${
            section === 'brands' ? 'btn-primary' : 'btn-outline-primary'
          }`}
          onClick={() => setSection('brands')}
        >
          Marcas
        </button>

        <button
          type="button"
          className={`btn ${
            section === 'categories' ? 'btn-primary' : 'btn-outline-primary'
          }`}
          onClick={() => setSection('categories')}
        >
          Categorías
        </button>

        <button
          type="button"
          className={`btn ${
            section === 'comments' ? 'btn-primary' : 'btn-outline-primary'
          }`}
          onClick={() => setSection('comments')}
        >
          Comentarios
        </button>
      </div>

      {section === 'devices' && <DeviceAdmin />}

      {section === 'brands' && <BrandAdmin />}

      {section === 'categories' && (
        <div className="alert alert-info">
          Administración de categorías pendiente.
        </div>
      )}

      {section === 'comments' && (
        <div className="alert alert-info">
          Administración de comentarios pendiente.
        </div>
      )}
    </section>
  )
}