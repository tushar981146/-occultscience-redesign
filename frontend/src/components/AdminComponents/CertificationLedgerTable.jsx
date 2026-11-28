import { useMemo, useState } from 'react';

export function CertificationLedgerTable({
  records,
  onSignRecord,
  onBatchSignOff,
  onDownloadCertificate,
}) {
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');

  const filteredRecords = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return records.filter((r) => {
      const matchesStatus = statusFilter === 'all' || r.status === statusFilter;
      const matchesQuery =
        !q ||
        r.credentialId.toLowerCase().includes(q) ||
        r.candidateName.toLowerCase().includes(q) ||
        r.specialization.toLowerCase().includes(q);
      return matchesStatus && matchesQuery;
    });
  }, [records, searchQuery, statusFilter]);

  const pendingSignCount = records.filter((r) => r.status === 'pending_sign').length;

  const filterOptions = [
    { key: 'all', label: `All Records (${records.length})` },
    {
      key: 'conferred',
      label: `Conferred (${records.filter((r) => r.status === 'conferred').length})`,
    },
    {
      key: 'pending_sign',
      label: `Pending Sign (${pendingSignCount})`,
    },
  ];

  return (
    <section
      className="mb-10"
      aria-label="22nd Convocation Degree Issuance and Accreditation Pipeline"
    >
      <div className="bg-surface-container-lowest rounded-xl p-5 sm:p-6 shadow-sm border border-outline-variant">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-5">
          <div>
            <span className="text-xs uppercase tracking-wider text-primary font-semibold block">
              Institutional Ledger
            </span>
            <h3 className="text-xl font-semibold text-on-surface">
              22nd Convocation Degree Issuance &amp; Accreditation Pipeline
            </h3>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
            <div className="relative">
              <span className="material-symbols-outlined text-[18px] text-on-surface-variant absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none">
                search
              </span>
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by Roll No or Student..."
                aria-label="Search certification ledger by Roll No or Student"
                className="pl-9 pr-4 py-2 rounded-lg bg-surface-container-low text-on-surface text-sm outline-none focus:ring-2 focus:ring-primary w-full sm:w-64 border border-outline-variant"
              />
            </div>
            <button
              type="button"
              onClick={onBatchSignOff}
              disabled={pendingSignCount === 0}
              className={`px-4 py-2 rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5 whitespace-nowrap transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                pendingSignCount > 0
                  ? 'bg-primary-container hover:brightness-105 text-on-primary-container cursor-pointer'
                  : 'bg-surface-container-high text-on-surface-variant cursor-not-allowed'
              }`}
            >
              <span className="material-symbols-outlined text-[16px]">verified</span>
              <span>
                {pendingSignCount > 0 ? `Batch Sign Off (${pendingSignCount})` : 'All Signed Off'}
              </span>
            </button>
          </div>
        </div>

        <div
          className="flex flex-wrap items-center gap-1.5 mb-5"
          role="group"
          aria-label="Filter ledger status"
        >
          {filterOptions.map((item) => (
            <button
              key={item.key}
              type="button"
              onClick={() => setStatusFilter(item.key)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                statusFilter === item.key
                  ? 'bg-primary-container text-on-primary-container'
                  : 'bg-surface-container-low border border-outline-variant/60 text-on-surface-variant hover:text-on-surface'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        {/* Mobile Card View */}
        <div className="md:hidden space-y-3">
          {filteredRecords.length === 0 ? (
            <div className="py-8 text-center text-sm text-on-surface-variant">
              No matching convocation records found.
            </div>
          ) : (
            filteredRecords.map((record) => (
              <div
                key={record.credentialId}
                className="p-4 rounded-xl bg-surface-container-low border border-outline-variant/60 space-y-2.5"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-xs text-primary font-bold tabular-nums">
                    {record.credentialId}
                  </span>
                  {record.status === 'conferred' ? (
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-100 dark:bg-emerald-950/70 text-emerald-800 dark:text-emerald-300 text-xs font-semibold">
                      Conferred &amp; Sealed
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-amber-100 dark:bg-amber-950/70 text-amber-900 dark:text-amber-300 text-xs font-semibold">
                      Pending Registrar Sign
                    </span>
                  )}
                </div>
                <div>
                  <p className="text-sm font-semibold text-on-surface">{record.candidateName}</p>
                  <p className="text-xs text-on-surface-variant">{record.advisorOrBatch}</p>
                </div>
                <p className="text-xs text-on-surface">{record.specialization}</p>
                <div className="pt-2 border-t border-outline-variant/30 flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-secondary">{record.meritLevel}</span>
                  {record.status === 'conferred' ? (
                    <button
                      type="button"
                      onClick={() => onDownloadCertificate(record)}
                      className="px-3 py-1.5 rounded-lg bg-surface-container-high text-primary text-xs font-semibold"
                    >
                      Download PDF
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => onSignRecord(record.credentialId)}
                      className="px-3 py-1.5 rounded-lg bg-primary-container text-on-primary-container text-xs font-semibold"
                    >
                      Review &amp; Sign
                    </button>
                  )}
                </div>
              </div>
            ))
          )}
        </div>

        {/* Desktop Tabular View */}
        <div className="hidden md:block overflow-x-auto">
          <table className="w-full text-left text-sm min-w-[780px]">
            <thead>
              <tr className="bg-surface-container-low text-on-surface-variant text-xs uppercase tracking-wider">
                <th className="py-3 px-4 rounded-l-lg font-semibold">Credential ID</th>
                <th className="py-3 px-4 font-semibold">Candidate Name</th>
                <th className="py-3 px-4 font-semibold">Specialization</th>
                <th className="py-3 px-4 font-semibold">Convocation Status</th>
                <th className="py-3 px-4 font-semibold">Merit Level</th>
                <th className="py-3 px-4 rounded-r-lg text-right font-semibold">
                  Certificate Ledger
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-surface-container">
              {filteredRecords.length === 0 ? (
                <tr>
                  <td colSpan={6} className="py-10 text-center text-on-surface-variant">
                    No matching convocation records found for &ldquo;{searchQuery}&rdquo;.
                  </td>
                </tr>
              ) : (
                filteredRecords.map((record) => (
                  <tr
                    key={record.credentialId}
                    className="hover:bg-surface-container-low/60 transition-colors"
                  >
                    <td className="py-4 px-4 font-mono text-xs text-primary font-bold tabular-nums whitespace-nowrap">
                      {record.credentialId}
                    </td>
                    <td className="py-4 px-4">
                      <span className="text-sm font-semibold text-on-surface block">
                        {record.candidateName}
                      </span>
                      <span className="text-on-surface-variant text-xs block">
                        {record.advisorOrBatch}
                      </span>
                    </td>
                    <td className="py-4 px-4 text-on-surface">{record.specialization}</td>
                    <td className="py-4 px-4 whitespace-nowrap">
                      {record.status === 'conferred' ? (
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-100 dark:bg-emerald-950/70 text-emerald-800 dark:text-emerald-300 text-xs font-semibold">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 dark:bg-emerald-400" />
                          Conferred &amp; Sealed
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-amber-100 dark:bg-amber-950/70 text-amber-900 dark:text-amber-300 text-xs font-semibold">
                          Pending Registrar Sign
                        </span>
                      )}
                    </td>
                    <td className="py-4 px-4 whitespace-nowrap">
                      {record.meritHighlight ? (
                        <span className="px-2.5 py-0.5 rounded-full bg-accent-gold/20 text-secondary text-xs font-bold">
                          {record.meritLevel}
                        </span>
                      ) : (
                        <span className="text-xs text-on-surface-variant font-medium">
                          {record.meritLevel}
                        </span>
                      )}
                    </td>
                    <td className="py-4 px-4 text-right whitespace-nowrap">
                      {record.status === 'conferred' ? (
                        <button
                          type="button"
                          onClick={() => onDownloadCertificate(record)}
                          className="text-xs text-primary hover:text-primary-container font-semibold cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded px-2 py-1"
                        >
                          Download Hologram PDF
                        </button>
                      ) : (
                        <button
                          type="button"
                          onClick={() => onSignRecord(record.credentialId)}
                          className="text-xs text-primary hover:text-primary-container font-semibold cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded px-2 py-1"
                        >
                          Review &amp; Sign
                        </button>
                      )}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
