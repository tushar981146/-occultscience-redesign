import { useState } from 'react';

export function ResourcesLibraryView({
  resources,
  onOpenUploadNotes,
  onDownloadResource,
  onOpenHandbook,
}) {
  const [category, setCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [previewResource, setPreviewResource] = useState(null);

  const categories = ['All', 'Lecture Notes', 'Lo Shu Charts', 'Palmistry Plates', 'Reference Texts'];

  const filtered = resources.filter((res) => {
    const matchesCat = category === 'All' || res.category === category;
    const matchesSearch =
      res.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      res.batchCode.toLowerCase().includes(searchQuery.toLowerCase()) ||
      res.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCat && matchesSearch;
  });

  return (
    <div className="flex flex-col w-full">
      <section className="rounded-xl bg-gradient-to-br from-surface-cream via-surface-container to-surface-cream p-5 sm:p-6 lg:p-8 border border-outline-variant shadow-sm mb-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <p className="font-label-sm text-label-sm text-primary uppercase tracking-wider">
              AIIOOS Institutional Digital Archive
            </p>
            <h1 className="font-headline-lg text-headline-lg text-on-surface mt-1">
              Resources &amp; <span className="italic text-primary">Reference Library</span>
            </h1>
            <p className="font-body-md text-body-md text-on-surface-variant mt-1">
              Publish lecture PDFs, Lo Shu Grid workbooks, and high-resolution Hastrekha reference plates for your cohorts.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={onOpenHandbook}
              className="px-4 py-2 rounded-lg border border-primary/40 bg-surface-container text-primary font-label-sm text-[13px] hover:bg-surface-container-high transition-colors whitespace-nowrap cursor-pointer"
            >
              Faculty Handbook
            </button>
            <button
              type="button"
              onClick={onOpenUploadNotes}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-primary hover:bg-primary-container text-on-primary font-label-sm text-[13px] font-semibold transition-colors whitespace-nowrap cursor-pointer"
            >
              <span className="material-symbols-outlined text-[18px]">upload_file</span>
              <span>Upload Lecture Notes</span>
            </button>
          </div>
        </div>
      </section>

      <section className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
        <div className="flex flex-wrap items-center gap-1 bg-surface-container-low p-1 rounded-lg border border-outline-variant">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`px-3 py-1.5 rounded-md font-label-sm text-[12px] transition-colors whitespace-nowrap cursor-pointer ${
                category === cat
                  ? 'bg-primary text-on-primary font-semibold'
                  : 'text-on-surface-variant hover:text-on-surface'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="relative w-full md:w-64">
          <span className="material-symbols-outlined text-[18px] text-on-surface-variant absolute left-3 top-1/2 -translate-y-1/2">
            search
          </span>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Filter notes, batch codes..."
            className="w-full pl-9 pr-3 py-2 rounded-lg border border-outline-variant bg-surface-container-lowest text-body-sm text-on-surface focus:outline-none focus:border-primary"
          />
        </div>
      </section>

      <section className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
        {filtered.length === 0 ? (
          <div className="col-span-full rounded-xl bg-surface-container-lowest p-8 text-center border border-outline-variant">
            <p className="font-headline-sm text-on-surface">No study materials found</p>
            <p className="font-body-sm text-on-surface-variant mt-1">
              Clear your search filter or upload new lecture notes for your cohort.
            </p>
          </div>
        ) : (
          filtered.map((res) => (
            <div
              key={res.id}
              className="bg-surface-container-lowest p-5 rounded-xl border border-outline-variant flex flex-col justify-between hover:border-primary/45 transition-all"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 text-[12px] text-on-surface-variant">
                  <span className="text-primary font-bold">{res.batchCode}</span>
                  <span>
                    {res.category} · {res.format} · {res.sizeLabel}
                  </span>
                </div>
                <h2 className="font-headline-sm text-headline-sm text-on-surface mt-2">
                  {res.title}
                </h2>
                <p className="font-body-sm text-body-sm text-on-surface-variant mt-1.5">
                  {res.description}
                </p>
              </div>

              <div className="mt-5 pt-3 border-t border-outline-variant flex flex-wrap items-center justify-between gap-2">
                <span className="font-label-sm text-[12px] text-on-surface-variant tabular-nums">
                  {res.updatedAt} · {res.downloads} Downloads
                </span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setPreviewResource(res)}
                    className="px-3 py-1.5 rounded-lg border border-outline-variant bg-surface-container-high hover:border-primary/40 text-on-surface font-label-sm text-[12px] transition-colors whitespace-nowrap cursor-pointer"
                  >
                    Preview
                  </button>
                  <button
                    type="button"
                    onClick={() => onDownloadResource(res.id)}
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-primary hover:bg-primary-container text-on-primary font-label-sm text-[12px] font-semibold transition-colors whitespace-nowrap cursor-pointer"
                  >
                    <span className="material-symbols-outlined text-[16px]">download</span>
                    <span>Download</span>
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </section>

      {previewResource && (
        <div
          className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setPreviewResource(null)}
        >
          <div
            className="bg-surface-container-lowest border border-primary/35 rounded-xl max-w-lg w-full p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-3">
              <span className="font-label-sm text-primary font-bold">
                {previewResource.batchCode} · {previewResource.format}
              </span>
              <button
                type="button"
                onClick={() => setPreviewResource(null)}
                className="text-on-surface-variant hover:text-on-surface cursor-pointer"
              >
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>
            <h3 className="font-headline-sm text-headline-sm text-on-surface">
              {previewResource.title}
            </h3>
            <p className="font-body-sm text-on-surface-variant mt-2">
              {previewResource.description}
            </p>
            <div className="mt-4 p-4 rounded-lg bg-surface-cream border border-outline-variant text-body-sm text-on-surface">
              Institutional Repository Copy verified by Department of Numerology &amp; Palmistry.
              Available to all enrolled scholars in {previewResource.batchCode}.
            </div>
            <div className="mt-4 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => {
                  onDownloadResource(previewResource.id);
                  setPreviewResource(null);
                }}
                className="px-4 py-2 rounded-lg bg-primary text-on-primary font-label-sm font-semibold cursor-pointer"
              >
                Download Copy
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
