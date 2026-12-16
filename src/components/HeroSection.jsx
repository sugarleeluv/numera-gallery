import React, { useEffect, useRef } from 'react';
import { ArrowRight } from 'lucide-react';

const HERO_VIDEO_URL =
  'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260622_204221_5339e40b-e73d-4ab0-9c65-79c18c66fd50.mp4';

export default function HeroSection() {
  const videoRef = useRef(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return undefined;

    // Ensure muted & inline attributes are set directly on the DOM element for iOS/Safari/Chrome autoplay
    video.defaultMuted = true;
    video.muted = true;
    video.playsInline = true;
    video.setAttribute('muted', '');
    video.setAttribute('playsinline', '');
    video.setAttribute('webkit-playsinline', 'true');

    const tryPlay = () => {
      if (!video || document.hidden) return;
      video.muted = true;
      const playPromise = video.play();
      if (playPromise && typeof playPromise.catch === 'function') {
        playPromise.catch(() => {
          // Autoplay may wait for first user gesture in strict power-saving mode
        });
      }
    };

    tryPlay();

    const handleCanPlay = () => tryPlay();
    const handleVisibilityChange = () => {
      if (!document.hidden) tryPlay();
    };
    const handleFirstInteraction = () => {
      if (video.paused) tryPlay();
    };

    video.addEventListener('loadeddata', handleCanPlay);
    video.addEventListener('canplay', handleCanPlay);
    document.addEventListener('visibilitychange', handleVisibilityChange);
    window.addEventListener('focus', handleCanPlay);
    window.addEventListener('pointerdown', handleFirstInteraction, { passive: true });
    window.addEventListener('touchstart', handleFirstInteraction, { passive: true });

    let observer;
    if (typeof IntersectionObserver !== 'undefined') {
      observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting && video.paused) {
              tryPlay();
            }
          });
        },
        { threshold: 0.1 }
      );
      observer.observe(video);
    }

    return () => {
      video.removeEventListener('loadeddata', handleCanPlay);
      video.removeEventListener('canplay', handleCanPlay);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      window.removeEventListener('focus', handleCanPlay);
      window.removeEventListener('pointerdown', handleFirstInteraction);
      window.removeEventListener('touchstart', handleFirstInteraction);
      if (observer) observer.disconnect();
    };
  }, []);

  return (
    <section
      id="home"
      className="relative flex min-h-[100svh] w-full flex-col overflow-hidden bg-black pt-20 sm:pt-24"
    >
      {/* Background Looping Video */}
      <video
        ref={videoRef}
        src={HERO_VIDEO_URL}
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        disablePictureInPicture
        disableRemotePlayback
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 h-full w-full object-cover object-[64%_center] sm:object-[68%_center] lg:object-[70%_center]"
      />

      {/* Subtle dark editorial gradient overlay for crisp text legibility and seamless transition below */}
      <div className="pointer-events-none absolute inset-0 z-0 bg-gradient-to-b from-black/55 via-black/25 to-black/80" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-0 h-32 bg-gradient-to-t from-[#050505] via-[#050505]/60 to-transparent" />

      {/* Hero Content */}
      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 flex-col justify-between gap-12 px-5 pt-8 pb-10 sm:px-8 sm:pt-12 sm:pb-12 md:px-12 md:pt-14 md:pb-16 lg:px-16">
        {/* Top Section */}
        <div className="max-w-3xl">
          <div className="mb-4 inline-flex max-w-full animate-[fadeSlideUp_0.8s_ease_0.2s_both] items-center gap-2 rounded-full border border-white/15 bg-black/35 px-3 py-1.5 backdrop-blur-md sm:mb-6 sm:px-3.5">
            <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-white/90" aria-hidden="true" />
            <p className="text-[11px] font-normal tracking-wide text-white/90 sm:text-sm">
              Campus Innovation Showcase · Powered by Google
            </p>
          </div>

          <h1 className="animate-[fadeSlideUp_0.8s_ease_0.4s_both] text-[2.25rem] font-medium leading-[1.08] tracking-tight text-white sm:text-5xl md:text-6xl lg:text-7xl">
            Curated student
            <br />
            mini-apps, built
            <br />
            for campus impact.
          </h1>
        </div>

        {/* Bottom Section */}
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <div className="w-full sm:w-auto">
            <p className="mb-5 max-w-md animate-[fadeSlideUp_0.8s_ease_0.7s_both] text-sm leading-relaxed text-white/70 sm:mb-6 sm:max-w-lg sm:text-base md:text-lg">
              Explore interactive accounting, finance, tax, and productivity tools built and hosted
              across the Google ecosystem.
            </p>

            <a
              href="#gallery"
              className="inline-flex w-full animate-[fadeSlideUp_0.8s_ease_0.9s_both] items-center justify-center gap-2 rounded-lg bg-white px-5 py-3 text-sm font-medium text-black transition-transform hover:scale-105 sm:w-auto sm:px-6"
            >
              <span>Explore Gallery</span>
              <ArrowRight size={16} />
            </a>
          </div>

          <div className="hidden shrink-0 animate-[fadeSlideUp_0.8s_ease_1.05s_both] items-center gap-3 text-xs tracking-widest text-white/45 uppercase md:flex">
            <span className="h-px w-8 bg-white/25" aria-hidden="true" />
            <span>Scroll to explore</span>
          </div>
        </div>
      </div>
    </section>
  );
}
