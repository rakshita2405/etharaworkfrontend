import { Link } from 'react-router-dom';
import { IconShield } from '../components/icons/Icons';
import { Button } from '../components/ui/Button';
import { ROUTES } from '../constants/routes';

export default function UnauthorizedPage({ requiredRole }) {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center text-center animate-fade-in">
      <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-rose-500/10 text-rose-600 dark:text-rose-400">
        <IconShield className="h-8 w-8" />
      </div>
      <h1 className="font-display text-2xl font-bold text-content">Access restricted</h1>
      <p className="mt-3 max-w-md text-sm text-content-muted">
        Your account does not have permission to view this area.
        {requiredRole ? ` ${requiredRole} role required.` : ''}
      </p>
      <Link to={ROUTES.dashboard} className="mt-8">
        <Button>Back to overview</Button>
      </Link>
    </div>
  );
}
