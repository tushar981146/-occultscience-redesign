export function Footer({ onOpenModal }) {
  return (
    <footer className="w-full bg-[#f4eee0] dark:bg-[#0e0c08] border-t border-[#9a7215]/20 dark:border-[#e5c158]/15 mt-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 flex flex-col md:flex-row items-center justify-between gap-5">
        <div className="flex flex-col items-center md:items-start text-center md:text-left">
          <div className="flex flex-wrap items-center justify-center md:justify-start gap-2.5">
            <span className="font-serif text-lg font-semibold text-[#9a7215] dark:text-[#e5c158]">
              All India Institute of Occult Science
            </span>
            <span className="text-xs font-semibold text-[#665a43] dark:text-[#b9ae95]">
              · ISO 9001:2015 Certified
            </span>
          </div>
          <p className="text-sm text-[#665a43] dark:text-[#b9ae95] mt-1">
            Preserving Vedic wisdom through modern pedagogical excellence • Astrology, Vastu, Numerology &amp; Tarot
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-center gap-4 sm:gap-6">
          <div className="flex items-center gap-5">
            <button
              type="button"
              onClick={() => onOpenModal('academic-regulations')}
              className="text-xs font-semibold text-[#665a43] dark:text-[#b9ae95] hover:text-[#1f1a12] dark:hover:text-[#e5c158] hover:underline cursor-pointer whitespace-nowrap"
            >
              Academic Regulations
            </button>
            <button
              type="button"
              onClick={() => onOpenModal('help-desk')}
              className="text-xs font-semibold text-[#665a43] dark:text-[#b9ae95] hover:text-[#1f1a12] dark:hover:text-[#e5c158] hover:underline cursor-pointer whitespace-nowrap"
            >
              Help Desk
            </button>
            <button
              type="button"
              onClick={() => onOpenModal('ethics-charter')}
              className="text-xs font-semibold text-[#665a43] dark:text-[#b9ae95] hover:text-[#1f1a12] dark:hover:text-[#e5c158] hover:underline cursor-pointer whitespace-nowrap"
            >
              Privacy &amp; Ethics
            </button>
          </div>
          <p className="text-xs text-[#665a43] dark:text-[#9c9178] whitespace-nowrap">
            © 2024–2026 All India Institute of Occult Science.
          </p>
        </div>
      </div>
    </footer>
  );
}
