import { useMemo, useState } from 'react';
import { Compass, RefreshCw } from 'lucide-react';

const RASHIS = [
  { num: 1, sanskrit: 'Mesha', english: 'Aries' },
  { num: 2, sanskrit: 'Vrishabha', english: 'Taurus' },
  { num: 3, sanskrit: 'Mithuna', english: 'Gemini' },
  { num: 4, sanskrit: 'Karka', english: 'Cancer' },
  { num: 5, sanskrit: 'Simha', english: 'Leo' },
  { num: 6, sanskrit: 'Kanya', english: 'Virgo' },
  { num: 7, sanskrit: 'Tula', english: 'Libra' },
  { num: 8, sanskrit: 'Vrishchika', english: 'Scorpio' },
  { num: 9, sanskrit: 'Dhanu', english: 'Sagittarius' },
  { num: 10, sanskrit: 'Makara', english: 'Capricorn' },
  { num: 11, sanskrit: 'Kumbha', english: 'Aquarius' },
  { num: 12, sanskrit: 'Meena', english: 'Pisces' },
];

const NAKSHATRAS = [
  'Ashwini', 'Bharani', 'Krittika', 'Rohini', 'Mrigashira', 'Ardra',
  'Punarvasu', 'Pushya', 'Ashlesha', 'Magha', 'Purva Phalguni', 'Uttara Phalguni',
  'Hasta', 'Chitra', 'Swati', 'Vishakha', 'Anuradha', 'Jyeshtha',
  'Mula', 'Purva Ashadha', 'Uttara Ashadha', 'Shravana', 'Dhanishta', 'Shatabhisha',
  'Purva Bhadrapada', 'Uttara Bhadrapada', 'Revati',
];

const HOUSE_COORDS = {
  1: { rashiX: 150, rashiY: 118, planetsX: 150, planetsY: 72 },
  2: { rashiX: 78, rashiY: 54, planetsX: 75, planetsY: 28 },
  3: { rashiX: 52, rashiY: 82, planetsX: 28, planetsY: 76 },
  4: { rashiX: 116, rashiY: 154, planetsX: 72, planetsY: 154 },
  5: { rashiX: 52, rashiY: 224, planetsX: 28, planetsY: 228 },
  6: { rashiX: 78, rashiY: 256, planetsX: 75, planetsY: 280 },
  7: { rashiX: 150, rashiY: 192, planetsX: 150, planetsY: 236 },
  8: { rashiX: 222, rashiY: 256, planetsX: 225, planetsY: 280 },
  9: { rashiX: 248, rashiY: 224, planetsX: 272, planetsY: 228 },
  10: { rashiX: 184, rashiY: 154, planetsX: 228, planetsY: 154 },
  11: { rashiX: 248, rashiY: 82, planetsX: 272, planetsY: 76 },
  12: { rashiX: 222, rashiY: 54, planetsX: 225, planetsY: 28 },
};

