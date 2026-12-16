import React, { useState, useEffect } from 'react';
import { ArrowRight, Menu, X } from 'lucide-react';

/**
 * Foldcraft Creative Studio - Fullscreen Hero Landing Page
 * Built with React, Tailwind CSS, and Lucide React icons.
 */
export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Inject Google Fonts (Geist 300-700), Tailwind font-geist config, CSS reset, and custom keyframes
  useEffect(() => {
    // 1. Load Geist Google Font in <head>
    const fontHref = 'https://fonts.googleapis.com/css2?family=Geist:wght@300..700&display=swap';
    if (!document.querySelector(`link[href="${fontHref}"]`)) {
      const link = document.createElement('link');
      link.rel = 'stylesheet';
      link.href = fontHref;
      document.head.appendChild(link);
    }

    // 2. Extend Tailwind runtime config if available in the preview environment
    if (window.tailwind) {
      window.tailwind.config = {
        ...window.tailwind.config,
        theme: {
          ...window.tailwind.config?.theme,
          extend: {
            ...window.tailwind.config?.theme?.extend,
            fontFamily: {
              ...window.tailwind.config?.theme?.extend?.fontFamily,
              geist: ['Geist', 'sans-serif'],
            },
          },
        },
      };
    }

    // 3. Inject CSS reset, body smoothing, font-geist utility, and @keyframes fadeSlideUp
    const styleId = 'foldcraft-global-styles';
    if (!document.getElementById(styleId)) {
      const style = document.createElement('style');
      style.id = styleId;
      style.textContent = `
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }

        body {
          -webkit-font-smoothing: antialiased;
          -moz-osx-font-smoothing: grayscale;
          background-color: #000000;
        }

        .font-geist {
          font-family: 'Geist', sans-serif;
        }

        @keyframes fadeSlideUp {
          from {
            opacity: 0;
            transform: translateY(24px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `;
      document.head.appendChild(style);
    }
  }, []);

  const navLinks = [
    { label: 'Home', href: '#home' },
    { label: 'Projects', href: '#projects' },
    { label: 'Studio', href: '#studio' },
    { label: 'Reach Us', href: '#reach-us' },
  ];

  const handleCloseMenu = () => {
    setMobileMenuOpen(false);
  };

  return (
    <div className="relative h-screen w-full overflow-hidden bg-black font-geist">
      {/* Background Looping Video */}
      <video
        src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260622_204221_5339e40b-e73d-4ab0-9c65-79c18c66fd50.mp4"
        autoPlay
        muted
        loop
        playsInline
        className="absolute inset-0 z-0 h-full w-full object-cover object-[70%_center]"
      />

      {/* Subtle ambient contrast overlay to ensure crisp text readability */}
      <div className="pointer-events-none absolute inset-0 z-0 bg-gradient-to-b from-black/35 via-black/15 to-black/55" />

      {/* Navbar */}
      <header className="relative z-30 flex items-center justify-between px-6 py-5 md:px-12 lg:px-16">
        {/* Left: Brand Logo & Desktop Navigation */}
        <div className="flex items-center gap-10 lg:gap-12">
          <a
            href="#home"
            className="text-lg font-semibold tracking-tight text-white sm:text-xl"
          >
            Foldcraft
          </a>

          <nav className="hidden items-center gap-8 md:flex" aria-label="Primary Navigation">
            {navLinks.map((item) => (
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
          href="#reach-us"
          className="hidden rounded-lg bg-white px-5 py-2 text-sm font-medium text-black transition-transform hover:scale-105 md:inline-flex"
        >
          Let&apos;s Talk
        </a>

        {/* Right: Mobile Hamburger Toggle Button */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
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

      {/* Mobile Full-Screen Menu Overlay */}
      <div
        className={`absolute inset-x-0 top-0 z-20 overflow-hidden bg-black/98 backdrop-blur-xl transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] md:hidden ${
          mobileMenuOpen
            ? 'h-screen opacity-100'
            : 'pointer-events-none h-0 opacity-0'
        }`}
      >
        <div
          className={`flex h-full flex-col justify-center px-8 transition-all delay-100 duration-500 ${
            mobileMenuOpen
              ? 'translate-y-0 opacity-100'
              : 'translate-y-8 opacity-0'
          }`}
        >
          <nav className="flex flex-col gap-6" aria-label="Mobile Navigation">
            {navLinks.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={handleCloseMenu}
                className="text-3xl font-medium text-white/90 transition-colors hover:text-white"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <a
            href="#reach-us"
            onClick={handleCloseMenu}
            className="mt-6 w-fit rounded-full bg-white px-8 py-3.5 text-base font-medium text-black transition-transform hover:scale-105"
          >
            Let&apos;s Talk
          </a>
        </div>
      </div>

      {/* Hero Content */}
      <main className="relative z-10 flex h-[calc(100vh-80px)] flex-col justify-between px-6 pb-10 pt-12 sm:pb-12 sm:pt-16 md:px-12 md:pb-16 md:pt-20 lg:px-16">
        {/* Top Section */}
        <div className="max-w-3xl">
          <p className="mb-4 animate-[fadeSlideUp_0.8s_ease_0.2s_both] text-xs text-white/90 sm:mb-6 sm:text-sm">
            Brand &amp; Visual Storytelling
          </p>

          <h1 className="animate-[fadeSlideUp_0.8s_ease_0.4s_both] text-3xl font-medium leading-[1.1] tracking-tight text-white sm:text-5xl md:text-6xl lg:text-7xl">
            Shaping visual
            <br />
            narratives,
            <br />
            one pixel at a time.
          </h1>
        </div>

        {/* Bottom Section */}
        <div>
          <p className="mb-5 max-w-sm animate-[fadeSlideUp_0.8s_ease_0.7s_both] text-sm leading-relaxed text-white/60 sm:mb-6 sm:max-w-lg sm:text-base md:text-lg">
            Turning vision into reality through craft, motion, and an endless pursuit of beauty.
          </p>

          <a
            href="#projects"
            className="inline-flex animate-[fadeSlideUp_0.8s_ease_0.9s_both] items-center gap-2 rounded-lg bg-white px-5 py-2.5 text-sm font-medium text-black transition-transform hover:scale-105 sm:px-6 sm:py-3"
          >
            <span>Explore Work</span>
            <ArrowRight size={16} />
          </a>
        </div>
      </main>
    </div>
  );
}