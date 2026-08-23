import type { DeviceCardView } from '../../views/deviceViews'
import { DeviceCard } from './DeviceCard'

interface DeviceListProps {
  devices: DeviceCardView[]
}

export function DeviceList({ devices }: DeviceListProps) {
  return (
    <div className="row g-4">
      {devices.map((device) => (
        <div key={device.id} className="col-12 col-sm-6 col-lg-4">
          <DeviceCard device={device} />
        </div>
      ))}
    </div>
  )
}
