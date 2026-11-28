import { useState } from 'react';
import { Calendar, CheckCircle2, Clock, Radio, Video } from 'lucide-react';
import { ATTENDANCE_LEDGER, SCHEDULE_SESSIONS, STUDENT_PROFILE } from '../../data/student/portalData';
import { downloadMonthlyScheduleICS } from '../../utils/downloads';

export function ScheduleView({ onOpenModal, onNotify }) {
  const [filter, setFilter] = useState('All');

  const filteredSessions =
    filter === 'All'
      ? SCHEDULE_SESSIONS
      : SCHEDULE_SESSIONS.filter((s) => s.courseTag === filter);

  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[#9a7215]/20 dark:border-[#e5c158]/15 pb-5">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-[#9a7215] dark:text-[#e5c158]">
            Academic Calendar &amp; Attendance Ledger
          </span>
          <h1 className="font-serif text-3xl sm:text-4xl font-semibold text-[#1f1a12] dark:text-[#f5f0e3] mt-1">
            Live Class <em className="italic text-[#9a7215] dark:text-[#e5c158]">Schedule</em>
          </h1>
          <p className="text-sm text-[#665a43] dark:text-[#d6ccb4] mt-1">
            All live sessions include Zoom room synchronization and 72-hour recorded backup access.
          </p>
        </div>

        <button
          type="button"
          onClick={() => {
            downloadMonthlyScheduleICS(SCHEDULE_SESSIONS);
            onNotify('Exported AIIOS_Live_Classes_Schedule.ics.');
          }}
          className="px-4 py-2.5 rounded-lg bg-[#9a7215] dark:bg-[#e5c158] text-white dark:text-[#17130a] text-xs font-bold inline-flex items-center gap-2 hover:bg-[#825e0f] dark:hover:bg-[#efd072] transition-colors cursor-pointer whitespace-nowrap self-start sm:self-auto"
        >
          <Calendar className="w-4 h-4" aria-hidden="true" />
          Export Month Calendar (.ics)
        </button>
      </div>

      {/* Filter Segmented Control */}
      <div className="flex flex-wrap items-center gap-2">
        {['All', 'Vedic Astrology', 'Vastu Shastra', 'Doubt Clearing'].map((tag) => (
          <button
            key={tag}
            type="button"
            onClick={() => setFilter(tag)}
            className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
              filter === tag
                ? 'bg-[#e5c158] text-[#17130a] shadow-sm'
                : 'bg-white dark:bg-[#1b1811] text-[#665a43] dark:text-[#d6ccb4] border border-[#9a7215]/20 dark:border-[#e5c158]/20 hover:bg-[#f4eee0] dark:hover:bg-[#231f16]'
            }`}
          >
            {tag}
          </button>
        ))}
      </div>

      {/* Upcoming Sessions List */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filteredSessions.map((session) => (
          <article
            key={session.id}
            className="p-5 rounded-xl bg-white dark:bg-[#1b1811] border border-[#9a7215]/20 dark:border-[#e5c158]/20 shadow-sm flex flex-col justify-between gap-4"
          >
            <div>
              <div className="flex items-center justify-between gap-2 text-xs">
                <span className="font-bold text-[#9a7215] dark:text-[#e5c158]">{session.courseTag}</span>
                <span
                  className={`font-bold px-2 py-0.5 rounded text-[11px] ${
                    session.isLiveSoon
                      ? 'bg-[#9a7215] dark:bg-[#e5c158] text-white dark:text-[#17130a]'
                      : 'bg-[#f4eee0] dark:bg-[#231f16] text-[#665a43] dark:text-[#b9ae95]'
                  }`}
                >
                  {session.statusTag}
                </span>
              </div>
              <h2 className="font-serif text-xl font-semibold text-[#1f1a12] dark:text-[#f5f0e3] mt-2">
                {session.title}
              </h2>
              <p className="text-sm text-[#665a43] dark:text-[#d6ccb4] mt-1">
                Mentor: <strong className="text-[#1f1a12] dark:text-[#f5f0e3]">{session.mentor}</strong>
              </p>

              <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-[#665a43] dark:text-[#b9ae95] tabular-nums">
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-[#9a7215] dark:text-[#e5c158]" aria-hidden="true" />
                  {session.dateLabel} · {session.timeRange}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Video className="w-3.5 h-3.5 text-[#9a7215] dark:text-[#e5c158]" aria-hidden="true" />
                  {session.room}
                </span>
              </div>
            </div>

            <div className="pt-3 border-t border-[#9a7215]/15 dark:border-[#e5c158]/15 flex items-center justify-between gap-3">
              <span className="text-xs text-[#9a7215] dark:text-[#e5c158] font-semibold">
                {session.note || 'Attendance auto-logged on room entry'}
              </span>
              <button
                type="button"
                onClick={() => onOpenModal('live-room')}
                className="px-3.5 py-2 rounded-lg bg-[#9a7215] dark:bg-[#e5c158] text-white dark:text-[#17130a] text-xs font-bold hover:bg-[#825e0f] dark:hover:bg-[#efd072] inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
              >
                <Radio className="w-3.5 h-3.5" aria-hidden="true" />
                {session.isLiveSoon ? 'Enter Room #4' : 'Preview Room'}
              </button>
            </div>
          </article>
        ))}
      </div>

      {/* Attendance Ledger Table */}
      <section className="rounded-xl bg-white dark:bg-[#1b1811] border border-[#9a7215]/20 dark:border-[#e5c158]/20 shadow-sm overflow-hidden">
        <div className="p-5 border-b border-[#9a7215]/15 dark:border-[#e5c158]/15 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h2 className="font-serif text-xl font-semibold text-[#1f1a12] dark:text-[#f5f0e3]">
              Recent Attendance Verification Log
            </h2>
            <p className="text-xs text-[#665a43] dark:text-[#b9ae95] mt-0.5 tabular-nums">
              Showing recent sessions · Overall Standing: {STUDENT_PROFILE.attendanceAttended} of{' '}
              {STUDENT_PROFILE.attendanceTotal} Sessions (94% · Exam Eligible)
            </p>
          </div>
          <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#9a7215] dark:text-[#e5c158]">
            <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
            Minimum 75% Requirement Cleared
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="bg-[#faf6ec] dark:bg-[#13110c] text-xs font-bold uppercase tracking-wider text-[#665a43] dark:text-[#b9ae95] border-b border-[#9a7215]/15 dark:border-[#e5c158]/15">
                <th className="py-3 px-4">Date</th>
                <th className="py-3 px-4">Session Topic</th>
                <th className="py-3 px-4">Course Batch</th>
                <th className="py-3 px-4">Faculty</th>
                <th className="py-3 px-4 text-right">Duration</th>
                <th className="py-3 px-4 text-right">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#9a7215]/10 dark:divide-[#e5c158]/10">
              {ATTENDANCE_LEDGER.map((row) => (
                <tr key={row.id} className="hover:bg-[#faf6ec]/70 dark:hover:bg-[#231f16]">
                  <td className="py-3 px-4 text-xs font-mono text-[#665a43] dark:text-[#b9ae95] whitespace-nowrap tabular-nums">
                    {row.date}
                  </td>
                  <td className="py-3 px-4 font-semibold text-[#1f1a12] dark:text-[#f5f0e3]">
                    {row.sessionTitle}
                  </td>
                  <td className="py-3 px-4 text-xs text-[#665a43] dark:text-[#d6ccb4] whitespace-nowrap">
                    {row.course}
                  </td>
                  <td className="py-3 px-4 text-xs text-[#665a43] dark:text-[#d6ccb4] whitespace-nowrap">
                    {row.faculty}
                  </td>
                  <td className="py-3 px-4 text-xs font-mono text-right text-[#1f1a12] dark:text-[#f5f0e3] tabular-nums whitespace-nowrap">
                    {row.duration}
                  </td>
                  <td className="py-3 px-4 text-right whitespace-nowrap">
                    <span className="text-xs font-semibold text-[#9a7215] dark:text-[#e5c158]">
                      {row.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
