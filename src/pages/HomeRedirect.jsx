import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { ROUTES } from '../constants/routes';
import { ScreenLoader } from '../components/ScreenLoader';

export default function HomeRedirect() {
  const { user, initializing } = useAuth();

  if (initializing) {
    return <ScreenLoader />;
  }

  if (user) {
    return <Navigate to={ROUTES.dashboard} replace />;
  }

  return <Navigate to={ROUTES.login} replace />;
}
