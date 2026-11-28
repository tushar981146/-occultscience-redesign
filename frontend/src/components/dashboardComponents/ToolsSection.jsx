import { useMemo, useState } from 'react';
import { Calculator, Compass, SunMedium } from 'lucide-react';

const PLANETARY_RULERS = {
  1: { planet: 'Sun (Surya)', trait: 'Leadership, originality, and decisive clarity' },
  2: { planet: 'Moon (Chandra)', trait: 'Intuition, diplomacy, and emotional sensitivity' },
  3: { planet: 'Jupiter (Guru)', trait: 'Wisdom, teaching, and expansive vision' },
  4: { planet: 'Rahu', trait: 'Discipline, research depth, and unconventional insight' },
  5: { planet: 'Mercury (Budha)', trait: 'Communication, commerce, and adaptability' },
  6: { planet: 'Venus (Shukra)', trait: 'Harmony, aesthetics, and supportive counsel' },
  7: { planet: 'Ketu', trait: 'Spiritual inquiry, introspection, and analytical depth' },
  8: { planet: 'Saturn (Shani)', trait: 'Persistence, justice, and karmic mastery' },
  9: { planet: 'Mars (Mangal)', trait: 'Courage, vitality, and protective service' },
};

const LO_SHU_POSITIONS = [4, 9, 2, 3, 5, 7, 8, 1, 6];

const VASTU_ZONES = {
  'North-East (Ishanya)': {
    element: 'Water',
    deity: 'Lord Shiva / Soma',
    idealRooms: ['Meditation Room', 'Main Entrance', 'Study'],
    remedy: 'Keep clutter-free, well-lit, and use subtle pale-cream or sky tones.',
  },
  'South-East (Agneya)': {
    element: 'Fire',
    deity: 'Agni',
    idealRooms: ['Kitchen', 'Electrical Panel'],
    remedy: 'Balance excess water elements here with warm saffron or copper accents.',
  },
  'South-West (Nairutya)': {
    element: 'Earth',
    deity: 'Pitru / Nirriti',
    idealRooms: ['Master Bedroom', 'Heavy Storage'],
    remedy: 'Anchor with grounded earth tones and avoid open water tanks in this zone.',
  },
  'North-West (Vayavya)': {
    element: 'Air',
    deity: 'Vayu',
    idealRooms: ['Guest Room', 'Finished Goods'],
    remedy: 'Ensure clean cross-ventilation and subtle metallic whites or silver accents.',
  },
  'North (Kuber)': {
    element: 'Water',
    deity: 'Kuber',
    idealRooms: ['Treasury / Work Desk', 'Living Room'],
    remedy: 'Face North while working on financial planning and keep northern windows clear.',
  },
  'East (Indra)': {
    element: 'Air & Solar',
    deity: 'Surya / Indra',
    idealRooms: ['Main Entrance', 'Living Room', 'Study'],
    remedy: 'Allow unobstructed morning sunlight and natural indoor greenery.',
  },
};

function reduceToSingleDigit(num) {
  let n = num;
  while (n > 9) {
    n = String(n)
      .split('')
      .reduce((acc, d) => acc + Number(d), 0);
  }
  return n;
}

