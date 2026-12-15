import { forwardRef, useImperativeHandle, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import gsap from 'gsap';
import { useReducedMotion } from '../../hooks/useReducedMotion';

export interface HangingIdentity {
  id: string;
  canLabel: string;
  shortLabel: string;
  cardHeadline: string;
  supportingText: string;
  photo: string | null;
  photoAlt: string;
  photoCaption: string;
  photoTag: string;
  hasAchievementDetail?: boolean;
  isPlaceholder?: boolean;
}

export interface HangingCardHandle {
  playCalendarFlip: (nextIdentity: HangingIdentity, onComplete?: () => void) => void;
  playGatewayFoldOut: (onComplete?: () => void) => void;
  resetCard: () => void;
}

interface HangingIdentityCardProps {
  identity: HangingIdentity;
  pointerOffset: { x: number; y: number };
  disabled: boolean;
  isLastIdentity?: boolean;
  onCardClick: () => void;
}

function CalendarCardFaceContent({
  identity,
  isLastIdentity = false,
}: {
  identity: HangingIdentity;
  isLastIdentity?: boolean;
}) {
  return (
    <>
      {/* Subtle Cotton Inner Border */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-2 rounded-[9px] border border-maroon/15 sm:inset-2.5"
      />

      {/* Twin Brass Binding Eyelets along top edge */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-10 top-2 flex justify-between px-4 sm:inset-x-14 sm:top-2.5 sm:px-6"
      >
        {[0, 1].map((eyelet) => (
          <span
            key={eyelet}
            className="flex h-3 w-3 items-center justify-center rounded-full border border-[#8e6b2f] bg-[#2a0b10] shadow-inner ring-1 ring-gold-light/65 sm:h-3.5 sm:w-3.5"
          >
            <span className="h-1 w-1 rounded-full bg-gold-light/85" />
          </span>
        ))}
      </div>

      {/* Editorial Card Typography */}
      <div className="relative z-10">
        <div className="flex items-center justify-between gap-2 border-b border-maroon/15 pb-1.5 sm:pb-2">
          <span className="text-[10px] font-bold uppercase tracking-[0.22em] text-maroon/85 sm:tracking-[0.26em]">
            {identity.canLabel}
          </span>
          <span
            className={`font-editorial-italic inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[11px] font-semibold transition-colors duration-200 sm:text-xs ${
              isLastIdentity
                ? 'border-maroon/40 bg-maroon/15 text-maroon group-hover:bg-maroon group-hover:text-ivory'
                : 'border-maroon/15 bg-maroon/[0.06] text-[#7d581c] group-hover:border-maroon/30 group-hover:bg-maroon/10 group-hover:text-maroon'
            }`}
          >
            {isLastIdentity ? 'Enter Next Chapter →' : 'Click to discover →'}
          </span>
        </div>

        <h3 className="font-display mt-2 text-xl font-bold tracking-[0.04em] text-maroon sm:mt-3 sm:text-[1.85rem]">
          {identity.cardHeadline}
        </h3>

        <p className="mt-1.5 text-xs font-medium leading-snug text-[#3a2220] sm:mt-2 sm:text-sm sm:leading-relaxed">
          {identity.supportingText}
        </p>
      </div>
    </>
  );
}

/**
 * Physical top-hinged desk-calendar identity card suspended from dual brass hooks.
 * - `playCalendarFlip` executes a 3D top-edge page turn between identities.
 * - `playGatewayFoldOut` folds the last card away gracefully into the About chapter.
 */
export const HangingIdentityCard = forwardRef<HangingCardHandle, HangingIdentityCardProps>(
  function HangingIdentityCard(
    { identity, pointerOffset, disabled, isLastIdentity = false, onCardClick },
    ref,
  ) {
    const reducedMotion = useReducedMotion();

    const [flipState, setFlipState] = useState<{
      outgoing: HangingIdentity;
      incoming: HangingIdentity;
    } | null>(null);

    const swingRigRef = useRef<HTMLDivElement>(null);
    const flipPageRef = useRef<HTMLDivElement>(null);
    const underShadowRef = useRef<HTMLDivElement>(null);
    const stringsRef = useRef<HTMLDivElement>(null);
    const activeTlRef = useRef<gsap.core.Timeline | null>(null);

    useImperativeHandle(ref, () => ({
      playCalendarFlip(nextIdentity, onComplete) {
        activeTlRef.current?.kill();

        const swingRig = swingRigRef.current;
        const flipPage = flipPageRef.current;
        const underShadow = underShadowRef.current;
        const strings = stringsRef.current;

        if (reducedMotion || !swingRig || !flipPage || !underShadow) {
          onComplete?.();
          return;
        }

        flushSync(() => {
          setFlipState({ outgoing: identity, incoming: nextIdentity });
        });

        gsap.set(flipPage, { rotationX: 0, opacity: 1, z: 2 });
        gsap.set(underShadow, { opacity: 0.42 });

        const tl = gsap.timeline({
          onComplete: () => {
            activeTlRef.current = null;
            flushSync(() => {
              setFlipState(null);
            });
            gsap.set(flipPage, { rotationX: 0, opacity: 1, z: 2 });
            gsap.set(underShadow, { opacity: 0 });
            gsap.set(swingRig, { rotationX: 0, rotationZ: 0, y: 0, opacity: 1 });
            onComplete?.();
          },
        });
        activeTlRef.current = tl;

        tl.to(flipPage, { rotationX: 88, duration: 0.42, ease: 'power2.in' }, 0)
          .to(underShadow, { opacity: 0.14, duration: 0.42, ease: 'power2.out' }, 0)
          .to(flipPage, { rotationX: 165, duration: 0.48, ease: 'power2.out' }, 0.42)
          .to(underShadow, { opacity: 0, duration: 0.25, ease: 'power1.out' }, 0.42)
          .to(flipPage, { rotationX: 182, opacity: 0, duration: 0.22, ease: 'power1.inOut' }, 0.9)
          .to(swingRig, { rotationX: -6.5, rotationZ: 1.3, duration: 0.16, ease: 'power1.out' }, 0.76)
          .to(swingRig, { rotationX: 3.4, rotationZ: -0.75, duration: 0.16, ease: 'sine.inOut' }, 0.92)
          .to(swingRig, { rotationX: -1.4, rotationZ: 0.3, duration: 0.15, ease: 'sine.inOut' }, 1.08)
          .to(swingRig, { rotationX: 0, rotationZ: 0, duration: 0.15, ease: 'sine.out' }, 1.23);

        if (strings) {
          tl.to(strings, { y: -2, duration: 0.18, ease: 'power1.out' }, 0.35).to(
            strings,
            { y: 0, duration: 0.32, ease: 'sine.out' },
            0.76,
          );
        }
      },

      playGatewayFoldOut(onComplete) {
        activeTlRef.current?.kill();

        const swingRig = swingRigRef.current;
        const strings = stringsRef.current;

        if (reducedMotion || !swingRig) {
          onComplete?.();
          return;
        }

        const tl = gsap.timeline({
          onComplete: () => {
            activeTlRef.current = null;
            onComplete?.();
          },
        });
        activeTlRef.current = tl;

        tl.to(
          swingRig,
          {
            rotationX: 98,
            y: -14,
            opacity: 0,
            duration: 0.52,
            ease: 'power3.inOut',
          },
          0,
        );
        if (strings) {
          tl.to(strings, { opacity: 0, y: -8, duration: 0.4, ease: 'power2.in' }, 0.08);
        }
      },

      resetCard() {
        activeTlRef.current?.kill();
        activeTlRef.current = null;
        setFlipState(null);
        if (swingRigRef.current) {
          gsap.set(swingRigRef.current, { rotationX: 0, rotationZ: 0, y: 0, opacity: 1 });
        }
        if (flipPageRef.current) {
          gsap.set(flipPageRef.current, { rotationX: 0, opacity: 1, z: 2 });
        }
        if (underShadowRef.current) {
          gsap.set(underShadowRef.current, { opacity: 0 });
        }
        if (stringsRef.current) {
          gsap.set(stringsRef.current, { opacity: 1, y: 0 });
        }
      },
    }));

    const restTilt = reducedMotion ? -0.6 : -0.6 + pointerOffset.x * 1.0;
    const tiltY = reducedMotion ? 0 : pointerOffset.x * 2.8;
    const tiltX = reducedMotion ? 0 : pointerOffset.y * -2.0;

    const baseIdentity = flipState ? flipState.incoming : identity;
    const frontIdentity = flipState ? flipState.outgoing : identity;

    return (
      <div
        className="relative z-30 w-full max-w-[500px] select-none overflow-visible pt-4 sm:pt-5"
        style={{ perspective: '1300px' }}
      >
        {/* Overhead Brass Mounting Pins & Twin Braided Hanging Hooks */}
        <div
          ref={stringsRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-10 top-0 z-30 flex h-5 items-start justify-between px-4 sm:inset-x-14 sm:h-7 sm:px-6"
        >
          {[0, 1].map((hook) => (
            <div key={hook} className="flex flex-col items-center">
              <span className="h-2.5 w-2.5 rounded-full border border-gold-light/85 bg-gradient-to-br from-[#edd090] via-[#b8924a] to-[#63491e] shadow-[0_2px_6px_rgba(0,0,0,0.65)]" />
              <span className="h-4 w-[2px] rounded-full bg-gradient-to-b from-gold-light/90 to-gold/55 sm:h-5" />
            </div>
          ))}
        </div>

        {/* Pointer-Responsive Hanging Tilt Rig */}
        <div
          style={{
            transformOrigin: '50% -14px',
            transformStyle: 'preserve-3d',
            transform: `rotateZ(${restTilt.toFixed(2)}deg) rotateY(${tiltY.toFixed(2)}deg) rotateX(${tiltX.toFixed(2)}deg)`,
            transition: 'transform 340ms cubic-bezier(0.22, 1, 0.36, 1)',
          }}
        >
          <button
            type="button"
            disabled={disabled}
            onClick={onCardClick}
            title={
              isLastIdentity
                ? 'Discover the person behind the work'
                : 'Click card to flip to next identity'
            }
            aria-label={
              isLastIdentity
                ? `${identity.canLabel} — ${identity.cardHeadline}. Click to discover the person behind the work in About.`
                : `${identity.canLabel} — ${identity.cardHeadline}. Click to discover next identity.`
            }
            className="group relative flex w-full cursor-pointer flex-col items-center justify-center rounded-[14px] text-left transition-transform duration-300 hover:-translate-y-0.5 focus-visible:ring-2 focus-visible:ring-gold disabled:cursor-wait"
            style={{ transformStyle: 'preserve-3d' }}
          >
            {/* Subtle stacked card edge peeking at the bottom */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-1.5 -bottom-1.5 top-2 rounded-[14px] border border-gold/45 bg-[#d9c198] shadow-lg"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0.5 -bottom-0.5 top-1 rounded-[14px] border border-gold/55 bg-[#e8d5b3] shadow-md"
            />

            {/* Top-Edge Hinged Calendar Stack */}
            <div
              ref={swingRigRef}
              className="relative w-full"
              style={{ transformOrigin: '50% 0%', transformStyle: 'preserve-3d' }}
            >
              {/* BASE PAGE */}
              <div
                className={`relative z-10 w-full overflow-hidden rounded-[14px] border bg-gradient-to-br from-[#fcf6ea] via-[#f4e8d2] to-[#ead7b7] px-5 pb-4 pt-6 shadow-[0_28px_54px_-12px_rgba(0,0,0,0.84),0_12px_24px_-8px_rgba(45,10,16,0.6),inset_0_1px_0_rgba(255,255,255,0.92)] transition-all duration-300 group-hover:border-gold-light group-hover:shadow-[0_32px_62px_-12px_rgba(0,0,0,0.9),0_0_26px_rgba(215,183,120,0.28)] sm:px-8 sm:pb-6 sm:pt-7 ${
                  isLastIdentity ? 'border-gold-light ring-1 ring-gold-light/55' : 'border-gold/80'
                }`}
              >
                <CalendarCardFaceContent
                  identity={baseIdentity}
                  isLastIdentity={!flipState && isLastIdentity}
                />

                <div
                  ref={underShadowRef}
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 z-20 bg-gradient-to-b from-[#2b0b10]/45 via-[#2b0b10]/20 to-transparent opacity-0"
                />
              </div>

              {/* FLIPPING FRONT PAGE */}
              <div
                ref={flipPageRef}
                aria-hidden={Boolean(flipState)}
                className="pointer-events-none absolute inset-0 z-20 w-full"
                style={{
                  transformOrigin: '50% 0%',
                  transformStyle: 'preserve-3d',
                }}
              >
                <div
                  className="absolute inset-0 overflow-hidden rounded-[14px] border border-gold/80 bg-gradient-to-br from-[#fcf6ea] via-[#f4e8d2] to-[#ead7b7] px-5 pb-4 pt-6 shadow-[0_24px_48px_-12px_rgba(0,0,0,0.72),inset_0_1px_0_rgba(255,255,255,0.92)] transition-all duration-300 group-hover:border-gold-light sm:px-8 sm:pb-6 sm:pt-7"
                  style={{ backfaceVisibility: 'hidden' }}
                >
                  <CalendarCardFaceContent
                    identity={frontIdentity}
                    isLastIdentity={!flipState && isLastIdentity}
                  />
                </div>

                {/* Back Face visible past 90° rotation */}
                <div
                  className="absolute inset-0 flex flex-col items-center justify-between overflow-hidden rounded-[14px] border border-[#b8924a]/80 bg-gradient-to-br from-[#ecdcbe] via-[#dec69f] to-[#ccb082] px-6 py-4 shadow-[inset_0_0_32px_rgba(94,29,36,0.14)]"
                  style={{
                    backfaceVisibility: 'hidden',
                    transform: 'rotateX(180deg)',
                  }}
                >
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-2.5 rounded-[9px] border border-maroon/15"
                  />
                  <div className="relative z-10 flex w-full items-center justify-between opacity-55">
                    <span className="text-[9px] font-semibold uppercase tracking-[0.26em] text-maroon">
                      The Living Canvas
                    </span>
                    <span className="font-editorial-italic text-xs text-maroon">
                      Preksha AP
                    </span>
                  </div>
                  <div className="relative z-10 my-auto flex flex-col items-center text-center opacity-45">
                    <span className="h-px w-20 bg-maroon/40" />
                    <span className="font-display mt-2 text-xs font-semibold uppercase tracking-[0.28em] text-maroon">
                      Chapter Page
                    </span>
                    <span className="mt-2 h-px w-20 bg-maroon/40" />
                  </div>
                  <div
                    aria-hidden="true"
                    className="relative z-10 flex w-full justify-between px-8"
                  >
                    {[0, 1].map((eyelet) => (
                      <span
                        key={eyelet}
                        className="flex h-3 w-3 items-center justify-center rounded-full border border-[#8e6b2f] bg-[#2a0b10] shadow-inner ring-1 ring-gold-light/65 sm:h-3.5 sm:w-3.5"
                      >
                        <span className="h-1 w-1 rounded-full bg-gold-light/85" />
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </button>
        </div>
      </div>
    );
  },
);
