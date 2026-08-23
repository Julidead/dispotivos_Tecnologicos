import { createBrowserRouter } from 'react-router-dom'
import { AppLayout } from '../components/layout/AppLayout'
import { AdminPage } from '../pages/Admin/AdminPage'
import { DeviceDetailPage } from '../pages/DeviceDetail/DeviceDetailPage'
import { HomePage } from '../pages/Home/HomePage'

export const router = createBrowserRouter([
  {
    path: '/',
    element: <AppLayout />,
    children: [
      { index: true, element: <HomePage /> },
      { path: 'devices/:id', element: <DeviceDetailPage /> },
      { path: 'admin', element: <AdminPage /> },
    ],
  },
])
