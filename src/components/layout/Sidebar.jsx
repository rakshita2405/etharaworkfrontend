import { NavLink } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { NAV_ITEMS } from '../../config/navigation';

export function Sidebar({ onNavigate }) {
  const { user, isAdmin } = useAuth();

  const items = NAV_ITEMS.filter((item) => item.roles.includes(user?.role));

  return (
    <aside className="flex h-full flex-col border-r border-border bg-surface-elevated">
      <div className="flex h-16 items-center gap-3 border-b border-border px-5">
        <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 to-violet-600 text-sm font-bold text-white shadow-glow">
          E
        </span>
        <div className="min-w-0">
          <p className="truncate font-display text-sm font-bold text-content">Ethara</p>
          <p className="truncate text-[11px] text-content-faint">Task workspace</p>
        </div>
      </div>

      <nav className="flex-1 space-y-1 p-3">
        {items.map((item) => {
          const Icon = item.icon;
          const label = isAdmin && item.labelAdmin ? item.labelAdmin : item.label;
          return (
            <NavLink
              key={item.to}
              to={item.to}
              onClick={onNavigate}
              className={({ isActive }) =>
                `nav-link ${isActive ? 'nav-link-active' : ''}`
              }
            >
              <Icon />
              {label}
            </NavLink>
          );
        })}
      </nav>

      <div className="border-t border-border p-4">
        <div className="rounded-xl bg-surface-muted p-3">
          <p className="truncate text-sm font-medium text-content">{user?.name}</p>
          <p className="truncate text-xs text-content-faint">{user?.email}</p>
          <span className="mt-2 inline-flex rounded-full bg-accent-muted px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-accent">
            {isAdmin ? 'Administrator' : 'Member'}
          </span>
        </div>
      </div>
    </aside>
  );
}
