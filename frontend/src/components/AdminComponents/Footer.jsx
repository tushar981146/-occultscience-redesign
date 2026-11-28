export function Footer({ onOpenPolicyInfo }) {
  return (
    <footer className="w-full bg-surface-container-low shadow-[0_-1px_6px_rgba(20,15,31,0.03)] mt-10 border-t border-outline-variant">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-10 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex flex-col items-center md:items-start text-center md:text-left">
          <span className="font-display-serif text-base font-semibold text-on-surface">
            Occult Science Institutional Portal
          </span>
          <p className="text-xs text-on-surface-variant mt-1">
            All India Institute of Occult Science • ISO 9001:2015 Certified Institutional Portal for
            Vedic Astrology, Vastu, Numerology &amp; Tarot
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-center gap-4">
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => onOpenPolicyInfo('regulations')}
              className="text-xs font-semibold text-on-surface-variant hover:text-on-surface transition-colors cursor-pointer"
            >
              Academic Regulations
            </button>
            <button
              type="button"
              onClick={() => onOpenPolicyInfo('help')}
              className="text-xs font-semibold text-on-surface-variant hover:text-on-surface transition-colors cursor-pointer"
            >
              Help Desk
            </button>
            <button
              type="button"
              onClick={() => onOpenPolicyInfo('privacy')}
              className="text-xs font-semibold text-on-surface-variant hover:text-on-surface transition-colors cursor-pointer"
            >
              Privacy &amp; Ethics
            </button>
          </div>
          <p className="text-xs text-on-surface-variant">
            © 2024 All India Institute of Occult Science. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