export function ToolsSection() {
  const [activeTool, setActiveTool] = useState('numerology');

  const [dob, setDob] = useState('1996-08-14');
  const [fullName, setFullName] = useState('Aarav Sharma');

  const [direction, setDirection] = useState('North-East (Ishanya)');
  const [roomType, setRoomType] = useState('Meditation Room');

  const [panchangDate, setPanchangDate] = useState('2026-11-28');
  const [city, setCity] = useState('New Delhi');

  const numerologyResult = useMemo(() => {
    const [, , dayStr] = dob.split('-');
    const day = Number(dayStr || 14);
    const digits = (dob.replace(/\D/g, '') || '19960814').split('').map(Number);
    const mulank = reduceToSingleDigit(day);
    const bhagyank = reduceToSingleDigit(digits.reduce((a, b) => a + b, 0));

    const freq = {};
    digits.forEach((d) => {
      if (d >= 1 && d <= 9) {
        freq[d] = (freq[d] || 0) + 1;
      }
    });

    const missingNumbers = [1, 2, 3, 4, 5, 6, 7, 8, 9].filter((n) => !freq[n]);

    return {
      mulank,
      bhagyank,
      freq,
      missingNumbers,
    };
  }, [dob]);

  const vastuInfo = VASTU_ZONES[direction];
  const isVastuAligned = vastuInfo.idealRooms.includes(roomType);

  const panchangData = useMemo(() => {
    const tithis = [
      'Shukla Paksha Panchami',
      'Shukla Paksha Shashthi',
      'Shukla Paksha Saptami',
      'Krishna Paksha Chaturthi',
      'Shukla Paksha Ekadashi',
    ];
    const nakshatras = ['Rohini', 'Pushya', 'Swati', 'Anuradha', 'Shravana'];
    const yogas = ['Siddha Yoga', 'Sarvartha Siddhi', 'Amrit Yoga', 'Shubha Yoga'];
    const seed = panchangDate
      .split('')
      .reduce((acc, ch) => acc + ch.charCodeAt(0), 0);
    return {
      tithi: tithis[seed % tithis.length],
      nakshatra: nakshatras[(seed + 2) % nakshatras.length],
      yoga: yogas[(seed + 1) % yogas.length],
      abhijitMuhurat: '11:48 AM – 12:31 PM IST',
      rahuKaal:
        city === 'Mumbai'
          ? '09:32 AM – 10:54 AM IST'
          : '09:14 AM – 10:33 AM IST',
    };
  }, [panchangDate, city]);

  return (
    <section className="w-full py-12 lg:py-20 px-4 sm:px-6 lg:px-12">
      <div className="max-w-7xl mx-auto space-y-8 sm:space-y-10">
        <div className="max-w-2xl space-y-3">
          <span className="text-label-sm uppercase tracking-widest text-primary dark:text-accent-gold block">
            Interactive Vedic Tools
          </span>
          <h1 className="text-headline-lg text-on-surface dark:text-inverse-on-surface">
            Practice with{' '}
            <span className="italic text-primary dark:text-accent-gold">
              Applied Calculators
            </span>
          </h1>
          <p className="text-body-lg text-on-surface-variant dark:text-inverse-on-surface/80">
            Explore foundational calculations taught inside our live Numerology,
            Vastu Shastra, and Vedic Astrology batches.
          </p>
        </div>

        <div className="flex flex-wrap gap-2 p-1.5 rounded-xl bg-surface-container-low dark:bg-inverse-surface border border-outline-variant/30 dark:border-accent-gold/15 w-full sm:w-fit">
          <button
            type="button"
            onClick={() => setActiveTool('numerology')}
            className={`inline-flex items-center gap-2 px-3.5 sm:px-4 py-2.5 rounded-lg text-label-sm sm:text-label-lg transition-colors whitespace-nowrap ${
              activeTool === 'numerology'
                ? 'bg-primary dark:bg-accent-gold text-on-primary dark:text-surface-obsidian'
                : 'text-on-surface-variant dark:text-inverse-on-surface/80 hover:text-on-surface'
            }`}
          >
            <Calculator className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Lo Shu Numerology</span>
          </button>
          <button
            type="button"
            onClick={() => setActiveTool('vastu')}
            className={`inline-flex items-center gap-2 px-3.5 sm:px-4 py-2.5 rounded-lg text-label-sm sm:text-label-lg transition-colors whitespace-nowrap ${
              activeTool === 'vastu'
                ? 'bg-primary dark:bg-accent-gold text-on-primary dark:text-surface-obsidian'
                : 'text-on-surface-variant dark:text-inverse-on-surface/80 hover:text-on-surface'
            }`}
          >
            <Compass className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Vastu Zone Analyzer</span>
          </button>
          <button
            type="button"
            onClick={() => setActiveTool('panchang')}
            className={`inline-flex items-center gap-2 px-3.5 sm:px-4 py-2.5 rounded-lg text-label-sm sm:text-label-lg transition-colors whitespace-nowrap ${
              activeTool === 'panchang'
                ? 'bg-primary dark:bg-accent-gold text-on-primary dark:text-surface-obsidian'
                : 'text-on-surface-variant dark:text-inverse-on-surface/80 hover:text-on-surface'
            }`}
          >
            <SunMedium className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Daily Panchang</span>
          </button>
        </div>

        {activeTool === 'numerology' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-start">
            <div className="lg:col-span-5 p-5 sm:p-8 rounded-2xl bg-surface-container-lowest dark:bg-inverse-surface border border-outline-variant/25 dark:border-accent-gold/15 space-y-5 shadow-md">
              <h2 className="text-headline-md text-on-surface dark:text-inverse-on-surface">
                Birth Chart Inputs
              </h2>
              <div>
                <label
                  htmlFor="num-name"
                  className="block text-label-sm text-on-surface-variant dark:text-inverse-on-surface/85 mb-1.5"
                >
                  Full Name
                </label>
                <input
                  id="num-name"
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="w-full h-12 px-4 rounded-lg bg-surface-cream dark:bg-surface-obsidian border border-outline-variant/35 dark:border-accent-gold/15 outline-none text-body-md"
                />
              </div>
              <div>
                <label
                  htmlFor="num-dob"
                  className="block text-label-sm text-on-surface-variant dark:text-inverse-on-surface/85 mb-1.5"
                >
                  Date of Birth
                </label>
                <input
                  id="num-dob"
                  type="date"
                  value={dob}
                  onChange={(e) => setDob(e.target.value)}
                  className="w-full h-12 px-4 rounded-lg bg-surface-cream dark:bg-surface-obsidian border border-outline-variant/35 dark:border-accent-gold/15 outline-none text-body-md tabular-nums"
                />
              </div>
              <p className="text-body-sm text-on-surface-variant dark:text-inverse-on-surface/75">
                Calculations update live as you change your birth date.
              </p>
            </div>

            <div className="lg:col-span-7 p-5 sm:p-8 rounded-2xl bg-surface-container-lowest dark:bg-inverse-surface border border-outline-variant/25 dark:border-accent-gold/15 space-y-6 shadow-md">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-4 rounded-xl bg-surface-cream dark:bg-surface-obsidian">
                  <span className="text-label-sm text-primary dark:text-accent-gold">
                    Mulank (Psychic Number)
                  </span>
                  <div className="text-headline-lg text-on-surface dark:text-inverse-on-surface mt-1 tabular-nums">
                    {numerologyResult.mulank} ·{' '}
                    <span className="text-headline-sm">
                      {PLANETARY_RULERS[numerologyResult.mulank].planet}
                    </span>
                  </div>
                  <p className="text-body-sm text-on-surface-variant dark:text-inverse-on-surface/75 mt-1">
                    {PLANETARY_RULERS[numerologyResult.mulank].trait}
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-surface-cream dark:bg-surface-obsidian">
                  <span className="text-label-sm text-primary dark:text-accent-gold">
                    Bhagyank (Destiny Number)
                  </span>
                  <div className="text-headline-lg text-on-surface dark:text-inverse-on-surface mt-1 tabular-nums">
                    {numerologyResult.bhagyank} ·{' '}
                    <span className="text-headline-sm">
                      {PLANETARY_RULERS[numerologyResult.bhagyank].planet}
                    </span>
                  </div>
                  <p className="text-body-sm text-on-surface-variant dark:text-inverse-on-surface/75 mt-1">
                    {PLANETARY_RULERS[numerologyResult.bhagyank].trait}
                  </p>
                </div>
              </div>

              <div className="space-y-3">
                <h3 className="text-label-lg text-on-surface dark:text-inverse-on-surface">
                  Lo Shu Grid for {fullName || 'Seeker'}
                </h3>
                <div className="grid grid-cols-3 gap-2.5 sm:gap-3 max-w-xs">
                  {LO_SHU_POSITIONS.map((digit) => {
                    const count = numerologyResult.freq[digit] || 0;
                    return (
                      <div
                        key={digit}
                        className={`h-18 sm:h-20 rounded-xl flex flex-col items-center justify-center border tabular-nums ${
                          count > 0
                            ? 'bg-primary/10 dark:bg-accent-gold/15 border-primary/40 dark:border-accent-gold/40 text-primary dark:text-accent-gold'
                            : 'bg-surface-cream dark:bg-surface-obsidian border-outline-variant/30 dark:border-accent-gold/10 text-on-surface-variant/40 dark:text-inverse-on-surface/35'
                        }`}
                      >
                        <span className="text-headline-sm font-semibold">
                          {count > 0
                            ? String(digit).repeat(Math.min(count, 4))
                            : '—'}
                        </span>
                        <span className="text-xs opacity-75">Slot {digit}</span>
                      </div>
                    );
                  })}
                </div>
                <p className="text-body-sm text-on-surface-variant dark:text-inverse-on-surface/75 tabular-nums">
                  Missing vibrational numbers:{' '}
                  {numerologyResult.missingNumbers.length > 0
                    ? numerologyResult.missingNumbers.join(', ')
                    : 'None (Complete Lo Shu Grid)'}
                </p>
              </div>
            </div>
          </div>
        )}

        {activeTool === 'vastu' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-start">
            <div className="lg:col-span-5 p-5 sm:p-8 rounded-2xl bg-surface-container-lowest dark:bg-inverse-surface border border-outline-variant/25 dark:border-accent-gold/15 space-y-5 shadow-md">
              <h2 className="text-headline-md text-on-surface dark:text-inverse-on-surface">
                Directional Mapping
              </h2>
              <div>
                <label
                  htmlFor="vastu-dir"
                  className="block text-label-sm text-on-surface-variant dark:text-inverse-on-surface/85 mb-1.5"
                >
                  Zone / Direction
                </label>
                <select
                  id="vastu-dir"
                  value={direction}
                  onChange={(e) => setDirection(e.target.value)}
                  className="w-full h-12 px-4 rounded-lg bg-surface-cream dark:bg-surface-obsidian border border-outline-variant/35 dark:border-accent-gold/15 outline-none text-body-md"
                >
                  {Object.keys(VASTU_ZONES).map((zone) => (
                    <option key={zone} value={zone}>
                      {zone}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="vastu-room"
                  className="block text-label-sm text-on-surface-variant dark:text-inverse-on-surface/85 mb-1.5"
                >
                  Room / Function Placed Here
                </label>
                <select
                  id="vastu-room"
                  value={roomType}
                  onChange={(e) => setRoomType(e.target.value)}
                  className="w-full h-12 px-4 rounded-lg bg-surface-cream dark:bg-surface-obsidian border border-outline-variant/35 dark:border-accent-gold/15 outline-none text-body-md"
                >
                  {[
                    'Meditation Room',
                    'Main Entrance',
                    'Study',
                    'Kitchen',
                    'Master Bedroom',
                    'Guest Room',
                    'Living Room',
                    'Treasury / Work Desk',
                  ].map((r) => (
                    <option key={r} value={r}>
                      {r}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="lg:col-span-7 p-5 sm:p-8 rounded-2xl bg-surface-container-lowest dark:bg-inverse-surface border border-outline-variant/25 dark:border-accent-gold/15 space-y-5 shadow-md">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <span className="text-label-sm text-primary dark:text-accent-gold">
                    {direction}
                  </span>
                  <h3 className="text-headline-md text-on-surface dark:text-inverse-on-surface mt-1">
                    Element: {vastuInfo.element} · Deity: {vastuInfo.deity}
                  </h3>
                </div>
                <span
                  className={`text-label-sm font-semibold ${
                    isVastuAligned
                      ? 'text-emerald-700 dark:text-emerald-400'
                      : 'text-amber-700 dark:text-accent-gold'
                  }`}
                >
                  {isVastuAligned
                    ? '✓ Naturally Aligned'
                    : '▲ Needs Elemental Balancing'}
                </span>
              </div>

              <div className="p-4 rounded-xl bg-surface-cream dark:bg-surface-obsidian space-y-2">
                <div className="text-label-sm text-primary dark:text-accent-gold">
                  Recommended Functions for this Zone
                </div>
                <p className="text-body-sm text-on-surface-variant dark:text-inverse-on-surface/85">
                  {vastuInfo.idealRooms.join(' · ')}
                </p>
              </div>

              <div className="space-y-1.5">
                <div className="text-label-lg text-on-surface dark:text-inverse-on-surface">
                  Non-Structural Remedy Guidance
                </div>
                <p className="text-body-sm text-on-surface-variant dark:text-inverse-on-surface/80 leading-relaxed">
                  {vastuInfo.remedy}
                </p>
              </div>
            </div>
          </div>
        )}

        {activeTool === 'panchang' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-start">
            <div className="lg:col-span-5 p-5 sm:p-8 rounded-2xl bg-surface-container-lowest dark:bg-inverse-surface border border-outline-variant/25 dark:border-accent-gold/15 space-y-5 shadow-md">
              <h2 className="text-headline-md text-on-surface dark:text-inverse-on-surface">
                Panchang Location &amp; Date
              </h2>
              <div>
                <label
                  htmlFor="panchang-date"
                  className="block text-label-sm text-on-surface-variant dark:text-inverse-on-surface/85 mb-1.5"
                >
                  Select Date
                </label>
                <input
                  id="panchang-date"
                  type="date"
                  value={panchangDate}
                  onChange={(e) => setPanchangDate(e.target.value)}
                  className="w-full h-12 px-4 rounded-lg bg-surface-cream dark:bg-surface-obsidian border border-outline-variant/35 dark:border-accent-gold/15 outline-none text-body-md tabular-nums"
                />
              </div>
              <div>
                <label
                  htmlFor="panchang-city"
                  className="block text-label-sm text-on-surface-variant dark:text-inverse-on-surface/85 mb-1.5"
                >
                  Reference City
                </label>
                <select
                  id="panchang-city"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className="w-full h-12 px-4 rounded-lg bg-surface-cream dark:bg-surface-obsidian border border-outline-variant/35 dark:border-accent-gold/15 outline-none text-body-md"
                >
                  <option value="New Delhi">New Delhi</option>
                  <option value="Mumbai">Mumbai</option>
                  <option value="Varanasi">Varanasi</option>
                  <option value="Bengaluru">Bengaluru</option>
                </select>
              </div>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-5 rounded-2xl bg-surface-container-lowest dark:bg-inverse-surface border border-outline-variant/25 dark:border-accent-gold/15">
                <span className="text-label-sm text-primary dark:text-accent-gold">
                  Tithi
                </span>
                <div className="text-headline-sm text-on-surface dark:text-inverse-on-surface mt-1">
                  {panchangData.tithi}
                </div>
              </div>
              <div className="p-5 rounded-2xl bg-surface-container-lowest dark:bg-inverse-surface border border-outline-variant/25 dark:border-accent-gold/15">
                <span className="text-label-sm text-primary dark:text-accent-gold">
                  Nakshatra
                </span>
                <div className="text-headline-sm text-on-surface dark:text-inverse-on-surface mt-1">
                  {panchangData.nakshatra}
                </div>
              </div>
              <div className="p-5 rounded-2xl bg-surface-container-lowest dark:bg-inverse-surface border border-outline-variant/25 dark:border-accent-gold/15">
                <span className="text-label-sm text-primary dark:text-accent-gold">
                  Shubh Abhijit Muhurat
                </span>
                <div className="text-headline-sm text-on-surface dark:text-inverse-on-surface mt-1 tabular-nums">
                  {panchangData.abhijitMuhurat}
                </div>
              </div>
              <div className="p-5 rounded-2xl bg-surface-container-lowest dark:bg-inverse-surface border border-outline-variant/25 dark:border-accent-gold/15">
                <span className="text-label-sm text-primary dark:text-accent-gold">
                  Rahu Kaal ({city})
                </span>
                <div className="text-headline-sm text-on-surface dark:text-inverse-on-surface mt-1 tabular-nums">
                  {panchangData.rahuKaal}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
