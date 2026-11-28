export function KpiGrid({ pendingAdmissionsCount, activeBatchCount }) {
  return (
    <section className="mb-8" aria-label="Executive Analytics KPIs">
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <div className="bg-surface-container-lowest rounded-xl p-6 shadow-sm border border-outline-variant flex flex-col justify-between hover:border-primary/45 transition-colors">
          <div className="flex items-center justify-between mb-4">
            <span className="text-xs font-semibold uppercase tracking-wider text-on-surface-variant">
              Total Registered Seekers
            </span>
            <span className="w-8 h-8 rounded-lg bg-surface-container border border-primary/25 text-primary flex items-center justify-center shrink-0">
              <span className="material-symbols-outlined text-[18px]">groups</span>
            </span>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="font-display-serif text-4xl sm:text-[44px] leading-none font-semibold text-on-surface tracking-tight tabular-nums">
              97,420
            </span>
            <span className="text-xs text-primary font-semibold whitespace-nowrap">
              +1,240 this mo.
            </span>
          </div>
          <div className="mt-4 pt-1 flex items-center justify-between text-on-surface-variant text-sm">
            <span>Active Enrollment Ratio</span>
            <span className="font-semibold text-on-surface tabular-nums">94.8% Active</span>
          </div>
          <div className="w-full bg-surface-container-high h-1.5 rounded-full mt-2 overflow-hidden">
            <div className="bg-primary h-full rounded-full w-[94%]" />
          </div>
        </div>

        <div className="bg-surface-container-lowest rounded-xl p-6 shadow-sm border border-outline-variant flex flex-col justify-between hover:border-primary/45 transition-colors">
          <div className="flex items-center justify-between mb-4">
            <span className="text-xs font-semibold uppercase tracking-wider text-on-surface-variant">
              Active Live Batches
            </span>
            <span className="w-8 h-8 rounded-lg bg-surface-container border border-primary/25 text-primary flex items-center justify-center shrink-0">
              <span className="material-symbols-outlined text-[18px]">school</span>
            </span>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="font-display-serif text-4xl sm:text-[44px] leading-none font-semibold text-on-surface tracking-tight tabular-nums">
              {activeBatchCount}
            </span>
            <span className="text-xs text-primary font-semibold whitespace-nowrap">
              Across 8 Disciplines
            </span>
          </div>
          <div className="mt-4 pt-1 flex items-center justify-between text-on-surface-variant text-sm">
            <span className="tabular-nums">12 Live Now</span>
            <span className="inline-flex items-center gap-1.5 text-emerald-700 dark:text-emerald-400 font-semibold text-xs">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
              High Concurrency
            </span>
          </div>
          <div className="w-full bg-surface-container-high h-1.5 rounded-full mt-2 overflow-hidden">
            <div className="bg-primary-container h-full rounded-full w-[78%]" />
          </div>
        </div>

        <div className="bg-surface-container-lowest rounded-xl p-6 shadow-sm border border-outline-variant flex flex-col justify-between hover:border-primary/45 transition-colors">
          <div className="flex items-center justify-between mb-4">
            <span className="text-xs font-semibold uppercase tracking-wider text-on-surface-variant">
              Live Class Attendance Today
            </span>
            <span className="w-8 h-8 rounded-lg bg-surface-container border border-primary/25 text-primary flex items-center justify-center shrink-0">
              <span className="material-symbols-outlined text-[18px]">co_present</span>
            </span>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="font-display-serif text-4xl sm:text-[44px] leading-none font-semibold text-on-surface tracking-tight tabular-nums">
              1,420
            </span>
            <span className="text-xs text-primary font-semibold whitespace-nowrap">
              Real-time Vidya Hub
            </span>
          </div>
          <div className="mt-4 pt-1 flex items-center justify-between text-on-surface-variant text-sm">
            <span>Vedic Zoom/Meet Stream</span>
            <span className="font-semibold text-on-surface tabular-nums">99.4% Uptime</span>
          </div>
          <div className="w-full bg-surface-container-high h-1.5 rounded-full mt-2 overflow-hidden">
            <div className="bg-tertiary h-full rounded-full w-[88%]" />
          </div>
        </div>

        <div className="bg-surface-container-lowest rounded-xl p-6 shadow-sm border border-outline-variant flex flex-col justify-between hover:border-primary/45 transition-colors">
          <div className="flex items-center justify-between mb-4">
            <span className="text-xs font-semibold uppercase tracking-wider text-on-surface-variant">
              Admissions &amp; Clearances
            </span>
            <span className="w-8 h-8 rounded-lg bg-surface-container border border-primary/25 text-primary flex items-center justify-center shrink-0">
              <span className="material-symbols-outlined text-[18px]">payments</span>
            </span>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="font-display-serif text-4xl sm:text-[44px] leading-none font-semibold text-primary tracking-tight tabular-nums">
              ₹42.8L
            </span>
            <span className="text-xs text-on-surface-variant font-medium whitespace-nowrap">
              Current Cycle
            </span>
          </div>
          <div className="mt-4 pt-1 flex items-center justify-between text-on-surface-variant text-sm">
            <span>Pending OTP/Verifications</span>
            <span className="font-semibold text-primary tabular-nums">
              {pendingAdmissionsCount} Actions Required
            </span>
          </div>
          <div className="w-full bg-surface-container-high h-1.5 rounded-full mt-2 overflow-hidden">
            <div className="bg-primary-container h-full rounded-full w-[62%]" />
          </div>
        </div>
      </div>
    </section>
  );
}
