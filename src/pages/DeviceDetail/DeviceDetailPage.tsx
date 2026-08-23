import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { brandService } from '../../services/mock/brandService'
import { commentService } from '../../services/mock/commentService'
import { deviceService } from '../../services/mock/deviceService'
import type { Brand, Comment, Device, Image, Specification } from '../../models'

export function DeviceDetailPage() {
  const { id } = useParams()

  const [device, setDevice] = useState<Device | null>(null)
  const [brand, setBrand] = useState<Brand | null>(null)
  const [images, setImages] = useState<Image[]>([])
  const [specifications, setSpecifications] = useState<Specification[]>([])
  const [comments, setComments] = useState<Comment[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    async function loadDevice() {
      try {
        setLoading(true)
        setError(null)

        const deviceId = Number(id)

        if (!Number.isInteger(deviceId)) {
          setError('El dispositivo solicitado no es válido.')
          return
        }

        const foundDevice = await deviceService.getDeviceById(deviceId)

        if (!foundDevice) {
          setError('No encontramos el dispositivo solicitado.')
          return
        }

        const [foundBrand, deviceImages, deviceSpecifications, deviceComments] =
          await Promise.all([
            brandService.getBrandById(foundDevice.brandId),
            deviceService.getImagesByDeviceId(deviceId),
            deviceService.getSpecificationsByDeviceId(deviceId),
            commentService.getCommentsByDeviceId(deviceId),
          ])

        setDevice(foundDevice)
        setBrand(foundBrand)
        setImages(deviceImages)
        setSpecifications(deviceSpecifications)
        setComments(deviceComments)
      } catch {
        setError('No fue posible cargar la información del dispositivo.')
      } finally {
        setLoading(false)
      }
    }

    loadDevice()
  }, [id])

  if (loading) {
    return (
      <section className="container py-5">
        <p className="text-center">Cargando dispositivo...</p>
      </section>
    )
  }

  if (error || !device) {
    return (
      <section className="container py-5">
        <div className="alert alert-warning">
          {error ?? 'Dispositivo no encontrado.'}
        </div>

        <Link to="/" className="btn btn-primary">
          Volver al catálogo
        </Link>
      </section>
    )
  }

  return (
    <section className="container py-4">
      <Link to="/" className="btn btn-outline-secondary mb-4">
        ← Volver al catálogo
      </Link>

      <div className="row g-4">
        <div className="col-lg-6">
          {images.length > 0 ? (
            <div className="row g-3">
              {images.map((image) => (
                <div className="col-12" key={image.id}>
                  <img
                    src={image.url}
                    alt={`${device.name} - 'imagen'}`}
                    className="img-fluid rounded shadow-sm w-100"
                  />
                </div>
              ))}
            </div>
          ) : (
            <div className="bg-light rounded p-5 text-center">
              No hay imágenes disponibles.
            </div>
          )}
        </div>

        <div className="col-lg-6">
          <span className="badge text-bg-primary mb-2">
            {brand?.name ?? 'Marca'}
          </span>

          <h1 className="display-6 fw-bold">{device.name}</h1>

          <p className="text-muted">
            Modelo: {device.model}
          </p>

          <h2 className="h3 mb-3">
            {new Intl.NumberFormat('es-CO', {
              style: 'currency',
              currency: 'COP',
              maximumFractionDigits: 0,
            }).format(device.price)}
          </h2>

          <p>
            <strong>Fecha de lanzamiento:</strong>{' '}
            {new Intl.DateTimeFormat('es-CO').format(
              new Date(`${device.releaseDate}T00:00:00`),
            )}
          </p>

          <hr />

          <h2 className="h4">Descripción</h2>
          <p>{device.description}</p>

          <h2 className="h4 mt-4">Reseña</h2>
          <p>{device.review}</p>
        </div>
      </div>

      <div className="mt-5">
        <h2 className="h3">Especificaciones técnicas</h2>

        {specifications.length > 0 ? (
          <div className="table-responsive">
            <table className="table table-striped table-bordered">
              <tbody>
                {specifications.map((specification) => (
                  <tr key={specification.id}>
                    <th>{specification.name}</th>
                    <td>{specification.value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <p className="text-muted">
            No hay especificaciones disponibles.
          </p>
        )}
      </div>

      <div className="mt-5">
        <h2 className="h3">Opiniones de usuarios</h2>

        {comments.length > 0 ? (
          <div className="row g-3">
            {comments.map((comment) => (
              <div className="col-md-6" key={comment.id}>
                <article className="card h-100">
                  <div className="card-body">
                    <h3 className="h5">{comment.userName}</h3>

                    <p className="mb-2">
                      {'★'.repeat(comment.rating)}
                      {'☆'.repeat(5 - comment.rating)}
                    </p>

                    <p className="card-text">{comment.content}</p>

                    <small className="text-muted">
                      {new Intl.DateTimeFormat('es-CO').format(
                        new Date(comment.createdAt),
                      )}
                    </small>
                  </div>
                </article>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-muted">
            Este dispositivo todavía no tiene opiniones.
          </p>
        )}
      </div>
    </section>
  )
}