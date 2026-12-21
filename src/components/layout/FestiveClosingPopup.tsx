import React, { useRef, useState } from 'react';
import { Snowflake, X } from 'lucide-react';
import { useLaunchPopup, useModalLock } from './useLaunchPopup';
import { closingPhase, type ClosingPhase } from '../../lib/festiveClosing';

// Festive closing notice: the shop is closed 20-28 December 2026 and re-opens on the 29th.
// Two ways in, both gone from 29 December (SAST):
// - FestiveClosingBanner: the top strip on every page; clicking it opens the details.
// - FestiveClosingPopup: opens the same details by itself, second in the launch-popup rotation.

const POSTER = '/festive-closing-popup.webp';

type DialogProps = {
  phase: Exclude<ClosingPhase, null>;
  onClose: () => void;
  closeButtonRef: React.MutableRefObject<HTMLButtonElement | null>;
};

const FestiveClosingDialog: React.FC<DialogProps> = ({ phase, onClose: dismiss, closeButtonRef }) => (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="festive-closing-title"
      className="fixed inset-0 z-[1100] flex items-center justify-center bg-[#0f1f3d]/55 p-3 backdrop-blur-sm sm:p-5 motion-safe:animate-[fade-in_0.3s_ease-out]"
      onClick={(event) => {
        if (event.target === event.currentTarget) dismiss();
      }}
    >
      <div className="relative flex max-h-[94vh] w-[min(880px,96vw)] flex-col overflow-y-auto rounded-[28px] bg-[#f3f7fc] shadow-[0_30px_90px_rgba(15,31,61,0.4)] lg:flex-row lg:overflow-hidden">
        <button
          ref={closeButtonRef}
          type="button"
          aria-label="Close festive closing notice"
          onClick={dismiss}
          className="absolute right-3 top-3 z-20 rounded-full bg-white/90 p-2 text-[#1d3461] shadow-md transition hover:bg-white focus:outline-none focus:ring-2 focus:ring-[#5b82b8]"
        >
          <X className="h-5 w-5" />
        </button>

        {/* Phone and tablet: a strip cropped to the "Closed 20-28" banner. Desktop: the whole poster. */}
        <div className="relative h-48 min-[400px]:h-56 shrink-0 overflow-hidden bg-[#dce8f5] sm:h-72 lg:aspect-[1221/1289] lg:h-[min(560px,88vh)]">
          <img
            src={POSTER}
            alt=""
            width={1221}
            height={1289}
            loading="eager"
            className="absolute inset-0 h-full w-full object-cover object-[50%_42%] lg:object-center"
          />
        </div>

        <div className="relative flex flex-1 flex-col justify-center px-6 py-6 sm:px-8 sm:py-8 lg:px-10">
          <h2
            id="festive-closing-title"
            className="pr-8 font-serif text-[1.9rem] leading-[1.08] text-[#1d3461] sm:text-[2.3rem]"
          >
            {phase === 'closed' ? "We're closed until 29\u00a0December" : 'We close from 20 to 28\u00a0December'}
          </h2>

          {phase === 'closed' ? (
            <p className="mt-4 text-sm leading-6 text-[#43577a] sm:text-[15px]">
              You can still shop and place orders as normal. Orders placed now will be packed and
              shipped once we re-open on <strong className="text-[#1d3461]">29 December 2026</strong>.
              Thank you for your patience.
            </p>
          ) : (
            <div className="mt-4 space-y-3 text-sm leading-6 text-[#43577a] sm:text-[15px]">
              <p>
                Need it before we close? Please place your order{' '}
                <strong className="text-[#1d3461]">before 18 December</strong> so we have time to
                process and arrange delivery.
              </p>
              <p>
                Orders placed between 20 and 28 December are welcome, but they will only be
                processed and shipped once we re-open on{' '}
                <strong className="text-[#1d3461]">29 December 2026</strong>.
              </p>
            </div>
          )}

          <p className="mt-5 border-t border-[#1d3461]/10 pt-4 font-serif text-base italic text-[#1d3461] sm:mt-6 sm:pt-5">
            Thank you for your continued support!
          </p>

          <button
            type="button"
            onClick={dismiss}
            className="mt-5 inline-flex w-full items-center justify-center rounded-full bg-[#1d3461] px-6 py-3.5 text-sm font-bold text-white transition-colors hover:bg-[#2a4a85] focus:outline-none focus:ring-2 focus:ring-[#5b82b8] focus:ring-offset-2 focus:ring-offset-[#f3f7fc]"
          >
            Got it, continue shopping
          </button>
        </div>
      </div>
    </div>
);

export const FestiveClosingPopup: React.FC = () => {
  const phase = closingPhase();
  const { isOpen, dismiss, closeButtonRef } = useLaunchPopup('blom_festive_closing', phase !== null);

  if (!isOpen || phase === null) return null;
  return <FestiveClosingDialog phase={phase} onClose={dismiss} closeButtonRef={closeButtonRef} />;
};

/** Top strip on every page until the shop re-opens; clicking it opens the closing details. */
export const FestiveClosingBanner: React.FC = () => {
  const phase = closingPhase();
  const [isOpen, setIsOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const close = () => {
    setIsOpen(false);
    triggerRef.current?.focus();
  };
  useModalLock(isOpen, close, closeButtonRef);

  if (phase === null) return null;

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        onClick={() => setIsOpen(true)}
        aria-haspopup="dialog"
        className="group relative z-50 block w-full bg-[#1d3461] px-3 py-1.5 text-white transition-colors hover:bg-[#24407a] focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#cee5ff] sm:py-2"
      >
        <span className="mx-auto flex max-w-7xl items-center justify-center gap-1.5 text-xs font-semibold sm:gap-2 sm:text-sm">
          <Snowflake className="h-3.5 w-3.5 shrink-0 text-[#cee5ff] sm:h-4 sm:w-4" aria-hidden="true" />
          <span>
            {phase === 'closed' ? (
              <>Closed until 29 Dec · you can still order<span className="hidden sm:inline">, we'll pack it when we're back</span></>
            ) : (
              <>Festive break: closed 20–28 Dec<span className="hidden sm:inline"> · order before 18 Dec for delivery</span></>
            )}
          </span>
          <span className="shrink-0 underline decoration-[#cee5ff]/60 underline-offset-2 group-hover:decoration-white">
            Details
          </span>
        </span>
      </button>
      {isOpen && <FestiveClosingDialog phase={phase} onClose={close} closeButtonRef={closeButtonRef} />}
    </>
  );
};
