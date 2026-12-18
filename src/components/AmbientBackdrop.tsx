import {useEffect, useRef} from 'react';
import gsap from 'gsap';

export function AmbientBackdrop() {
  const redOrbTopRef = useRef<HTMLDivElement>(null);
  const redOrbBottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      if (redOrbTopRef.current) {
        gsap.to(redOrbTopRef.current, {
          x: 42,
          y: 28,
          scale: 1.06,
          duration: 14,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        });
      }
      if (redOrbBottomRef.current) {
        gsap.to(redOrbBottomRef.current, {
          x: -36,
          y: -24,
          scale: 1.08,
          duration: 18,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        });
      }
    });

    return () => mm.revert();
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#0b0b0b]"
    >
      {/* Subtle dark crimson ambient lighting */}
      <div
        ref={redOrbTopRef}
        className="absolute -top-40 right-[8%] h-[540px] w-[540px] rounded-full opacity-55 blur-[140px] will-change-transform"
        style={{
          background:
            'radial-gradient(circle, rgba(153, 27, 27, 0.24) 0%, rgba(127, 29, 29, 0.08) 45%, rgba(11, 11, 11, 0) 75%)',
        }}
      />
      <div
        ref={redOrbBottomRef}
        className="absolute -bottom-48 left-[14%] h-[480px] w-[480px] rounded-full opacity-45 blur-[150px] will-change-transform"
        style={{
          background:
            'radial-gradient(circle, rgba(127, 29, 29, 0.2) 0%, rgba(69, 10, 10, 0.07) 50%, rgba(11, 11, 11, 0) 78%)',
        }}
      />

      {/* Restrained vignette for editorial contrast */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse at 50% 45%, transparent 45%, rgba(5, 5, 5, 0.65) 100%)',
        }}
      />
    </div>
  );
}
