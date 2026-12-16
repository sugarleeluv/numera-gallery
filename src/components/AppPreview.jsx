import React from 'react';

const PREVIEW_CONFIG = {
  'hpp-full-costing': {
    src: '/previews/hpp-full-costing.png',
    alt: 'Tampilan antarmuka Kalkulator HPP (Full Costing)',
    surfaceBg: '#F6F7FB',
    cardImgClass: 'h-full w-full object-contain object-center p-1.5',
    modalImgClass: 'block h-auto w-full object-contain',
    label: 'Full Costing · Preview',
  },
  'zero-budget': {
    src: '/previews/zero-budget.png',
    alt: 'Tampilan antarmuka Zero Budget',
    surfaceBg: '#F6F6F5',
    cardImgClass: 'h-full w-full object-contain object-center p-1.5',
    modalImgClass: 'block h-auto w-full object-contain',
    label: 'Zero Budget · Preview',
  },
  'pajak-dpp-ppn': {
    src: '/previews/pajak-dpp-ppn.png',
    alt: 'Tampilan antarmuka SIDPP Kalkulator Pajak Otomatis (DPP & PPN)',
    surfaceBg: '#FDF3E1',
    cardImgClass: 'h-full w-full object-cover object-top scale-[1.01]',
    modalImgClass: 'block h-full w-full object-cover object-top scale-[1.01]',
    label: 'SIDPP · Preview',
  },
};

function resolveAssetUrl(path) {
  if (!path) return '';
  if (/^https?:\/\//i.test(path)) return path;
  const base = import.meta.env.BASE_URL || '/';
  return `${base}${path.replace(/^\//, '')}`;
}

export default function AppPreview({
  previewType,
  previewImage,
  previewAlt,
  appName,
  expanded = false,
}) {
  const config = PREVIEW_CONFIG[previewType] || {
    src: '',
    alt: appName ? `Preview ${appName}` : 'App preview',
    surfaceBg: '#F5F5F7',
    cardImgClass: 'h-full w-full object-cover object-top',
    modalImgClass: 'block h-auto w-full object-contain',
    label: 'App Preview',
  };

  const imageSrc = resolveAssetUrl(previewImage || config.src);
  const imageAlt = previewAlt || config.alt;
  const isCoverModal = previewType === 'pajak-dpp-ppn';

  return (
    <div className="relative overflow-hidden rounded-xl border border-white/[0.1] bg-[#0D0D10] shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]">
      {/* Subtle browser window chrome */}
      <div className="flex items-center justify-between border-b border-white/[0.07] bg-[#121216] px-3 py-2">
        <div className="flex items-center gap-1.5" aria-hidden="true">
          <span className="h-1.5 w-1.5 rounded-full bg-white/30" />
          <span className="h-1.5 w-1.5 rounded-full bg-white/18" />
          <span className="h-1.5 w-1.5 rounded-full bg-white/18" />
        </div>
        <span className="font-mono text-[9px] tracking-wider text-white/40 uppercase">
          {config.label}
        </span>
      </div>

      {/* Screenshot Viewport */}
      <div
        style={{ backgroundColor: config.surfaceBg }}
        className={`relative w-full overflow-hidden ${
          expanded
            ? isCoverModal
              ? 'aspect-[16/9]'
              : 'p-2 sm:p-3'
            : 'aspect-[16/9]'
        }`}
      >
        {imageSrc ? (
          <img
            src={imageSrc}
            alt={imageAlt}
            loading={expanded ? 'eager' : 'lazy'}
            decoding="async"
            draggable="false"
            className={`${
              expanded ? config.modalImgClass : config.cardImgClass
            } select-none transition-transform duration-500 ease-out ${
              expanded ? '' : 'group-hover:scale-[1.025]'
            }`}
          />
        ) : (
          <div className="flex h-full min-h-[160px] items-center justify-center bg-[#0B0B0D] text-xs text-white/40">
            Preview unavailable
          </div>
        )}

        {/* Crisp inner frame edge for seamless separation on light screenshots */}
        <div
          className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-black/[0.06]"
          aria-hidden="true"
        />
      </div>
    </div>
  );
}
