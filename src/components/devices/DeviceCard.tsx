import { Link } from 'react-router-dom'
import { formatDate, formatPrice } from '../../utils/format'
import type { DeviceCardView } from '../../views/deviceViews'

const DESCRIPTION_MAX_LENGTH = 140

interface DeviceCardProps {
  device: DeviceCardView
}

function shortDescription(description: string): string {
  if (description.length <= DESCRIPTION_MAX_LENGTH) {
    return description
  }

  return `${description.slice(0, DESCRIPTION_MAX_LENGTH).trimEnd()}…`
}

export function DeviceCard({ device }: DeviceCardProps) {
  return (
    <Link
      to={`/devices/${device.id}`}
      className="text-decoration-none text-reset h-100 d-block"
    >
      <article className="card h-100 shadow-sm">
        {device.coverImageUrl ? (
          <img
            src={device.coverImageUrl}
            alt={device.name}
            className="card-img-top"
            style={{ height: 180, objectFit: 'cover' }}
          />
        ) : (
          <div
            className="bg-light d-flex align-items-center justify-content-center text-muted"
            style={{ height: 180 }}
          >
            Sin imagen
          </div>
        )}
        <div className="card-body d-flex flex-column">
          <p className="text-muted small mb-1">{device.brandName}</p>
          <h2 className="h5 card-title mb-1">{device.name}</h2>
          <p className="card-subtitle text-muted mb-2">{device.model}</p>
          <p className="small mb-2">
            <span className="text-muted">Lanzamiento: </span>
            {formatDate(device.releaseDate)}
          </p>
          <p className="fw-semibold mb-2">{formatPrice(device.price)}</p>
          <p className="card-text small mb-0">{shortDescription(device.description)}</p>
        </div>
      </article>
    </Link>
  )
}
