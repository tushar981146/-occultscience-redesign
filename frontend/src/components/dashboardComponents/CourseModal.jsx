import { Calendar, CheckCircle2, Clock, GraduationCap, X } from 'lucide-react';

export function CourseModal({ course, onClose, onBookDemo }) {
  if (!course) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="course-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl bg-surface-container-lowest dark:bg-inverse-surface text-on-surface dark:text-inverse-on-surface border border-outline-variant/30 dark:border-accent-gold/25 shadow-2xl p-6 sm:p-8 space-y-6"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div className="space-y-1.5">
            <span className="text-label-sm uppercase tracking-wider text-primary dark:text-accent-gold">
              {course.number} · {course.category}
            </span>
            <h2
              id="course-modal-title"
              className="text-headline-md text-on-surface dark:text-inverse-on-surface"
            >
              {course.title}
            </h2>
            <p className="text-body-sm text-on-surface-variant dark:text-inverse-on-surface/80">
              Led by {course.instructor}
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close course details"
            className="p-2 rounded-lg border border-outline-variant/40 dark:border-accent-gold/20 text-on-surface-variant dark:text-inverse-on-surface hover:bg-primary/10 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <p className="text-body-md text-on-surface-variant dark:text-inverse-on-surface/85 leading-relaxed">
          {course.description}
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div className="p-3.5 rounded-xl bg-surface-cream dark:bg-surface-obsidian">
            <div className="flex items-center gap-1.5 text-label-sm text-primary dark:text-accent-gold">
              <Clock className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Duration</span>
            </div>
            <div className="text-body-sm font-medium mt-1 tabular-nums">
              {course.duration}
            </div>
          </div>
          <div className="p-3.5 rounded-xl bg-surface-cream dark:bg-surface-obsidian">
            <div className="flex items-center gap-1.5 text-label-sm text-primary dark:text-accent-gold">
              <Calendar className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Next Batch</span>
            </div>
            <div className="text-body-sm font-medium mt-1 tabular-nums">
              {course.nextBatch}
            </div>
          </div>
          <div className="p-3.5 rounded-xl bg-surface-cream dark:bg-surface-obsidian">
            <div className="flex items-center gap-1.5 text-label-sm text-primary dark:text-accent-gold">
              <GraduationCap className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Course Fee</span>
            </div>
            <div className="text-body-sm font-semibold mt-1 tabular-nums">
              {course.fee}
            </div>
          </div>
        </div>

        <div className="text-body-sm text-on-surface-variant dark:text-inverse-on-surface/75 tabular-nums">
          Batch Timing:{' '}
          <strong className="text-on-surface dark:text-inverse-on-surface">
            {course.batchTiming}
          </strong>{' '}
          · {course.certification}
        </div>

        <div className="space-y-3">
          <h3 className="text-label-lg text-on-surface dark:text-inverse-on-surface">
            Core Curriculum Modules
          </h3>
          <ul className="space-y-2">
            {course.modules.map((mod, idx) => (
              <li
                key={mod}
                className="flex items-start gap-2.5 text-body-sm text-on-surface-variant dark:text-inverse-on-surface/85"
              >
                <span className="text-primary dark:text-accent-gold font-semibold tabular-nums shrink-0">
                  0{idx + 1}.
                </span>
                <span>{mod}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="space-y-2.5">
          <h3 className="text-label-lg text-on-surface dark:text-inverse-on-surface">
            What You Will Achieve
          </h3>
          <ul className="space-y-1.5">
            {course.outcomes.map((outcome) => (
              <li
                key={outcome}
                className="flex items-center gap-2 text-body-sm text-on-surface-variant dark:text-inverse-on-surface/85"
              >
                <CheckCircle2
                  className="w-4 h-4 text-primary dark:text-accent-gold shrink-0"
                  aria-hidden="true"
                />
                <span>{outcome}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="pt-4 border-t border-outline-variant/25 dark:border-accent-gold/15 flex flex-wrap items-center justify-end gap-3">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2.5 rounded-lg border border-outline-variant/50 dark:border-accent-gold/25 text-label-lg text-on-surface dark:text-inverse-on-surface hover:bg-primary/10 transition-colors"
          >
            Close
          </button>
          <button
            type="button"
            onClick={() => {
              onClose();
              onBookDemo(course.title);
            }}
            className="px-6 py-2.5 rounded-lg bg-primary dark:bg-accent-gold text-on-primary dark:text-surface-obsidian text-label-lg hover:bg-primary-container dark:hover:bg-secondary-fixed-dim transition-colors"
          >
            Reserve Live Demo Seat
          </button>
        </div>
      </div>
    </div>
  );
}
