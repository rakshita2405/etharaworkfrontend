import { Link, Outlet } from 'react-router-dom';
import { ROUTES } from '../constants/routes';

export function AuthLayout() {
  return (
    <div className="auth-backdrop relative min-h-screen overflow-hidden bg-slate-950">
      <div className="pointer-events-none absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20width=%2280%22%20height=%2280%22%20viewBox=%220%200%2080%2080%22%3E%3Cg%20fill=%22none%22%20fill-opacity=%220.06%22%3E%3Cpath%20d=%22M0%200h40v40H0zM40%2040h40v40H40z%22%20fill=%22%23fff%22/%3E%3C/g%3E%3C/svg%3E')] opacity-40" />
      <div className="relative z-10 mx-auto flex min-h-screen max-w-6xl flex-col justify-center px-4 py-12 sm:px-6 lg:px-8">
        <header className="mb-10 text-center sm:mb-12">
          <Link to={ROUTES.home} className="inline-flex items-center gap-2">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 ring-1 ring-white/20 backdrop-blur">
              <span className="text-lg font-bold text-white">E</span>
            </span>
            <span className="text-left">
              <span className="block text-sm font-semibold uppercase tracking-[0.2em] text-indigo-200/90">
                Ethara
              </span>
              <span className="block text-lg font-semibold text-white">Team Task Manager</span>
            </span>
          </Link>
        </header>
        <main className="mx-auto w-full max-w-md">
          <Outlet />
        </main>
        <p className="mt-10 text-center text-xs text-slate-300/80">
          Secure workspace access · Role-based permissions
        </p>
      </div>
    </div>
  );
}
