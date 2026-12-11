import React from 'react';
import { ArrowRight, X } from 'lucide-react';
import { useLaunchPopup, useProductAvailable } from './useLaunchPopup';

// Blommekind (E017) launch popup. Mounted first in Header as the newest launch, so it takes
// the first visit and the Grinch / Liefdesbriefie popups move one visit along. It reads the
// product's stock live and stops showing once E017 sells out or is taken off the shop.
//
// The poster is a short looping video (petals drift, the jar glints): the one moving part.
// Visitors who ask for reduced motion get the still poster instead.

const PRODUCT_SLUG = 'colour-acrylics-blommekind-e017';
const PRODUCT_URL = `/products/${PRODUCT_SLUG}`;
const VIDEO = '/blommekind-popup.mp4';
const POSTER = '/blommekind-popup.webp';

const prefersReducedMotion = (): boolean =>
  typeof window !== 'undefined' && !!window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

export const BlommekindPopup: React.FC = () => {
  const available = useProductAvailable(PRODUCT_SLUG);
  const { isOpen, dismiss, closeButtonRef } = useLaunchPopup('blom_blommekind', available);

  if (!isOpen) return null;

  const mediaClass = 'absolute inset-0 h-full w-full object-cover object-[50%_62%] md:object-center';

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="blommekind-popup-title"
      className="fixed inset-0 z-[1100] flex items-center justify-center bg-[#2a1220]/55 p-3 backdrop-blur-sm sm:p-5 motion-safe:animate-[fade-in_0.3s_ease-out]"
      onClick={(event) => {
        if (event.target === event.currentTarget) dismiss();
      }}
    >
      <div className="relative flex max-h-[94vh] w-[min(860px,96vw)] flex-col overflow-y-auto rounded-[28px] bg-[#fbf0f3] shadow-[0_30px_90px_rgba(74,34,54,0.4)] md:flex-row md:overflow-hidden">
        <button
          ref={closeButtonRef}
          type="button"
          aria-label="Close Blommekind offer"
          onClick={dismiss}
          className="absolute right-3 top-3 z-20 rounded-full bg-white/90 p-2 text-[#4a2236] shadow-md transition hover:bg-white focus:outline-none focus:ring-2 focus:ring-[#b8587a]"
        >
          <X className="h-5 w-5" />
        </button>

        {/* A strip cropped to the jar and nail on a phone, the full 4:5 poster on desktop. */}
        <a
          href={PRODUCT_URL}
          tabIndex={-1}
          aria-hidden="true"
          className="relative block h-52 min-[400px]:h-64 shrink-0 overflow-hidden bg-[#d9c3dc] sm:h-72 md:aspect-[4/5] md:h-[min(560px,88vh)]"
        >
          {prefersReducedMotion() ? (
            <img src={POSTER} alt="" width={900} height={1125} className={mediaClass} loading="eager" />
          ) : (
            <video
              src={VIDEO}
              poster={POSTER}
              width={900}
              height={1125}
              className={mediaClass}
              autoPlay
              muted
              loop
              playsInline
              preload="auto"
            />
          )}
        </a>

        <div className="relative flex flex-1 flex-col justify-center px-6 py-6 sm:px-8 sm:py-8 md:px-8 lg:px-10">
          <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-[#b8587a]">
            New · Colour acrylic E017
          </p>
          <h2
            id="blommekind-popup-title"
            className="mt-3 font-serif text-[2rem] leading-[1.05] text-[#4a2236] sm:text-[2.4rem]"
          >
            Blommekind
          </h2>
          <p className="mt-3 text-sm leading-6 text-[#6d4a5c] sm:text-[15px]">
            A buttery lavender acrylic infused with real, delicate flowers and fine shimmering
            flakes. Romantic, feminine, a little touch of nature's magic on the nail.
          </p>

          <p className="mt-5 flex items-baseline gap-2 border-t border-[#4a2236]/10 pt-4 sm:mt-6 sm:pt-5">
            <span className="text-3xl font-bold text-[#4a2236]">R190</span>
            <span className="text-sm text-[#6d4a5c]">15g · E017</span>
          </p>

          <a
            href={PRODUCT_URL}
            className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#4a2236] px-6 py-3.5 text-sm font-bold text-white transition-colors hover:bg-[#65304b] focus:outline-none focus:ring-2 focus:ring-[#b8587a] focus:ring-offset-2 focus:ring-offset-[#fbf0f3]"
          >
            Shop Blommekind
            <ArrowRight className="h-4 w-4" />
          </a>
          <button
            type="button"
            onClick={dismiss}
            className="mt-2 w-full py-2 text-sm font-medium text-[#8a6577] transition hover:text-[#4a2236]"
          >
            Maybe later
          </button>
        </div>
      </div>
    </div>
  );
};
