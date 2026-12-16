import React, { useState } from 'react';
import { ArrowUpRight, ShieldCheck, EyeOff, Zap } from 'lucide-react';
import GoogleRuntimeLogo from './GoogleRuntimeLogo.jsx';

const ECOSYSTEM_PLATFORMS = [
  {
    name: 'Gemini Canvas',
    domain: 'share.gemini.google',
    role: 'Interactive live-artifact mini-apps for instant classroom simulations and document builders.',
  },
  {
    name: 'Firebase Hosting',
    domain: '*.web.app',
    role: 'Global CDN delivery for fast, deterministic web calculators with automatic SSL and zero login walls.',
  },
  {
    name: 'Google AI Studio',
    domain: 'aistudio.google.com',
    role: 'Gemini-augmented analytical workspaces pairing structured financial models with contextual reasoning.',
  },
  {
    name: 'Cloud Run',
    domain: '*.run.app',
    role: 'Stateless serverless containers supporting structured rubrics, disclosure screeners, and data exports.',
  },
  {
    name: 'Apps Script',
    domain: 'script.google.com',
    role: 'Spreadsheet-backed operational tools bridging academic models with live financial workflows.',
  },
];

const CURATION_PRINCIPLES = [
  {
    icon: ShieldCheck,
    title: 'Strictly Curated',
    description:
      'No open submission forms or unverified links. Every mini-app in NUMERA is manually reviewed for functional accuracy, clarity, and public accessibility.',
  },
  {
    icon: EyeOff,
    title: 'Anonymous by Design',
    description:
      'Individual creator identities are intentionally omitted across cards and documentation so the spotlight stays strictly on utility, logic, and campus impact.',
  },
  {
    icon: Zap,
    title: 'Zero-Friction Access',
    description:
      'No visitor registration or sign-in required. Read the underlying formula and usage guide, then launch the live Google-hosted application in a single click.',
  },
];

