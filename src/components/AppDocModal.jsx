import React, { useEffect } from 'react';
import { X, ExternalLink, Cpu, Layers, ListChecks, Sparkles, CheckCircle2 } from 'lucide-react';
import AppPreview from './AppPreview.jsx';

const PLATFORM_DOT = {
  'Gemini Canvas': 'bg-sky-400',
  'Firebase Hosting': 'bg-amber-400',
  'Google AI Studio': 'bg-blue-400',
  'Cloud Run': 'bg-emerald-400',
  'Apps Script': 'bg-teal-400',
};

function getHostname(url) {
  try {
    return new URL(url).hostname;
  } catch {
    return 'share.gemini.google';
  }
}

export default function AppDocModal({ app, onClose }) {
  useEffect(() => {
    if (!app) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [app, onClose]);

  if (!app) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/80 p-0 backdrop-blur-md sm:items-center sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="doc-modal-title"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="flex max-h-[92dvh] w-full max-w-2xl animate-[modalReveal_0.28s_cubic-bezier(0.16,1,0.3,1)_both] flex-col overflow-hidden rounded-t-2xl border border-white/[0.12] bg-[#0B0B0D] shadow-2xl sm:max-h-[88dvh] sm:rounded-2xl"
      >
        {/* Modal Header */}
        <div className="flex items-start justify-between gap-3 border-b border-white/[0.08] px-5 py-4 sm:gap-4 sm:px-8 sm:py-6">
          <div className="min-w-0">
            <div className="mb-2.5 flex flex-wrap items-center gap-2 sm:mb-3">
              <span className="rounded-md border border-white/[0.12] bg-white/[0.05] px-2.5 py-1 text-[11px] font-medium text-white/85">
                {app.category}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-md border border-white/[0.1] bg-black/60 px-2.5 py-1 text-[11px] font-medium text-white/75">
                <span
                  className={`h-1.5 w-1.5 shrink-0 rounded-full ${PLATFORM_DOT[app.platform] || 'bg-white/70'}`}
                  aria-hidden="true"
                />
                <span>Powered by Google · {app.platform}</span>
              </span>
            </div>

            <h2
              id="doc-modal-title"
              className="text-xl font-medium tracking-tight text-white sm:text-2xl md:text-3xl"
            >
              {app.name}
            </h2>

            {app.tagline && (
              <p className="mt-1.5 text-xs font-medium text-white/75 sm:text-sm">{app.tagline}</p>
            )}
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close documentation modal"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] text-white/70 transition-colors hover:border-white/25 hover:bg-white/10 hover:text-white"
          >
            <X size={18} />
          </button>
        </div>

        {/* Scrollable Documentation & Preview Body */}
        <div className="flex-1 space-y-6 overflow-y-auto overscroll-contain px-5 py-5 sm:space-y-7 sm:px-8 sm:py-7">
          {/* Expanded Visual Preview */}
          {(app.previewImage || app.previewType) && (
            <AppPreview
              previewType={app.previewType}
              previewImage={app.previewImage}
              previewAlt={app.previewAlt}
              appName={app.name}
              expanded
            />
          )}

          {/* Full Overview & Use Case */}
          <section>
            <div className="mb-2.5 flex items-center gap-2 text-xs font-medium tracking-wider text-white/45 uppercase">
              <Sparkles size={13} />
              <span>Overview &amp; Use Case</span>
            </div>
            <p className="text-sm leading-relaxed text-white/80 sm:text-[15px]">{app.overview}</p>

            <div className="mt-4 rounded-xl border border-white/[0.07] bg-white/[0.025] p-4">
              <p className="text-[11px] font-medium tracking-wider text-white/40 uppercase">
                Primary Campus Use Case
              </p>
              <p className="mt-1.5 text-sm leading-relaxed text-white/70">{app.useCase}</p>
            </div>
          </section>

          {/* Key Features */}
          {app.keyFeatures && app.keyFeatures.length > 0 && (
            <section>
              <div className="mb-3 flex items-center gap-2 text-xs font-medium tracking-wider text-white/45 uppercase">
                <CheckCircle2 size={13} />
                <span>Key Features</span>
              </div>

              <ul className="space-y-2.5">
                {app.keyFeatures.map((feature, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-3 rounded-xl border border-white/[0.06] bg-white/[0.02] px-4 py-3 text-sm leading-relaxed text-white/80"
                  >
                    <span
                      className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-sky-400"
                      aria-hidden="true"
                    />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {/* Core Logic / Formula / Architecture Notes */}
          <section>
            <div className="mb-3 flex items-center gap-2 text-xs font-medium tracking-wider text-white/45 uppercase">
              <Cpu size={13} />
              <span>Core Logic, Formula &amp; Architecture</span>
            </div>

            {app.coreFormula && (
              <div className="mb-4 overflow-x-auto rounded-xl border border-white/[0.09] bg-black px-4 py-3 font-mono text-xs text-white/85">
                {app.coreFormula}
              </div>
            )}

            <ul className="space-y-2.5">
              {app.architectureNotes.map((note, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-3 text-sm leading-relaxed text-white/70"
                >
                  <span
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-white/45"
                    aria-hidden="true"
                  />
                  <span>{note}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* Step-by-Step Usage Guide */}
          <section>
            <div className="mb-3 flex items-center gap-2 text-xs font-medium tracking-wider text-white/45 uppercase">
              <ListChecks size={13} />
              <span>Step-by-Step Usage Guide</span>
            </div>

            <ol className="space-y-3">
              {app.usageGuide.map((step, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-3.5 rounded-xl border border-white/[0.06] bg-white/[0.02] p-3.5"
                >
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md border border-white/15 bg-black text-[11px] font-medium text-white/85 tabular-nums">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <p className="text-sm leading-relaxed text-white/75">{step}</p>
                </li>
              ))}
            </ol>
          </section>

          {/* Runtime Info Note */}
          <div className="flex items-center gap-2.5 rounded-xl border border-white/[0.07] bg-black/40 px-4 py-3 text-xs text-white/45">
            <Layers size={14} className="shrink-0 text-white/40" />
            <span>
              Anonymous curated tool · Hosted externally on{' '}
              <span className="font-mono text-white/70">{getHostname(app.launchUrl)}</span>
            </span>
          </div>
        </div>

        {/* Sticky Footer Action Bar */}
        <div className="flex flex-col-reverse items-stretch justify-between gap-2.5 border-t border-white/[0.08] bg-[#08080A] px-5 pt-3.5 pb-[max(1rem,env(safe-area-inset-bottom))] sm:flex-row sm:items-center sm:gap-3 sm:px-8 sm:py-4">
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg border border-white/12 px-4 py-2.5 text-sm font-medium text-white/75 transition-colors hover:border-white/25 hover:text-white"
          >
            Close Docs
          </button>

          <a
            href={app.launchUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-white px-6 py-2.5 text-sm font-medium text-black transition-transform hover:scale-[1.02]"
          >
            <span>Launch App</span>
            <ExternalLink size={15} />
          </a>
        </div>
      </div>
    </div>
  );
}
