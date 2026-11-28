import { useState } from 'react';
import { Bell, CheckCircle2, Clock, Megaphone, MessageSquare } from 'lucide-react';
import { INITIAL_NOTICES } from '../../data/student/portalData';

export function NoticeBoardView({
  tickets,
  onSubmitTicket,
  onOpenModal,
  onNotify,
}) {
  const [courseContext, setCourseContext] = useState('Master in Vedic Astrology (A2)');
  const [question, setQuestion] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmed = question.trim();
    if (trimmed.length < 8) {
      setError('Please enter at least 8 characters describing your academic query.');
      return;
    }
    setError('');
    const created = onSubmitTicket(courseContext, trimmed);
    setQuestion('');
    onNotify(`Scholarly query #${created.id} submitted to ${created.assignedFaculty}.`);
  };

  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[#9a7215]/20 dark:border-[#e5c158]/15 pb-5">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-[#9a7215] dark:text-[#e5c158]">
            Registrar Circulars &amp; Shanka Resolution Queue
          </span>
          <h1 className="font-serif text-3xl sm:text-4xl font-semibold text-[#1f1a12] dark:text-[#f5f0e3] mt-1">
            Notice Board &amp; <em className="italic text-[#9a7215] dark:text-[#e5c158]">Faculty Queries</em>
          </h1>
          <p className="text-sm text-[#665a43] dark:text-[#d6ccb4] mt-1">
            Official announcements from the All India Institute of Occult Science and your submitted Acharya Q&amp;A tickets.
          </p>
        </div>

        <button
          type="button"
          onClick={() => onOpenModal('verify-certificate')}
          className="px-4 py-2 rounded-lg bg-[#e5c158] text-[#17130a] text-xs font-bold hover:bg-[#efd072] transition-colors cursor-pointer whitespace-nowrap self-start sm:self-auto"
        >
          Convocation Verification
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Official Notices (7 Cols) */}
        <div className="lg:col-span-7 flex flex-col gap-4">
          <div className="flex items-center gap-2">
            <Megaphone className="w-5 h-5 text-[#9a7215] dark:text-[#e5c158]" aria-hidden="true" />
            <h2 className="font-serif text-xl font-semibold text-[#1f1a12] dark:text-[#f5f0e3]">
              Institutional Circulars
            </h2>
          </div>

          {INITIAL_NOTICES.map((notice) => (
            <article
              key={notice.id}
              className="p-5 rounded-xl bg-white dark:bg-[#1b1811] border border-[#9a7215]/20 dark:border-[#e5c158]/20 shadow-sm"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                <span className="font-bold text-[#9a7215] dark:text-[#e5c158] uppercase tracking-wider">
                  {notice.category}
                  {notice.priority === 'Important' && ' · Priority'}
                </span>
                <span className="font-mono text-[#665a43] dark:text-[#b9ae95] tabular-nums">
                  {notice.date}
                </span>
              </div>
              <h3 className="font-serif text-lg font-semibold text-[#1f1a12] dark:text-[#f5f0e3] mt-1.5">
                {notice.title}
              </h3>
              <p className="text-sm text-[#665a43] dark:text-[#d6ccb4] mt-2 leading-relaxed">
                {notice.summary}
              </p>
              <div className="mt-3 pt-2.5 border-t border-[#9a7215]/15 dark:border-[#e5c158]/10 flex items-center justify-between text-xs text-[#665a43] dark:text-[#b9ae95]">
                <span>Issued by: {notice.issuedBy}</span>
                {notice.category === 'Convocation' && (
                  <button
                    type="button"
                    onClick={() => onOpenModal('verify-certificate')}
                    className="font-bold text-[#9a7215] dark:text-[#e5c158] hover:underline cursor-pointer"
                  >
                    Open Verification Form →
                  </button>
                )}
              </div>
            </article>
          ))}
        </div>

        {/* Faculty Shanka Tickets (5 Cols) */}
        <div className="lg:col-span-5 flex flex-col gap-4">
          <div className="flex items-center gap-2">
            <MessageSquare className="w-5 h-5 text-[#9a7215] dark:text-[#e5c158]" aria-hidden="true" />
            <h2 className="font-serif text-xl font-semibold text-[#1f1a12] dark:text-[#f5f0e3]">
              My Gurukul Faculty Queries
            </h2>
          </div>

          <form
            onSubmit={handleSubmit}
            className="p-5 rounded-xl bg-[#faf6ec] dark:bg-[#1b1811] border border-[#9a7215]/20 dark:border-[#e5c158]/20 flex flex-col gap-3"
          >
            <h3 className="text-sm font-bold text-[#1f1a12] dark:text-[#f5f0e3] flex items-center gap-2">
              <Bell className="w-4 h-4 text-[#9a7215] dark:text-[#e5c158]" aria-hidden="true" />
              Submit New Doubt (Shanka)
            </h3>
            <select
              aria-label="Course context for query"
              value={courseContext}
              onChange={(e) => setCourseContext(e.target.value)}
              className="w-full h-10 px-3 rounded-lg bg-white dark:bg-[#13110c] border border-[#9a7215]/25 dark:border-[#e5c158]/20 text-sm text-[#1f1a12] dark:text-[#f5f0e3] outline-none focus:ring-2 focus:ring-[#9a7215] dark:focus:ring-[#e5c158]"
            >
              <option className="dark:bg-[#1b1811]">Master in Vedic Astrology (A2)</option>
              <option className="dark:bg-[#1b1811]">Diploma in Vastu Shastra</option>
              <option className="dark:bg-[#1b1811]">Examination &amp; Convocation Cell</option>
            </select>
            <textarea
              rows={3}
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              placeholder="Write your astrological or Vastu question for faculty review..."
              className="w-full p-2.5 rounded-lg bg-white dark:bg-[#13110c] border border-[#9a7215]/25 dark:border-[#e5c158]/20 text-sm text-[#1f1a12] dark:text-[#f5f0e3] placeholder:text-[#665a43]/60 dark:placeholder:text-[#b9ae95]/40 outline-none focus:ring-2 focus:ring-[#9a7215] dark:focus:ring-[#e5c158] resize-none"
            />
            {error && <p className="text-xs text-[#ba1a1a] dark:text-[#ff857d]">{error}</p>}
            <button
              type="submit"
              className="py-2.5 px-4 rounded-lg bg-[#9a7215] dark:bg-[#e5c158] text-white dark:text-[#17130a] text-xs font-bold hover:bg-[#825e0f] dark:hover:bg-[#efd072] cursor-pointer"
            >
              Submit Query Ticket
            </button>
          </form>

          <div className="flex flex-col gap-3">
            {tickets.map((ticket) => (
              <div
                key={ticket.id}
                className="p-4 rounded-xl bg-white dark:bg-[#1b1811] border border-[#9a7215]/20 dark:border-[#e5c158]/20 shadow-sm"
              >
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="font-mono font-bold text-[#9a7215] dark:text-[#e5c158] tabular-nums">
                    #{ticket.id}
                  </span>
                  <span className="inline-flex items-center gap-1 font-semibold text-[#9a7215] dark:text-[#e5c158]">
                    {ticket.status === 'Answered' ? (
                      <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                    ) : (
                      <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                    )}
                    {ticket.status}
                  </span>
                </div>
                <p className="text-xs text-[#665a43] dark:text-[#b9ae95] mt-1">
                  {ticket.courseContext} · {ticket.assignedFaculty}
                </p>
                <p className="text-sm font-medium text-[#1f1a12] dark:text-[#f5f0e3] mt-2">
                  “{ticket.question}”
                </p>
                {ticket.reply && (
                  <div className="mt-3 p-3 rounded-lg bg-[#faf6ec] dark:bg-[#13110c] text-xs text-[#665a43] dark:text-[#d6ccb4] leading-relaxed border border-[#9a7215]/15 dark:border-[#e5c158]/10">
                    <strong className="text-[#9a7215] dark:text-[#e5c158] block mb-0.5">
                      Acharya Reply:
                    </strong>
                    {ticket.reply}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
