export function AdmissionsDeskCard({
  candidates,
  pendingCount,
  onAuthorize,
  onReject,
  onVerifyOtp,
  onOpenBatchLogs,
}) {
  return (
    <div className="bg-surface-container-lowest rounded-xl p-5 sm:p-6 shadow-sm border border-outline-variant flex-1 flex flex-col justify-between h-full">
      <div>
        <div className="flex items-center justify-between mb-2">
          <div>
            <span className="text-xs uppercase tracking-wider text-primary font-semibold block">
              Desk Pipeline
            </span>
            <h3 className="text-xl font-semibold text-on-surface">Admissions &amp; OTP Desk</h3>
          </div>
          <span className="w-8 h-8 rounded-full bg-surface-container border border-primary/35 text-primary flex items-center justify-center text-xs font-bold tabular-nums shrink-0">
            {pendingCount}
          </span>
        </div>

        <p className="text-sm text-on-surface-variant mb-4 leading-relaxed">
          Identity KYC validation for newly enrolled sadhaks and scholars. Roll numbers auto-generate
          upon approval.
        </p>

        <div className="space-y-2.5">
          {candidates.map((candidate) => (
            <div
              key={candidate.id}
              className="p-3 rounded-lg bg-surface-container-low border border-outline-variant/60 flex flex-wrap sm:flex-nowrap items-center justify-between gap-2.5"
            >
              <div className="flex items-center gap-2.5 min-w-0 flex-1">
                <div
                  className={`w-9 h-9 rounded-full ${candidate.avatarBgClass} flex items-center justify-center font-bold text-sm shrink-0`}
                >
                  {candidate.initials}
                </div>
                <div className="min-w-0">
                  <span className="text-sm font-semibold text-on-surface block truncate">
                    {candidate.name}
                  </span>
                  <span className="text-xs text-on-surface-variant truncate block tabular-nums">
                    {candidate.phone} • {candidate.program}
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-1.5 shrink-0 ml-auto">
                {candidate.status === 'pending_auth' && (
                  <>
                    <button
                      type="button"
                      onClick={() => onAuthorize(candidate.id)}
                      title="Verify OTP & Issue Roll No"
                      className="px-3 py-1.5 rounded-md bg-primary-container hover:brightness-105 text-on-primary-container text-xs font-semibold shadow-sm transition-all whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                    >
                      Authorize
                    </button>
                    <button
                      type="button"
                      onClick={() => onReject(candidate.id)}
                      title="Reject Application"
                      aria-label={`Reject ${candidate.name}`}
                      className="p-1.5 rounded-md text-error hover:bg-error-container/40 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-error"
                    >
                      <span className="material-symbols-outlined text-[18px]">close</span>
                    </button>
                  </>
                )}

                {candidate.status === 'approved' && (
                  <span className="px-2.5 py-1 rounded-md bg-emerald-100 dark:bg-emerald-950/70 text-emerald-800 dark:text-emerald-300 text-xs font-semibold tabular-nums whitespace-nowrap">
                    Roll: {candidate.rollNo}
                  </span>
                )}

                {candidate.status === 'awaiting_otp' && (
                  <button
                    type="button"
                    onClick={() => onVerifyOtp(candidate.id)}
                    title="Click to confirm OTP verification"
                    className="px-2.5 py-1.5 rounded-md bg-amber-100 dark:bg-amber-950/70 text-amber-900 dark:text-amber-300 hover:bg-amber-200 dark:hover:bg-amber-900/60 text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                  >
                    Verify OTP
                  </button>
                )}

                {candidate.status === 'rejected' && (
                  <span className="px-2.5 py-1 rounded-md bg-error-container text-on-error-container text-xs font-semibold whitespace-nowrap">
                    Declined
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-4 p-4 rounded-lg bg-surface-container flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 min-w-0">
          <span className="material-symbols-outlined text-primary text-[20px] shrink-0">
            verified_user
          </span>
          <span className="text-xs font-medium text-on-surface">
            Govt. NCT Delhi Anti-Fraud Audit: In Compliance
          </span>
        </div>
        <button
          type="button"
          onClick={onOpenBatchLogs}
          className="text-xs font-bold text-primary hover:underline whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded px-1 py-0.5"
        >
          Batch Logs →
        </button>
      </div>
    </div>
  );
}