export default function DocumentationAboutSections({ onSelectPlatform }) {
  const [curatorPhotoMissing, setCuratorPhotoMissing] = useState(false);

  return (
    <>
      {/* Documentation & Google Ecosystem Section */}
      <section
        id="documentation"
        className="border-t border-white/[0.08] bg-[#070709] px-4 py-16 sm:px-8 sm:py-24 md:px-12 md:py-28 lg:px-16"
      >
        <div className="mx-auto max-w-7xl">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="mb-3 text-xs font-medium tracking-[0.18em] text-white/45 uppercase">
                Documentation Standard
              </p>
              <h2 className="text-3xl font-medium tracking-tight text-white sm:text-4xl">
                Transparent logic behind every tool.
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-white/55 sm:text-base">
                Every entry in NUMERA App Gallery ships with a standardized technical brief covering
                its primary campus use case, core formulas or architecture notes, and a concise
                step-by-step guide before you launch.
              </p>

              <div className="mt-8 space-y-3 border-t border-white/[0.08] pt-6 text-sm text-white/70">
                <div className="flex items-baseline gap-4">
                  <span className="font-mono text-xs text-white/35">01</span>
                  <span>Overview &amp; academic or practical use case</span>
                </div>
                <div className="flex items-baseline gap-4">
                  <span className="font-mono text-xs text-white/35">02</span>
                  <span>Explicit calculation formulas &amp; runtime architecture</span>
                </div>
                <div className="flex items-baseline gap-4">
                  <span className="font-mono text-xs text-white/35">03</span>
                  <span>Guided usage workflow &amp; verified direct launch link</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <p className="mb-4 text-xs font-medium tracking-[0.18em] text-white/45 uppercase">
                Supported Google Ecosystem Runtimes
              </p>

              <div className="divide-y divide-white/[0.08] rounded-2xl border border-white/[0.09] bg-[#0B0B0D]">
                {ECOSYSTEM_PLATFORMS.map((item) => (
                  <button
                    key={item.name}
                    type="button"
                    onClick={() => onSelectPlatform(item.name)}
                    className="group flex w-full items-start justify-between gap-3 px-4 py-4 text-left transition-colors hover:bg-white/[0.03] sm:gap-4 sm:px-6 sm:py-5"
                  >
                    <div className="flex min-w-0 items-start gap-3 sm:gap-4">
                      <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/[0.09] bg-white/[0.03] transition-colors group-hover:border-white/[0.18] group-hover:bg-white/[0.06] sm:h-10 sm:w-10">
                        <GoogleRuntimeLogo name={item.name} className="h-5 w-5" />
                      </div>
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-x-2.5 gap-y-0.5">
                          <span className="text-sm font-medium text-white sm:text-base">
                            {item.name}
                          </span>
                          <span className="truncate font-mono text-[11px] text-white/35">
                            {item.domain}
                          </span>
                        </div>
                        <p className="mt-1.5 text-xs leading-relaxed text-white/55 sm:text-sm">
                          {item.role}
                        </p>
                      </div>
                    </div>
                    <ArrowUpRight
                      size={16}
                      className="mt-1 shrink-0 text-white/35 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white"
                    />
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section
        id="about"
        className="border-t border-white/[0.08] bg-[#050505] px-4 py-16 sm:px-8 sm:py-24 md:px-12 md:py-28 lg:px-16"
      >
        <div className="mx-auto max-w-7xl">
          <div className="max-w-2xl">
            <p className="mb-3 text-xs font-medium tracking-[0.18em] text-white/45 uppercase">
              About NUMERA
            </p>
            <h2 className="text-3xl font-medium tracking-tight text-white sm:text-4xl">
              A focused showcase built for discovery, not noise.
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-white/55 sm:text-base">
              NUMERA App Gallery bridges student-built analytical tools with the wider campus
              community, combining disciplined curation, clear documentation, and reliable Google
              cloud hosting.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-4 sm:mt-12 sm:gap-5 md:grid-cols-3 lg:gap-6">
            {CURATION_PRINCIPLES.map((principle) => {
              const Icon = principle.icon;
              return (
                <div
                  key={principle.title}
                  className="rounded-2xl border border-white/[0.08] bg-[#0B0B0D] p-5 lg:p-6"
                >
                  <div className="mb-5 flex h-10 w-10 items-center justify-center rounded-lg border border-white/[0.1] bg-white/[0.04] text-white/85">
                    <Icon size={18} />
                  </div>
                  <h3 className="text-base font-medium text-white">{principle.title}</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-white/55">
                    {principle.description}
                  </p>
                </div>
              );
            })}
          </div>

          <div className="mt-12 border-t border-white/10 pt-8 sm:mt-14 sm:pt-10">
            <div className="flex flex-col justify-between gap-5 md:flex-row md:items-center md:gap-6">
              {/* Left: Photo + Identity */}
              <div className="flex items-start gap-4 sm:items-center">
                {curatorPhotoMissing ? (
                  <div
                    aria-label="Eka Aprilia Saputri"
                    className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/[0.06] text-sm font-medium tracking-wide text-white/85 sm:h-16 sm:w-16"
                  >
                    EA
                  </div>
                ) : (
                  <img
                    src="/images/eka-aprilia.jpg"
                    alt="Eka Aprilia Saputri"
                    onError={() => setCuratorPhotoMissing(true)}
                    className="h-14 w-14 shrink-0 rounded-full border border-white/15 object-cover object-top sm:h-16 sm:w-16"
                  />
                )}
                <div className="min-w-0">
                  <p className="text-[11px] uppercase tracking-[0.2em] text-neutral-400">
                    Initiated &amp; Curated by
                  </p>
                  <h4 className="mt-0.5 text-base font-medium text-white">
                    Eka Aprilia Saputri
                  </h4>
                  <p className="text-xs text-neutral-400 sm:text-sm">
                    Google Student Ambassador · Politeknik Negeri Semarang
                  </p>
                  <p className="mt-1.5 max-w-xl text-xs leading-relaxed text-neutral-500 sm:text-sm">
                    Building and curating practical Google-powered mini-apps to make accounting, finance, and tax workflows more accessible on campus.
                  </p>
                </div>
              </div>

              {/* Right: Subtle Links */}
              <div className="flex shrink-0 items-center gap-4 pl-[4.5rem] text-xs text-neutral-400 sm:pl-20 md:pl-0">
                <a
                  href="https://instagram.com/sugarleaa_"
                  target="_blank"
                  rel="noreferrer"
                  className="py-1 transition-colors hover:text-white"
                >
                  Instagram ↗
                </a>
                <a
                  href="https://www.linkedin.com/in/ekaapriliasaputri/"
                  target="_blank"
                  rel="noreferrer"
                  className="py-1 transition-colors hover:text-white"
                >
                  LinkedIn ↗
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
