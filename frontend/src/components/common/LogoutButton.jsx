import { useState } from 'react';
import { LogOut } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useAuthStore } from '../../store/useAuthstore.js';

export function LogoutButton() {
  const [error, setError] = useState('');
  const logout = useAuthStore((state) => state.logout);
  const isLoggingOut = useAuthStore((state) => state.isLoggingOut);
  const navigate = useNavigate();

  const handleLogout = async () => {
    setError('');

    try {
      await logout();
      navigate('/', { replace: true });
    } catch (logoutError) {
      setError(logoutError.message);
    }
  };

  return (
    <div className="relative shrink-0">
      <button
        type="button"
        onClick={handleLogout}
        disabled={isLoggingOut}
        aria-label={isLoggingOut ? 'Signing out' : 'Sign out'}
        className="h-9 px-3 rounded-lg border border-outline-variant bg-surface-container text-on-surface hover:bg-surface-container-high disabled:opacity-60 inline-flex items-center justify-center gap-1.5 text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer"
      >
        <LogOut className="h-4 w-4" aria-hidden="true" />
        <span className="hidden sm:inline">
          {isLoggingOut ? 'Signing out...' : 'Sign out'}
        </span>
      </button>
      {error && (
        <span
          role="alert"
          className="absolute right-0 top-full z-[60] mt-2 w-56 rounded-lg border border-error/30 bg-surface-container-lowest px-3 py-2 text-xs text-error shadow-lg"
        >
          {error}
        </span>
      )}
    </div>
  );
}
