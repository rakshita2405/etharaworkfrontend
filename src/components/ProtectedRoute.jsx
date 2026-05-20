import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { ROUTES } from '../constants/routes';
import { ScreenLoader } from './ScreenLoader';

/** Requires a valid JWT and hydrated user profile. */
export function ProtectedRoute() {
  const { user, initializing } = useAuth();
  const location = useLocation();

  if (initializing) {
    return <ScreenLoader />;
  }

  if (!user) {
    return <Navigate to={ROUTES.login} replace state={{ from: location.pathname }} />;
  }

  return <Outlet />;
}

/** Sends authenticated users away from public auth screens. */
export function GuestRoute() {
  const { user, initializing } = useAuth();

  if (initializing) {
    return <ScreenLoader />;
  }

  if (user) {
    return <Navigate to={ROUTES.dashboard} replace />;
  }

  return <Outlet />;
}
