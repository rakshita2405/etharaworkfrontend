import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../context/ThemeContext';
import { IconMenu, IconMoon, IconSun } from '../icons/Icons';
import { Button } from '../ui/Button';

export function TopBar({ onMenuClick }) {
  const { logout } = useAuth();
  const { isDark, toggleTheme } = useTheme();

  return (
    <header className="sticky top-0 z-30 flex h-16 items-center justify-between gap-4 border-b border-border bg-surface-elevated/90 px-4 backdrop-blur-xl sm:px-6">
      <button
        type="button"
        onClick={onMenuClick}
        className="rounded-xl p-2 text-content-muted transition hover:bg-surface-muted lg:hidden"
        aria-label="Open menu"
      >
        <IconMenu />
      </button>

      <div className="hidden flex-1 lg:block" />

      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={toggleTheme}
          className="rounded-xl border border-border p-2.5 text-content-muted transition hover:border-border hover:bg-surface-muted hover:text-content"
          aria-label="Toggle theme"
        >
          {isDark ? <IconSun className="h-5 w-5" /> : <IconMoon className="h-5 w-5" />}
        </button>
        <Button variant="secondary" size="sm" onClick={logout}>
          Sign out
        </Button>
      </div>
    </header>
  );
}
