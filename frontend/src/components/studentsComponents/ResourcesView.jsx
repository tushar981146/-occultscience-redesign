import { useState } from 'react';
import { Compass, Database, Download, Eye, FileText, Search, Video } from 'lucide-react';
import { STUDY_MATERIALS } from '../../data/student/portalData';
import { downloadStudyMaterialFile } from '../../utils/downloads';

export function ResourcesView({ onOpenModal, onNotify }) {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');

  const filtered = STUDY_MATERIALS.filter((item) => {
    const matchesCat = category === 'All' || item.category === category;
    const q = search.trim().toLowerCase();
    const matchesSearch =
      !q ||
      item.title.toLowerCase().includes(q) ||
      item.description.toLowerCase().includes(q) ||
      item.author.toLowerCase().includes(q);
    return matchesCat && matchesSearch;
  });

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[#9a7215]/20 dark:border-[#e5c158]/15 pb-5">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-[#9a7215] dark:text-[#e5c158]">
            Verified Institute Publications &amp; Archives
          </span>
          <h1 className="font-serif text-3xl sm:text-4xl font-semibold text-[#1f1a12] dark:text-[#f5f0e3] mt-1">
            Resources &amp; <em className="italic text-[#9a7215] dark:text-[#e5c158]">Digital Library</em>
          </h1>
          <p className="text-sm text-[#665a43] dark:text-[#d6ccb4] mt-1">
            Search Panchang ephemeris compendiums, anonymized Kundali case audits, Vastu grids, and class recordings.
          </p>
        </div>

        <div className="relative w-full sm:w-72">
          <Search
            className="w-4 h-4 text-[#665a43] dark:text-[#b9ae95] absolute left-3 top-1/2 -translate-y-1/2"
            aria-hidden="true"
          />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search library materials..."
            aria-label="Search library materials"
            className="w-full h-10 pl-9 pr-3 rounded-lg bg-white dark:bg-[#1b1811] border border-[#9a7215]/25 dark:border-[#e5c158]/20 text-sm text-[#1f1a12] dark:text-[#f5f0e3] placeholder:text-[#665a43]/60 dark:placeholder:text-[#b9ae95]/40 outline-none focus:ring-2 focus:ring-[#9a7215] dark:focus:ring-[#e5c158]"
          />
        </div>
      </div>

      {/* Category Filter Tabs */}
      <div className="flex flex-wrap items-center gap-2">
        {['All', 'Panchang', 'Astrology', 'Vastu', 'Recordings'].map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setCategory(cat)}
            className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
              category === cat
                ? 'bg-[#e5c158] text-[#17130a] shadow-sm'
                : 'bg-white dark:bg-[#1b1811] text-[#665a43] dark:text-[#d6ccb4] border border-[#9a7215]/20 dark:border-[#e5c158]/20 hover:bg-[#f4eee0] dark:hover:bg-[#231f16]'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <div className="p-10 rounded-xl bg-white dark:bg-[#1b1811] border border-[#9a7215]/20 dark:border-[#e5c158]/20 text-center">
          <p className="font-serif text-lg text-[#1f1a12] dark:text-[#f5f0e3]">
            No matching publications found
          </p>
          <p className="text-sm text-[#665a43] dark:text-[#b9ae95] mt-1">
            Clear your search query or select All categories to browse the complete digital library.
          </p>
          <button
            type="button"
            onClick={() => {
              setSearch('');
              setCategory('All');
            }}
            className="mt-4 px-4 py-2 rounded-lg bg-[#9a7215] dark:bg-[#e5c158] text-white dark:text-[#17130a] text-xs font-bold cursor-pointer"
          >
            Reset Library Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((item) => (
            <article
              key={item.id}
              className="p-5 rounded-xl bg-white dark:bg-[#1b1811] border border-[#9a7215]/20 dark:border-[#e5c158]/20 shadow-sm flex flex-col justify-between gap-4"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <div className="w-10 h-10 rounded-lg bg-[#f4eee0] dark:bg-[#231f16] text-[#9a7215] dark:text-[#e5c158] border border-[#9a7215]/15 dark:border-[#e5c158]/20 flex items-center justify-center">
                    {item.format === 'VIDEO' ? (
                      <Video className="w-5 h-5" aria-hidden="true" />
                    ) : item.category === 'Vastu' ? (
                      <Compass className="w-5 h-5" aria-hidden="true" />
                    ) : item.category === 'Panchang' ? (
                      <FileText className="w-5 h-5" aria-hidden="true" />
                    ) : (
                      <Database className="w-5 h-5" aria-hidden="true" />
                    )}
                  </div>
                  <span className="text-xs font-semibold text-[#665a43] dark:text-[#b9ae95]">
                    {item.category} · <span className="tabular-nums">{item.sizeLabel}</span>
                  </span>
                </div>
                <h2 className="font-serif text-lg font-semibold text-[#1f1a12] dark:text-[#f5f0e3]">
                  {item.title}
                </h2>
                <p className="text-xs text-[#9a7215] dark:text-[#e5c158] font-medium mt-0.5">
                  {item.author}
                </p>
                <p className="text-sm text-[#665a43] dark:text-[#d6ccb4] mt-2 leading-relaxed">
                  {item.description}
                </p>
              </div>

              <div className="pt-3 border-t border-[#9a7215]/15 dark:border-[#e5c158]/15 flex items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={() => onOpenModal('resource-preview', { material: item })}
                  className="px-3 py-1.5 rounded-lg bg-[#f4eee0] dark:bg-[#231f16] text-[#1f1a12] dark:text-[#f5f0e3] text-xs font-semibold hover:bg-[#ebe1cb] dark:hover:bg-[#2d271c] inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <Eye className="w-3.5 h-3.5" aria-hidden="true" />
                  Preview Abstract
                </button>
                <button
                  type="button"
                  onClick={() => {
                    downloadStudyMaterialFile(item);
                    onNotify(`Downloaded ${item.title}.`);
                  }}
                  className="px-3 py-1.5 rounded-lg bg-[#9a7215] dark:bg-[#e5c158] text-white dark:text-[#17130a] text-xs font-bold hover:bg-[#825e0f] dark:hover:bg-[#efd072] inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5" aria-hidden="true" />
                  Download
                </button>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
