import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { ROUTES } from '../constants/routes';
import UnauthorizedPage from '../pages/UnauthorizedPage';
import { ScreenLoader } from './ScreenLoader';

/**
 * Role guard — renders UnauthorizedPage instead of silent redirect for clearer UX.
 */
export function RoleRoute({ roles }) {
  const { user, initializing } = useAuth();

  if (initializing) return <ScreenLoader />;

  if (!user) {
    return <Navigate to={ROUTES.login} replace />;
  }

  if (!roles.includes(user.role)) {
    return <UnauthorizedPage requiredRole={roles.join(' or ')} />;
  }

  return <Outlet />;
}
