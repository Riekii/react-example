import {
  Navigate,
  createBrowserRouter,
  useLocation,
} from 'react-router-dom'
import type { ReactNode } from 'react'
import { useAppState } from '../features/context/AppStateContext'
import { AdvancedPage } from '../pages/AdvancedPage'
import { FormsPage } from '../pages/FormsPage'
import { HomePage } from '../pages/HomePage'
import { HooksPage } from '../pages/HooksPage'
import { Layout } from '../pages/Layout'
import { NetworkPage } from '../pages/NetworkPage'
import {
  AdminRoute,
  ProfileByParam,
  RoutingIndex,
  RoutingPage,
} from '../pages/RoutingPage'
import { StatePage } from '../pages/StatePage'

function AdminGuard({ children }: { children: ReactNode }) {
  const {
    state: { role },
  } = useAppState()
  const location = useLocation()

  if (role !== 'admin') {
    return <Navigate to="/routing" state={{ from: location.pathname }} replace />
  }

  return <>{children}</>
}

export const router = createBrowserRouter([
  {
    path: '/',
    element: <Layout />,
    children: [
      { index: true, element: <HomePage /> },
      {
        path: 'routing',
        element: <RoutingPage />,
        children: [
          { index: true, element: <RoutingIndex /> },
          { path: 'perfil/:userId', element: <ProfileByParam /> },
          {
            path: 'admin',
            element: (
              <AdminGuard>
                <AdminRoute />
              </AdminGuard>
            ),
          },
        ],
      },
      { path: 'state', element: <StatePage /> },
      { path: 'hooks', element: <HooksPage /> },
      { path: 'network', element: <NetworkPage /> },
      { path: 'forms', element: <FormsPage /> },
      { path: 'advanced', element: <AdvancedPage /> },
    ],
  },
])
