import React from 'react';
import { Search, X, BookOpen, ExternalLink, RotateCcw } from 'lucide-react';
import AppPreview from './AppPreview.jsx';

export const CATEGORIES = [
  'All',
  'Accounting / Business',
  'Personal Finance',
  'Tax',
];

export const PLATFORMS = [
  'All Platforms',
  'Gemini Canvas',
  'Firebase Hosting',
  'Google AI Studio',
  'Cloud Run',
  'Apps Script',
];

const PLATFORM_DOT = {
  'Gemini Canvas': 'bg-sky-400',
  'Firebase Hosting': 'bg-amber-400',
  'Google AI Studio': 'bg-blue-400',
  'Cloud Run': 'bg-emerald-400',
  'Apps Script': 'bg-teal-400',
};

export default function AppGallerySection({
  apps,
  allApps,
  totalCount,
  searchQuery,
  onSearchChange,
  selectedCategory,
  onCategoryChange,
  selectedPlatform,
  onPlatformChange,
  onSelectApp,
  onResetFilters,
}) {
  const hasActiveFilters =
    searchQuery.trim() !== '' ||
    selectedCategory !== 'All' ||
    selectedPlatform !== 'All Platforms';

  const getPlatformCount = (platform) => {
    if (platform === 'All Platforms') return totalCount;
    return allApps.filter((item) => item.platform === platform).length;
  };

  return (
    <section
      id="gallery"
      className="relative bg-[#050505] px-4 py-16 sm:px-8 sm:py-24 md:px-12 md:py-28 lg:px-16 lg:py-32"
    >
      <div className="mx-auto max-w-7xl">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-6 border-b border-white/[0.08] pb-10 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="mb-3 text-xs font-medium tracking-[0.18em] text-white/45 uppercase">
              Curated Index
            </p>
            <h2 className="text-3xl font-medium tracking-tight text-white sm:text-4xl md:text-5xl">
              App Gallery
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-white/55 sm:text-base">
              Browse verified campus mini-apps by domain or Google runtime. Inspect the interactive
              preview, read full documentation, and launch any tool immediately with no login required.
            </p>
          </div>

          <div className="flex items-center gap-4 text-xs text-white/45">
            <span className="tabular-nums">
              Showing <strong className="font-medium text-white/90">{apps.length}</strong> of{' '}
              {totalCount} curated apps
            </span>
            {hasActiveFilters && (
              <button
                type="button"
                onClick={onResetFilters}
                className="inline-flex items-center gap-1.5 rounded-md border border-white/12 px-2.5 py-1 text-xs text-white/75 transition-colors hover:border-white/25 hover:text-white"
              >
                <RotateCcw size={12} />
                <span>Reset</span>
              </button>
            )}
          </div>
        </div>

        {/* Search & Filter Controls */}
        <div className="mt-8 space-y-5">
          {/* Search Input */}
          <div className="relative max-w-xl">
            <Search
              size={17}
              className="pointer-events-none absolute top-1/2 left-4 -translate-y-1/2 text-white/40"
              aria-hidden="true"
            />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Cari berdasarkan judul, fitur, kategori, atau kata kunci..."
              aria-label="Search curated mini-apps"
              className="w-full rounded-xl border border-white/[0.1] bg-[#0B0B0D] py-3 pr-10 pl-11 text-sm text-white placeholder-white/35 transition-colors focus:border-white/30 focus:bg-[#0F0F12] focus:outline-none"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => onSearchChange('')}
                aria-label="Clear search query"
                className="absolute top-1/2 right-3 -translate-y-1/2 rounded-md p-1 text-white/45 transition-colors hover:text-white"
              >
                <X size={15} />
              </button>
            )}
          </div>

          {/* Filter Rows */}
          <div className="flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
            {/* Domain Categories */}
            <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filter by category">
              <span className="mr-1 text-[11px] font-medium tracking-wider text-white/35 uppercase">
                Category
              </span>
              {CATEGORIES.map((category) => {
                const isActive = selectedCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => onCategoryChange(category)}
                    aria-pressed={isActive}
                    className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition-all ${
                      isActive
                        ? 'bg-white text-black'
                        : 'border border-white/[0.1] bg-transparent text-white/65 hover:border-white/25 hover:text-white'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>

            {/* Google Platforms */}
            <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filter by Google platform">
              <span className="mr-1 text-[11px] font-medium tracking-wider text-white/35 uppercase">
                Platform
              </span>
              {PLATFORMS.map((platform) => {
                const isActive = selectedPlatform === platform;
                const count = getPlatformCount(platform);
                return (
                  <button
                    key={platform}
                    type="button"
                    onClick={() => onPlatformChange(platform)}
                    aria-pressed={isActive}
                    className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium transition-all ${
                      isActive
                        ? 'border border-white/30 bg-white/[0.14] text-white'
                        : 'border border-white/[0.08] bg-[#0A0A0C] text-white/55 hover:border-white/20 hover:text-white/90'
                    }`}
                  >
                    {platform !== 'All Platforms' && (
                      <span
                        className={`h-1.5 w-1.5 rounded-full ${PLATFORM_DOT[platform] || 'bg-white/60'}`}
                        aria-hidden="true"
                      />
                    )}
                    <span>{platform}</span>
                    {count > 0 && platform !== 'All Platforms' && (
                      <span className="ml-0.5 text-[10px] text-white/45 tabular-nums">{count}</span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* App Gallery Grid */}
        {apps.length > 0 ? (
          <div className="mt-8 grid grid-cols-1 gap-5 sm:mt-10 sm:gap-6 md:grid-cols-2 lg:grid-cols-3">
            {apps.map((app) => (
              <article
                key={app.id}
                onClick={() => onSelectApp(app)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onSelectApp(app);
                  }
                }}
                tabIndex={0}
                role="button"
                aria-label={`Read documentation and preview for ${app.name}`}
                className="group flex cursor-pointer flex-col justify-between rounded-2xl border border-white/[0.09] bg-[#0B0B0D] p-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-white/25 hover:bg-[#101013] focus:border-white/35 focus:outline-none sm:p-6"
              >
                <div>
                  {/* Framed App Screenshot Preview */}
                  <div className="mb-5">
                    <AppPreview
                      previewType={app.previewType}
                      previewImage={app.previewImage}
                      previewAlt={app.previewAlt}
                      appName={app.name}
                    />
                  </div>

                  {/* Category Tag & Google Platform Badge */}
                  <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                    <span className="rounded-md border border-white/[0.1] bg-white/[0.04] px-2.5 py-1 text-[11px] font-medium tracking-wide text-white/80">
                      {app.category}
                    </span>

                    <span className="inline-flex items-center gap-1.5 rounded-md border border-white/[0.08] bg-black/50 px-2.5 py-1 text-[11px] font-medium text-white/70">
                      <span
                        className={`h-1.5 w-1.5 rounded-full ${PLATFORM_DOT[app.platform] || 'bg-white/60'}`}
                        aria-hidden="true"
                      />
                      <span>{app.platform}</span>
                    </span>
                  </div>

                  {/* App Name */}
                  <h3 className="text-xl font-medium tracking-tight text-white">
                    {app.name}
                  </h3>

                  {/* Tagline */}
                  {app.tagline && (
                    <p className="mt-1.5 text-xs font-medium leading-snug text-white/80 sm:text-[13px]">
                      {app.tagline}
                    </p>
                  )}

                  {/* Concise Functional Description */}
                  <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-white/55">
                    {app.shortDescription}
                  </p>
                </div>

                {/* Card Actions: Read Docs & Launch App */}
                <div className="mt-6 flex items-center gap-2 border-t border-white/[0.07] pt-4 sm:mt-7 sm:gap-2.5 sm:pt-5">
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onSelectApp(app);
                    }}
                    className="inline-flex flex-1 items-center justify-center gap-1.5 whitespace-nowrap rounded-lg border border-white/15 bg-white/[0.04] px-3 py-2.5 text-xs font-medium text-white transition-colors hover:border-white/30 hover:bg-white/[0.1] sm:gap-2 sm:px-3.5"
                  >
                    <BookOpen size={14} className="shrink-0" />
                    <span>Read Docs</span>
                  </button>

                  <a
                    href={app.launchUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="inline-flex flex-1 items-center justify-center gap-1.5 whitespace-nowrap rounded-lg bg-white px-3 py-2.5 text-xs font-medium text-black transition-transform hover:scale-[1.02] sm:gap-2 sm:px-3.5"
                  >
                    <span>Launch App</span>
                    <ExternalLink size={13} className="shrink-0" />
                  </a>
                </div>
              </article>
            ))}
          </div>
        ) : (
          /* Empty State */
          <div className="mt-12 flex flex-col items-center justify-center rounded-2xl border border-dashed border-white/[0.12] bg-[#09090B] px-6 py-16 text-center">
            <p className="text-base font-medium text-white">No matching mini-apps found</p>
            <p className="mt-2 max-w-md text-sm text-white/50">
              Try clearing your search term or switching to another category or Google platform.
            </p>
            <button
              type="button"
              onClick={onResetFilters}
              className="mt-6 inline-flex items-center gap-2 rounded-lg bg-white px-5 py-2.5 text-xs font-medium text-black transition-transform hover:scale-105"
            >
              <RotateCcw size={14} />
              <span>Reset all filters</span>
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
