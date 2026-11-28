export function GovernanceMetaStrip({ onOpenBroadcast, onExportAuditSheet }) {
  return (
    <section className="py-5 mb-6">
      <div className="bg-surface-container-lowest rounded-xl p-5 sm:p-6 shadow-sm border border-outline-variant flex flex-col lg:flex-row lg:items-center justify-between gap-5">
        <div className="flex items-start md:items-center gap-4 min-w-0">
          <div className="w-12 h-12 rounded-xl bg-surface-container border border-primary/30 flex items-center justify-center text-primary shrink-0">
            <span className="material-symbols-outlined material-symbols-filled text-[26px]">
              admin_panel_settings
            </span>
          </div>
          <div className="flex flex-col min-w-0">
            <div className="flex flex-wrap items-center gap-2 mb-2 text-xs">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-primary/35 bg-surface-container-low text-primary font-semibold">
                <span className="material-symbols-outlined text-[14px]">verified_user</span>
                Regd. Under Govt. of NCT of Delhi
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-950/10 dark:bg-emerald-950/60 border border-emerald-600/30 text-emerald-700 dark:text-emerald-300 font-semibold">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                2FA Session Authenticated
              </span>
              <span className="px-3 py-1 rounded-full bg-surface-container text-on-surface-variant border border-outline-variant font-semibold tabular-nums">
                Ref: #DL-REG-2002-8812
              </span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-semibold text-on-surface leading-tight tracking-tight">
              Institutional Governance &amp;{' '}
              <span className="font-display-serif italic text-primary">Central Operations</span>
            </h1>
            <p className="text-sm text-on-surface-variant mt-1.5">
              Academic Cycle 2024-25 • Real-time sync across Delhi Central Campus, Digital Vidya
              Portal &amp; Affiliated Exam Centers
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3 self-start lg:self-auto shrink-0">
          <button
            type="button"
            onClick={onOpenBroadcast}
            className="px-5 py-2.5 rounded-lg bg-primary-container hover:brightness-105 text-on-primary-container text-sm font-semibold shadow-sm flex items-center gap-2 transition-all whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            <span className="material-symbols-outlined text-[18px]">campaign</span>
            <span>Central Broadcast</span>
          </button>
          <button
            type="button"
            onClick={onExportAuditSheet}
            className="px-5 py-2.5 rounded-lg bg-surface-container-low hover:bg-surface-container border border-primary/35 text-on-surface text-sm font-semibold flex items-center gap-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            <span className="material-symbols-outlined text-[18px] text-primary">
              download_for_offline
            </span>
            <span>Audit Sheet</span>
          </button>
        </div>
      </div>
    </section>
  );
}
