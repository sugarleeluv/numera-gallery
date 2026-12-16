import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'App Gallery', href: '#gallery' },
  { label: 'Documentation', href: '#documentation' },
  { label: 'About', href: '#about' },
];

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen]);

  const handleCloseMenu = () => {
    setMobileMenuOpen(false);
  };

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-30 flex items-center justify-between px-5 py-4 transition-colors duration-300 sm:px-8 sm:py-5 md:px-12 lg:px-16 ${
          scrolled && !mobileMenuOpen
            ? 'border-b border-white/[0.08] bg-black/80 backdrop-blur-xl'
            : 'bg-transparent'
        }`}
      >
        {/* Left: Brand Wordmark & Desktop Navigation */}
        <div className="flex items-center gap-10 lg:gap-12">
          <a
            href="#home"
            onClick={handleCloseMenu}
            className="text-lg font-semibold tracking-tight text-white sm:text-xl"
          >
            NUMERA
          </a>

          <nav className="hidden items-center gap-8 md:flex" aria-label="Primary Navigation">
            {NAV_LINKS.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="text-sm text-white/80 transition-colors hover:text-white"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>

        {/* Right: Desktop CTA Button */}
        <a
          href="#gallery"
          className="hidden rounded-lg bg-white px-5 py-2 text-sm font-medium text-black transition-transform hover:scale-105 md:inline-flex"
        >
          Explore Apps
        </a>

        {/* Right: Mobile Hamburger / Close Toggle Button (40x40, z-50) */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileMenuOpen}
          className="relative z-50 flex h-10 w-10 items-center justify-center text-white transition-transform active:scale-90 md:hidden"
        >
          <Menu
            size={22}
            className={`absolute transition-all duration-300 ${
              mobileMenuOpen
                ? 'rotate-90 scale-50 opacity-0'
                : 'rotate-0 scale-100 opacity-100'
            }`}
          />
          <X
            size={22}
            className={`absolute transition-all duration-300 ${
              mobileMenuOpen
                ? 'rotate-0 scale-100 opacity-100'
                : '-rotate-90 scale-50 opacity-0'
            }`}
          />
        </button>
      </header>

      {/* Mobile Full-Screen Menu Overlay (z-20) */}
      <div
        className={`fixed inset-x-0 top-0 z-20 overflow-hidden bg-black/98 backdrop-blur-xl transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] md:hidden ${
          mobileMenuOpen
            ? 'h-[100dvh] opacity-100'
            : 'pointer-events-none h-0 opacity-0'
        }`}
        aria-hidden={!mobileMenuOpen}
      >
        <div
          className={`flex h-full flex-col justify-center px-8 transition-all delay-100 duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
            mobileMenuOpen
              ? 'translate-y-0 opacity-100'
              : 'translate-y-8 opacity-0'
          }`}
        >
          <nav className="flex flex-col gap-6" aria-label="Mobile Navigation">
            {NAV_LINKS.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={handleCloseMenu}
                className="text-3xl font-medium tracking-tight text-white/90 transition-colors hover:text-white"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <a
            href="#gallery"
            onClick={handleCloseMenu}
            className="mt-8 w-fit rounded-lg bg-white px-7 py-3 text-base font-medium text-black transition-transform hover:scale-105"
          >
            Explore Apps
          </a>
        </div>
      </div>
    </>
  );
}
