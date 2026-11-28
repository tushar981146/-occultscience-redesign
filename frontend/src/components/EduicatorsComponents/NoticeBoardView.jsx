import { PORTAL_ASSETS } from '../../data/eduicator/portalData';
import { PortalImage } from './PortalImage';

export function NoticeBoardView({
  notices,
  onOpenConvocationForm,
  onOpenHonorariumSlip,
  onOpenInfoModal,
}) {
  const handleNoticeAction = (actionType) => {
    if (actionType === 'convocation-form') {
      onOpenConvocationForm();
    } else if (actionType === 'handbook') {
      onOpenInfoModal('handbook');
    } else {
      onOpenInfoModal('support');
    }
  };

  return (
    <div className="flex flex-col w-full">
      <section className="rounded-xl bg-gradient-to-br from-surface-cream via-surface-container to-surface-cream p-5 sm:p-6 lg:p-8 border border-outline-variant shadow-sm mb-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <p className="font-label-sm text-label-sm text-primary uppercase tracking-wider">
              Academic Council &amp; Central Administration
            </p>
            <h1 className="font-headline-lg text-headline-lg text-on-surface mt-1">
              Institutional <span className="italic text-primary">Notice Board</span>
            </h1>
            <p className="font-body-md text-body-md text-on-surface-variant mt-1">
              Official briefings, convocation nomination directives, and faculty honorarium statements.
            </p>
          </div>
          <button
            type="button"
            onClick={onOpenHonorariumSlip}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-primary hover:bg-primary-container text-on-primary font-label-sm text-[13px] font-semibold transition-colors whitespace-nowrap self-start md:self-auto cursor-pointer"
          >
            <span className="material-symbols-outlined text-[18px]">payments</span>
            <span>View Honorarium Statement</span>
          </button>
        </div>
      </section>

      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
        {notices.map((notice) => (
          <div
            key={notice.id}
            className="bg-surface-container-lowest p-5 rounded-xl border border-outline-variant flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between gap-2 mb-3">
                <span className="px-2.5 py-0.5 rounded-full bg-primary/12 border border-primary/30 text-primary font-label-sm text-[11px] font-semibold">
                  {notice.badge}
                </span>
                <span className="text-on-surface-variant font-label-sm text-[12px]">
                  {notice.dateLabel}
                </span>
              </div>

              {notice.hasConvocationPhoto && (
                <div className="rounded-lg overflow-hidden h-44 w-full relative mb-4 border border-outline-variant">
                  <PortalImage
                    src={PORTAL_ASSETS.convocationStage}
                    alt="22nd Convocation Day Ceremony at All India Institute of Occult Science"
                    className="w-full h-full object-cover"
                    fallbackIcon="workspace_premium"
                    fallbackTitle="22nd Convocation Felicitation"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-surface-obsidian/90 via-surface-obsidian/20 to-transparent flex items-end p-4">
                    <p className="text-white font-serif text-[16px] font-semibold leading-snug">
                      Academic Excellence Awards 2025 Felicitations
                    </p>
                  </div>
                </div>
              )}

              <h2 className="font-headline-sm text-headline-sm text-on-surface">
                {notice.title}
              </h2>
              <p className="font-body-sm text-body-sm text-on-surface-variant mt-2 leading-relaxed">
                {notice.summary}
              </p>
            </div>

            <div className="mt-5 pt-3 border-t border-outline-variant flex items-center justify-between gap-2">
              <button
                type="button"
                onClick={() => handleNoticeAction(notice.actionType)}
                className="font-label-sm text-label-sm text-primary font-bold hover:underline inline-flex items-center gap-1 cursor-pointer"
              >
                <span>{notice.actionLabel}</span>
                <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
              </button>
              <span className="font-label-sm text-label-sm text-on-surface-variant tabular-nums">
                {notice.dueLabel}
              </span>
            </div>
          </div>
        ))}
      </section>
    </div>
  );
}
