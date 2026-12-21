import React from 'react';
import { ArrowRight, X } from 'lucide-react';
import { useBundleStock } from '../../hooks/useBundleStock';
import { useLaunchPopup } from './useLaunchPopup';

// Snowfall Christmas Collection launch popup (Twinkle E014, Champagne Wishes E015, Snowfall E016).
// Mounted first in Header, so it takes the first visit. It reads the bundle's stock live (the
// bundle follows its three component products), so it stops showing once the set sells out.
// The poster carries the logo, title and price, so it is shown whole next to the text.

const BUNDLE_SLUG = 'snowfall-christmas-collection';
const PRODUCT_URL = `/products/${BUNDLE_SLUG}`;
const IMAGE =
  'https://res.cloudinary.com/hmvetruz/image/upload/c_limit,w_1000,f_auto,q_auto/v1797313905/products/snowfall-christmas-collection/1_mmhxld.png';

export const SnowfallChristmasPopup: React.FC = () => {
  const stock = useBundleStock([BUNDLE_SLUG]);
  const available = stock ? stock[BUNDLE_SLUG]?.inStock ?? null : null;
  const { isOpen, dismiss, closeButtonRef } = useLaunchPopup('blom_snowfall', available);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="snowfall-popup-title"
      className="fixed inset-0 z-[1100] flex items-center justify-center bg-[#0b1730]/65 p-3 backdrop-blur-sm sm:p-5 motion-safe:animate-[fade-in_0.3s_ease-out]"
      onClick={(event) => {
        if (event.target === event.currentTarget) dismiss();
      }}
    >
      <div className="relative flex max-h-[94vh] w-[min(900px,96vw)] flex-col overflow-y-auto rounded-[20px] bg-[#14284d] shadow-[0_30px_90px_rgba(5,12,30,0.55)] md:flex-row md:overflow-hidden">
        <button
          ref={closeButtonRef}
          type="button"
          aria-label="Close Snowfall Christmas Collection offer"
          onClick={dismiss}
          className="absolute right-3 top-3 z-20 rounded-full bg-white/90 p-2 text-[#14284d] shadow-md transition hover:bg-white focus:outline-none focus:ring-2 focus:ring-[#e3c47a]"
        >
          <X className="h-5 w-5" />
        </button>

        {/* Artwork. Whole on desktop; on a phone it is capped to about 40% of the screen height. */}
        <a
          href={PRODUCT_URL}
          tabIndex={-1}
          aria-hidden="true"
          className="relative flex shrink-0 items-center justify-center bg-[#dfe9f5] md:w-1/2"
        >
          <img
            src={IMAGE}
            alt=""
            width={1000}
            height={1250}
            className="block max-h-[34vh] min-[400px]:max-h-[40vh] w-auto max-w-full object-contain md:max-h-none md:w-full md:object-cover"
            loading="eager"
          />
        </a>

        <div className="relative flex flex-1 flex-col justify-center px-6 py-6 sm:px-8 sm:py-8 md:px-9">
          <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-[#e3c47a]">
            New · Christmas collection
          </p>
          <h2
            id="snowfall-popup-title"
            className="mt-3 font-serif text-[1.65rem] leading-[1.1] text-[#f3f7fc] sm:text-[1.9rem]"
          >
            Three exclusive acrylics for a white Christmas.
          </h2>
          <p className="mt-3 text-sm leading-6 text-[#b9c8e0] sm:text-[15px]">
            Twinkle, Champagne Wishes and Snowfall: a peachy gold shimmer, a frosty white sparkle
            and a glittering royal blue.
          </p>

          <p className="mt-5 flex flex-wrap items-baseline gap-x-2 gap-y-1 border-t border-white/10 pt-4 sm:mt-6 sm:pt-5">
            <span className="text-3xl font-bold text-white">R450</span>
            <span className="text-base text-[#8496b5] line-through">R480</span>
            <span className="text-sm text-[#b9c8e0]">for all three</span>
          </p>

          <a
            href={PRODUCT_URL}
            className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#e3c47a] px-6 py-3.5 text-sm font-bold text-[#14284d] transition-colors hover:bg-[#edd496] focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-[#14284d]"
          >
            Shop the Snowfall collection
            <ArrowRight className="h-4 w-4" />
          </a>
          <button
            type="button"
            onClick={dismiss}
            className="mt-2 w-full py-2 text-sm font-medium text-[#9fb1cf] transition hover:text-white"
          >
            Maybe later
          </button>
        </div>
      </div>
    </div>
  );
};
