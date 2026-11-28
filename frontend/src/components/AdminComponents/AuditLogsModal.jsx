export function AuditLogsModal({ isOpen, logs, onClose, onExportAuditSheet }) {
  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="audit-logs-title"
      className="fixed inset-0 z-50 bg-black/55 backdrop-blur-sm flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="bg-surface-container-lowest rounded-xl max-w-2xl w-full max-h-[85vh] flex flex-col shadow-2xl border border-outline-variant"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="p-5 border-b border-outline-variant flex items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <span className="material-symbols-outlined text-primary text-[22px]">verified_user</span>
            <div>
              <h3 id="audit-logs-title" className="text-lg font-semibold text-on-surface">
                Govt. NCT Delhi Compliance &amp; Batch Audit Logs
              </h3>
              <p className="text-xs text-on-surface-variant">
                Ref: #DL-REG-2002-8812 • Immutable Registrar Trail
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close audit logs"
            className="p-1.5 rounded-full hover:bg-surface-container-high text-on-surface-variant cursor-pointer"
          >
            <span className="material-symbols-outlined text-[20px]">close</span>
          </button>
        </div>

        <div className="p-5 overflow-y-auto space-y-3 flex-1">
          {logs.map((entry) => (
            <div
              key={entry.id}
              className="p-3.5 rounded-lg bg-surface-container-low border border-outline-variant/60 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
            >
              <div>
                <p className="text-sm font-semibold text-on-surface">{entry.action}</p>
                <p className="text-xs text-on-surface-variant mt-0.5 tabular-nums">
                  {entry.timestamp} • {entry.actor} • Ref: {entry.reference}
                </p>
              </div>
              <span className="px-2.5 py-0.5 rounded-full bg-emerald-100 dark:bg-emerald-950/70 text-emerald-800 dark:text-emerald-300 text-xs font-semibold self-start sm:self-auto">
                {entry.status}
              </span>
            </div>
          ))}
        </div>

        <div className="p-4 border-t border-outline-variant flex items-center justify-end gap-2">
          <button
            type="button"
            onClick={onExportAuditSheet}
            className="px-4 py-2 rounded-lg bg-primary-container hover:brightness-105 text-on-primary-container text-xs font-semibold flex items-center gap-1.5 cursor-pointer"
          >
            <span className="material-symbols-outlined text-[16px]">download</span>
            Export Full Ledger
          </button>
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-lg bg-surface-container hover:bg-surface-container-high text-on-surface text-xs font-semibold cursor-pointer"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