export function KundaliCalculator() {
  const [birthDate, setBirthDate] = useState('1998-05-14');
  const [birthTime, setBirthTime] = useState('06:42');
  const [city, setCity] = useState('New Delhi');
  const [lagnaNum, setLagnaNum] = useState(2);
  const [showD9, setShowD9] = useState(false);

  const computed = useMemo(() => {
    const dateSeed = birthDate
      .split('-')
      .reduce((acc, part) => acc + parseInt(part || '0', 10), 0);
    const timeParts = birthTime.split(':').map((n) => parseInt(n || '0', 10));
    const timeSeed = (timeParts[0] || 0) * 7 + (timeParts[1] || 0);
    const cityShift = city.length * 3;
    const base = dateSeed + timeSeed + cityShift;

    const defs = [
      { code: 'Su', name: 'Surya (Sun)', offset: 1, dignity: 'Friendly' },
      { code: 'Mo', name: 'Chandra (Moon)', offset: 4, dignity: 'Exalted' },
      { code: 'Ma', name: 'Mangala (Mars)', offset: 10, dignity: 'Own Sign' },
      { code: 'Me', name: 'Budha (Mercury)', offset: 2, dignity: 'Vargottama' },
      { code: 'Ju', name: 'Guru (Jupiter)', offset: 1, dignity: 'Atichari' },
      { code: 'Ve', name: 'Shukra (Venus)', offset: 12, dignity: 'Exalted' },
      { code: 'Sa', name: 'Shani (Saturn)', offset: 9, dignity: 'Digbala' },
      { code: 'Ra', name: 'Rahu', offset: 5, dignity: 'Karmic Node' },
      { code: 'Ke', name: 'Ketu', offset: 11, dignity: 'Moksha Node' },
    ];

    return defs.map((d, idx) => {
      const rashiShift =
        d.code === 'Ke'
          ? ((base + defs[7].offset + 6) % 12) + 1
          : d.code === 'Ra'
          ? ((base + d.offset) % 12) + 1
          : ((base + d.offset + idx * 2) % 12) + 1;

      const house = ((rashiShift - lagnaNum + 12) % 12) + 1;
      const deg = (base * (idx + 3) + 7) % 29;
      const min = (timeSeed + idx * 17) % 59;
      const nakIdx = ((rashiShift - 1) * 2 + Math.floor(deg / 13) + idx) % NAKSHATRAS.length;
      const d9Num = ((rashiShift * 9 + Math.floor(deg / 3.33)) % 12) + 1;
      const d9Rashi = RASHIS[d9Num - 1].sanskrit;

      return {
        code: d.code,
        name: d.name,
        house,
        rashiNum: rashiShift,
        degree: `${String(deg).padStart(2, '0')}° ${String(min).padStart(2, '0')}'`,
        nakshatra: NAKSHATRAS[nakIdx],
        d9Rashi,
        dignity: d9Num === rashiShift ? 'Vargottama' : d.dignity,
      };
    });
  }, [birthDate, birthTime, city, lagnaNum]);

  const handleRecalculateFromTime = () => {
    const [hh = 6, mm = 30] = birthTime.split(':').map((n) => parseInt(n, 10));
    const derivedLagna = ((Math.floor((hh * 60 + mm) / 120) + city.length) % 12) + 1;
    setLagnaNum(derivedLagna);
  };

  const chartLagna = showD9 ? ((lagnaNum * 3) % 12) + 1 : lagnaNum;

  return (
    <div className="flex flex-col gap-5">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 p-4 rounded-xl bg-[#faf6ec] dark:bg-[#13110c] border border-[#9a7215]/20 dark:border-[#e5c158]/20">
        <div>
          <label htmlFor="kundali-date" className="text-[11px] font-bold uppercase tracking-wider text-[#665a43] dark:text-[#b9ae95] block mb-1">
            Birth Date
          </label>
          <input
            id="kundali-date"
            type="date"
            value={birthDate}
            onChange={(e) => setBirthDate(e.target.value)}
            className="w-full h-9 px-2.5 rounded-lg bg-white dark:bg-[#1b1811] border border-[#9a7215]/25 dark:border-[#e5c158]/20 text-xs text-[#1f1a12] dark:text-[#f5f0e3] tabular-nums"
          />
        </div>
        <div>
          <label htmlFor="kundali-time" className="text-[11px] font-bold uppercase tracking-wider text-[#665a43] dark:text-[#b9ae95] block mb-1">
            Birth Time (IST)
          </label>
          <input
            id="kundali-time"
            type="time"
            value={birthTime}
            onChange={(e) => setBirthTime(e.target.value)}
            className="w-full h-9 px-2.5 rounded-lg bg-white dark:bg-[#1b1811] border border-[#9a7215]/25 dark:border-[#e5c158]/20 text-xs text-[#1f1a12] dark:text-[#f5f0e3] tabular-nums"
          />
        </div>
        <div>
          <label htmlFor="kundali-city" className="text-[11px] font-bold uppercase tracking-wider text-[#665a43] dark:text-[#b9ae95] block mb-1">
            Birth City
          </label>
          <select
            id="kundali-city"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            className="w-full h-9 px-2.5 rounded-lg bg-white dark:bg-[#1b1811] border border-[#9a7215]/25 dark:border-[#e5c158]/20 text-xs text-[#1f1a12] dark:text-[#f5f0e3]"
          >
            <option>New Delhi</option>
            <option>Varanasi</option>
            <option>Mumbai</option>
            <option>Jaipur</option>
            <option>Bengaluru</option>
          </select>
        </div>
        <div>
          <label htmlFor="kundali-lagna" className="text-[11px] font-bold uppercase tracking-wider text-[#665a43] dark:text-[#b9ae95] block mb-1">
            Lagna (Ascendant)
          </label>
          <select
            id="kundali-lagna"
            value={lagnaNum}
            onChange={(e) => setLagnaNum(Number(e.target.value))}
            className="w-full h-9 px-2.5 rounded-lg bg-white dark:bg-[#1b1811] border border-[#9a7215]/25 dark:border-[#e5c158]/20 text-xs text-[#1f1a12] dark:text-[#f5f0e3]"
          >
            {RASHIS.map((r) => (
              <option key={r.num} value={r.num}>
                {r.num}. {r.sanskrit} ({r.english})
              </option>
            ))}
          </select>
        </div>
        <div className="flex items-end">
          <button
            type="button"
            onClick={handleRecalculateFromTime}
            className="w-full h-9 px-3 rounded-lg bg-[#9a7215] dark:bg-[#e5c158] text-white dark:text-[#17130a] text-xs font-bold inline-flex items-center justify-center gap-1.5 hover:bg-[#825e0f] dark:hover:bg-[#efd072] cursor-pointer"
          >
            <RefreshCw className="w-3.5 h-3.5" aria-hidden="true" />
            Sync Lagna
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        <div className="lg:col-span-5 flex flex-col items-center p-4 rounded-xl bg-[#faf6ec] dark:bg-[#13110c] border border-[#9a7215]/25 dark:border-[#e5c158]/25">
          <div className="w-full flex items-center justify-between mb-3">
            <span className="text-xs font-bold text-[#9a7215] dark:text-[#e5c158] flex items-center gap-1.5">
              <Compass className="w-4 h-4" aria-hidden="true" />
              {showD9 ? 'Navamsha (D-9) Chart' : 'Janma Lagna (D-1) Chart'}
            </span>
            <div className="flex items-center gap-1 bg-[#f4eee0] dark:bg-[#231f16] p-0.5 rounded-lg">
              <button
                type="button"
                onClick={() => setShowD9(false)}
                className={`px-2.5 py-1 rounded text-[11px] font-bold cursor-pointer ${
                  !showD9
                    ? 'bg-[#9a7215] dark:bg-[#e5c158] text-white dark:text-[#17130a]'
                    : 'text-[#665a43] dark:text-[#b9ae95]'
                }`}
              >
                D-1
              </button>
              <button
                type="button"
                onClick={() => setShowD9(true)}
                className={`px-2.5 py-1 rounded text-[11px] font-bold cursor-pointer ${
                  showD9
                    ? 'bg-[#9a7215] dark:bg-[#e5c158] text-white dark:text-[#17130a]'
                    : 'text-[#665a43] dark:text-[#b9ae95]'
                }`}
              >
                D-9
              </button>
            </div>
          </div>

          <svg
            viewBox="0 0 300 300"
            className="w-full max-w-[290px] aspect-square text-[#9a7215] dark:text-[#e5c158]"
            role="img"
            aria-label="North Indian Diamond Vedic Kundali Chart"
          >
            <rect x="4" y="4" width="292" height="292" rx="6" fill="none" stroke="currentColor" strokeWidth="2" />
            <line x1="4" y1="4" x2="296" y2="296" stroke="currentColor" strokeWidth="1.4" opacity="0.7" />
            <line x1="296" y1="4" x2="4" y2="296" stroke="currentColor" strokeWidth="1.4" opacity="0.7" />
            <polygon points="150,4 296,150 150,296 4,150" fill="none" stroke="currentColor" strokeWidth="1.6" />

            {Array.from({ length: 12 }, (_, i) => i + 1).map((houseNum) => {
              const rashiForHouse = ((chartLagna - 1 + (houseNum - 1)) % 12) + 1;
              const coord = HOUSE_COORDS[houseNum];
              const housePlanets = computed
                .filter((p) =>
                  showD9
                    ? ((RASHIS.findIndex((r) => r.sanskrit === p.d9Rashi) + 1 - chartLagna + 12) % 12) + 1 === houseNum
                    : p.house === houseNum
                )
                .map((p) => p.code);

              return (
                <g key={houseNum}>
                  <text
                    x={coord.rashiX}
                    y={coord.rashiY}
                    textAnchor="middle"
                    className="fill-[#665a43] dark:fill-[#b9ae95] text-[10px] font-mono font-bold"
                  >
                    {rashiForHouse}
                  </text>
                  {housePlanets.length > 0 && (
                    <text
                      x={coord.planetsX}
                      y={coord.planetsY}
                      textAnchor="middle"
                      className="fill-[#9a7215] dark:fill-[#e5c158] text-[11px] font-bold"
                    >
                      {housePlanets.join(' ')}
                    </text>
                  )}
                </g>
              );
            })}
          </svg>
          <p className="text-[11px] text-[#665a43] dark:text-[#b9ae95] mt-2 text-center">
            Lahiri Ayanamsa · North Indian Diamond Format · {city}
          </p>
        </div>

        <div className="lg:col-span-7 overflow-x-auto rounded-xl border border-[#9a7215]/20 dark:border-[#e5c158]/20">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-[#faf6ec] dark:bg-[#13110c] text-[11px] font-bold uppercase tracking-wider text-[#665a43] dark:text-[#b9ae95] border-b border-[#9a7215]/15 dark:border-[#e5c158]/15">
                <th className="py-2.5 px-3">Graha</th>
                <th className="py-2.5 px-3">Rashi (D-1)</th>
                <th className="py-2.5 px-3 text-right">Degree</th>
                <th className="py-2.5 px-3">Nakshatra</th>
                <th className="py-2.5 px-3">D-9 Sign</th>
                <th className="py-2.5 px-3 text-right">Dignity</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#9a7215]/10 dark:divide-[#e5c158]/10 bg-white dark:bg-[#1b1811]">
              {computed.map((p) => (
                <tr key={p.code} className="hover:bg-[#faf6ec]/70 dark:hover:bg-[#231f16]">
                  <td className="py-2.5 px-3 font-semibold text-[#1f1a12] dark:text-[#f5f0e3] whitespace-nowrap">
                    {p.name}
                  </td>
                  <td className="py-2.5 px-3 text-[#665a43] dark:text-[#d6ccb4] whitespace-nowrap">
                    {RASHIS[p.rashiNum - 1].sanskrit} (H{p.house})
                  </td>
                  <td className="py-2.5 px-3 font-mono text-right text-[#1f1a12] dark:text-[#f5f0e3] tabular-nums whitespace-nowrap">
                    {p.degree}
                  </td>
                  <td className="py-2.5 px-3 text-[#665a43] dark:text-[#d6ccb4] whitespace-nowrap">
                    {p.nakshatra}
                  </td>
                  <td className="py-2.5 px-3 font-semibold text-[#9a7215] dark:text-[#e5c158] whitespace-nowrap">
                    {p.d9Rashi}
                  </td>
                  <td className="py-2.5 px-3 text-right font-semibold text-[#9a7215] dark:text-[#e5c158] whitespace-nowrap">
                    {p.dignity}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
