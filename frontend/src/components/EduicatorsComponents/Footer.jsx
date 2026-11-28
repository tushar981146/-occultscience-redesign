export function Footer({ onOpenInfoModal }) {
  return (
    <footer className="w-full bg-surface-container-low border-t border-outline-variant mt-space-xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex flex-col items-center md:items-start text-center md:text-left">
          <div className="flex flex-wrap items-center justify-center md:justify-start gap-2">
            <span className="font-serif text-[18px] font-semibold text-primary">
              All India Institute of Occult Science
            </span>
            <span className="font-label-sm text-[11px] border border-primary/35 bg-primary/10 text-primary px-2.5 py-0.5 rounded-full whitespace-nowrap">
              ISO 9001:2015 Certified
            </span>
          </div>
          <p className="font-body-sm text-body-sm text-on-surface-variant mt-1.5">
            Preserving Vedic wisdom through modern pedagogical excellence • Astrology, Vastu, Numerology &amp; Tarot
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-center gap-4 text-center sm:text-left">
          <div className="flex flex-wrap items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => onOpenInfoModal('regulations')}
              className="font-label-sm text-label-sm text-on-surface-variant hover:text-primary transition-colors whitespace-nowrap cursor-pointer"
            >
              Academic Regulations
            </button>
            <button
              type="button"
              onClick={() => onOpenInfoModal('support')}
              className="font-label-sm text-label-sm text-on-surface-variant hover:text-primary transition-colors whitespace-nowrap cursor-pointer"
            >
              Help Desk
            </button>
            <button
              type="button"
              onClick={() => onOpenInfoModal('privacy')}
              className="font-label-sm text-label-sm text-on-surface-variant hover:text-primary transition-colors whitespace-nowrap cursor-pointer"
            >
              Privacy &amp; Ethics
            </button>
          </div>
          <p className="font-label-sm text-label-sm text-on-surface-variant whitespace-nowrap">
            © 2026 All India Institute of Occult Science.
          </p>
        </div>
      </div>
    </footer>
  );
}
