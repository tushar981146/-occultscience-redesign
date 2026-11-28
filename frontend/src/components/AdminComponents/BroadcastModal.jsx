import { useState } from 'react';

export function BroadcastModal({ isOpen, onClose, onTransmit }) {
  const [allStudents, setAllStudents] = useState(true);
  const [facultyMembers, setFacultyMembers] = useState(true);
  const [delhiStaffOnly, setDelhiStaffOnly] = useState(false);
  const [title, setTitle] = useState(
    'Special Kundli Diagnostic Workshop by Gurudev Scheduled'
  );
  const [message, setMessage] = useState(
    'All registered students for Batch 24-B & 19-C please connect on the Vidya Portal link by 6:00 PM today for the grand inauguration address.'
  );

  if (!isOpen) return null;

  const estimatedCount =
    (allStudents ? 18120 : 0) + (facultyMembers ? 280 : 0) + (delhiStaffOnly ? 95 : 0);

  const handleSubmit = (e) => {
    e.preventDefault();
    const audiences = [];
    if (allStudents) audiences.push('All Students');
    if (facultyMembers) audiences.push('Faculty Members');
    if (delhiStaffOnly) audiences.push('Delhi Staff Only');

    onTransmit({
      id: `not-${Date.now()}`,
      title: title.trim() || 'Institutional Announcement',
      message: message.trim(),
      audiences: audiences.length > 0 ? audiences : ['All Students'],
      estimatedReach: `${estimatedCount.toLocaleString()} recipients`,
      timestamp: 'Just now',
    });
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="broadcast-modal-title"
      className="fixed inset-0 z-50 bg-black/55 backdrop-blur-sm flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="bg-surface-container-lowest rounded-xl max-w-xl w-full p-6 shadow-2xl border border-outline-variant relative"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between pb-3 mb-4 border-b border-outline-variant">
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-primary text-[24px]">
              broadcast_on_personal
            </span>
            <h3 id="broadcast-modal-title" className="text-lg font-semibold text-on-surface">
              Emergency / System Broadcast Alert
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close broadcast dialog"
            className="p-1.5 rounded-full hover:bg-surface-container-high text-on-surface-variant transition-colors cursor-pointer"
          >
            <span className="material-symbols-outlined text-[20px]">close</span>
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <span className="text-xs font-semibold text-on-surface-variant block mb-1.5">
              Target Audience
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
              <label className="p-2.5 rounded-lg bg-surface-container-low border border-outline-variant/60 flex items-center gap-2 text-sm text-on-surface cursor-pointer">
                <input
                  type="checkbox"
                  checked={allStudents}
                  onChange={(e) => setAllStudents(e.target.checked)}
                  className="accent-primary"
                />
                <span>All Students</span>
              </label>
              <label className="p-2.5 rounded-lg bg-surface-container-low border border-outline-variant/60 flex items-center gap-2 text-sm text-on-surface cursor-pointer">
                <input
                  type="checkbox"
                  checked={facultyMembers}
                  onChange={(e) => setFacultyMembers(e.target.checked)}
                  className="accent-primary"
                />
                <span>Faculty Members</span>
              </label>
              <label className="p-2.5 rounded-lg bg-surface-container-low border border-outline-variant/60 flex items-center gap-2 text-sm text-on-surface cursor-pointer">
                <input
                  type="checkbox"
                  checked={delhiStaffOnly}
                  onChange={(e) => setDelhiStaffOnly(e.target.checked)}
                  className="accent-primary"
                />
                <span>Delhi Staff Only</span>
              </label>
            </div>
          </div>

          <div>
            <label
              htmlFor="broadcast-title-input"
              className="text-xs font-semibold text-on-surface-variant block mb-1"
            >
              Broadcast Title
            </label>
            <input
              id="broadcast-title-input"
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full px-3.5 py-2 rounded-lg bg-surface-container-low text-on-surface text-sm outline-none focus:ring-2 focus:ring-primary border border-outline-variant"
            />
          </div>

          <div>
            <label
              htmlFor="broadcast-body-input"
              className="text-xs font-semibold text-on-surface-variant block mb-1"
            >
              Message Body
            </label>
            <textarea
              id="broadcast-body-input"
              rows={3}
              required
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className="w-full p-3 rounded-lg bg-surface-container-low text-on-surface text-sm outline-none focus:ring-2 focus:ring-primary border border-outline-variant"
            />
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2">
            <span className="text-xs text-on-surface-variant tabular-nums">
              Estimated Reach: ~{estimatedCount.toLocaleString()} active apps
            </span>
            <div className="flex items-center justify-end gap-2">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 rounded-lg bg-surface-container hover:bg-surface-container-high text-on-surface text-sm font-semibold transition-colors cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-4 py-2 rounded-lg bg-primary-container hover:brightness-105 text-on-primary-container text-sm font-semibold transition-all cursor-pointer"
              >
                Transmit Broadcast
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
