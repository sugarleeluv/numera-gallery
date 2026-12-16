import React from 'react';
import { CATEGORIES } from './AppGallerySection.jsx';

export default function Footer({ onSelectCategory }) {
  const quickCategories = CATEGORIES.filter((cat) => cat !== 'All');

  return (
    <footer className="border-t border-white/[0.08] bg-black px-5 py-10 pb-[max(2.5rem,env(safe-area-inset-bottom))] sm:px-8 sm:py-12 md:px-12 lg:px-16">
      <div className="mx-auto flex max-w-7xl flex-col justify-between gap-8 md:flex-row md:items-center">
        <div>
          <a
            href="#home"
            className="text-base font-semibold tracking-tight text-white"
          >
            NUMERA
          </a>
          <p className="mt-2 text-xs leading-relaxed text-white/50 sm:text-sm">
            NUMERA App Gallery · Developed &amp; Curated by Eka Aprilia Saputri
          </p>
        </div>

        <nav
          aria-label="Quick category links"
          className="flex flex-wrap items-center gap-x-5 gap-y-2"
        >
          {quickCategories.map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => onSelectCategory(category)}
              className="text-xs text-white/55 transition-colors hover:text-white sm:text-sm"
            >
              {category}
            </button>
          ))}
        </nav>
      </div>
    </footer>
  );
}
