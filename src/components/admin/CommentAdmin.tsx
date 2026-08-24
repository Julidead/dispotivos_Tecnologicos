import { useEffect, useState } from 'react'
import { commentService } from '../../services/mock/commentService'
import type { Comment } from '../../models'

export function CommentAdmin() {
  const [comments, setComments] = useState<Comment[]>([])
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    let cancelled = false

    async function load() {
      try {
        const data = await commentService.getComments()

        if (!cancelled) {
          setComments(data)
        }
      } catch {
        if (!cancelled) {
          setError('No fue posible cargar los comentarios.')
        }
      }
    }

    void load()

    return () => {
      cancelled = true
    }
  }, [])

  async function handleDelete(id: number) {
    const confirmed = window.confirm(
      '¿Seguro que quieres eliminar este comentario?',
    )

    if (!confirmed) {
      return
    }

    try {
      const deleted = await commentService.deleteComment(id)

      if (!deleted) {
        setError('No fue posible eliminar el comentario.')
        return
      }

      setComments((current) =>
        current.filter((comment) => comment.id !== id),
      )
    } catch {
      setError('No fue posible eliminar el comentario.')
    }
  }

  return (
    <div className="card">
      <div className="card-body">
        <h2 className="h5">Comentarios</h2>

        {error && <div className="alert alert-danger">{error}</div>}

        {comments.length === 0 ? (
          <p className="text-muted mb-0">
            No hay comentarios registrados.
          </p>
        ) : (
          <div className="table-responsive">
            <table className="table align-middle">
              <thead>
                <tr>
                  <th>Usuario</th>
                  <th>Dispositivo</th>
                  <th>Calificación</th>
                  <th>Comentario</th>
                  <th>Fecha</th>
                  <th>Acciones</th>
                </tr>
              </thead>

              <tbody>
                {comments.map((comment) => (
                  <tr key={comment.id}>
                    <td>{comment.userName}</td>
                    <td>{comment.deviceId}</td>
                    <td>{comment.rating}/5</td>
                    <td>{comment.content}</td>
                    <td>
                      {new Intl.DateTimeFormat('es-CO').format(
                        new Date(comment.createdAt),
                      )}
                    </td>
                    <td>
                      <button
                        type="button"
                        className="btn btn-sm btn-outline-danger"
                        onClick={() => void handleDelete(comment.id)}
                      >
                        Eliminar
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  )
}