'use client';

import React from 'react';
import dynamic from 'next/dynamic';
import NavBar from '@/components/NavBar';

// The WebGL backgrounds (three.js) load after the page itself, so text and cards appear first.
const PixelBlast = dynamic(() => import('@/components/PixelBlast'), { ssr: false });
const PixelTrail = dynamic(() => import('@/components/PixelTrail'), { ssr: false });
import { useMediaQuery } from '@/lib/useMediaQuery';

export default function SharedLayout({ children }: { children: React.ReactNode }) {
  const reduceMotion = useMediaQuery('(prefers-reduced-motion: reduce)');
  // The cursor trail only makes sense with a mouse; skip its WebGL canvas on touch screens.
  const finePointer = useMediaQuery('(hover: hover) and (pointer: fine)');

  return (
    <div className="relative min-h-screen overflow-x-clip">
      <div className="pointer-events-none fixed inset-0 z-0" aria-hidden="true">
        <PixelBlast
          variant="square"
          pixelSize={4}
          color="#27187E"
          patternScale={2}
          patternDensity={1}
          pixelSizeJitter={0}
          enableRipples={!reduceMotion}
          rippleSpeed={0.4}
          rippleThickness={0.12}
          rippleIntensityScale={1.5}
          speed={reduceMotion ? 0 : 0.5}
          edgeFade={0.25}
          transparent
        />
      </div>

      {/* Soft light from the top so the content area reads as the brightest region. */}
      <div
        className="pointer-events-none fixed inset-0 z-0"
        aria-hidden="true"
        style={{
          backgroundImage:
            'radial-gradient(60rem 40rem at 50% -10%, rgba(59, 130, 246, 0.14), transparent 70%), radial-gradient(40rem 30rem at 100% 100%, rgba(139, 92, 246, 0.08), transparent 70%)',
        }}
      />

      {finePointer && !reduceMotion && (
        <div className="pointer-events-none fixed inset-0 z-[1]" aria-hidden="true">
          <PixelTrail
            gridSize={50}
            trailSize={0.1}
            maxAge={250}
            interpolate={5}
            color="#69a8e2"
            gooeyFilter={{ id: 'custom-goo-filter', strength: 2 }}
          />
        </div>
      )}

      <NavBar />

      <div className="relative z-10">{children}</div>

      <footer className="relative z-10 mx-auto max-w-6xl px-5 pb-10 pt-4 sm:px-8">
        <div className="flex flex-col items-start justify-between gap-2 border-t border-line pt-6 text-xs text-muted sm:flex-row sm:items-center">
          <p>
            <span className="font-pixel text-[0.6rem] text-foreground">#aboutme</span>
            <span className="text-muted">®</span> · Pradipa Yogananda, Yogyakarta
          </p>
          <p>Built with Next.js, three.js and a lot of springs.</p>
        </div>
      </footer>
    </div>
  );
}
