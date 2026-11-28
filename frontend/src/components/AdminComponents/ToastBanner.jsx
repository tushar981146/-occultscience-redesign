export function ToastBanner({ message, tone = 'success', onDismiss }) {
  if (!message) return null;

  const toneClasses =
    tone === 'warning'
      ? 'bg-amber-900 text-amber-50 border-amber-700'
      : tone === 'info'
        ? 'bg-surface-obsidian text-inverse-on-surface border-accent-gold/40'
        : 'bg-emerald-900 text-emerald-50 border-emerald-700';

  const iconName =
    tone === 'warning' ? 'info' : tone === 'info' ? 'notifications_active' : 'check_circle';

  return (
    <div
      role="status"
      aria-live="polite"
      className={`fixed bottom-4 left-4 right-4 sm:left-auto sm:right-5 sm:bottom-5 z-50 sm:max-w-md rounded-xl border px-4 py-3 shadow-xl flex items-center gap-3 ${toneClasses}`}
    >
      <span className="material-symbols-outlined text-[20px] shrink-0">{iconName}</span>
      <p className="text-sm font-medium leading-snug flex-1">{message}</p>
      <button
        type="button"
        onClick={onDismiss}
        aria-label="Dismiss notification"
        className="p-1.5 rounded-lg hover:bg-white/15 transition-colors shrink-0 cursor-pointer"
      >
        <span className="material-symbols-outlined text-[18px]">close</span>
      </button>
    </div>
  );
}
