'use client';

import { useRef, useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

// Scroll reveal. Defaults follow a critically damped feel: things that simply appear
// slide a short way and settle without overshoot. With reduced motion it only fades.
const AnimatedContent = ({
  children,
  container,
  distance = 32,
  direction = 'vertical',
  reverse = false,
  duration = 0.9,
  ease = 'expo.out',
  initialOpacity = 0,
  animateOpacity = true,
  scale = 1,
  threshold = 0.12,
  delay = 0,
  once = true,
  disappearAfter = 0,
  disappearDuration = 0.5,
  disappearEase = 'power3.in',
  onComplete,
  onDisappearanceComplete,
  className = '',
  ...props
}) => {
  const ref = useRef(null);
  // Callbacks live in refs so a new inline function on each render does not rebuild the ScrollTrigger.
  const onCompleteRef = useRef(onComplete);
  const onDisappearRef = useRef(onDisappearanceComplete);
  useEffect(() => {
    onCompleteRef.current = onComplete;
    onDisappearRef.current = onDisappearanceComplete;
  });

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let scrollerTarget = container || null;
    if (typeof scrollerTarget === 'string') scrollerTarget = document.querySelector(scrollerTarget);

    const axis = direction === 'horizontal' ? 'x' : 'y';
    const offset = reduce ? 0 : reverse ? -distance : distance;
    const startScale = reduce ? 1 : scale;
    const startPct = (1 - threshold) * 100;

    gsap.set(el, {
      [axis]: offset,
      scale: startScale,
      opacity: animateOpacity ? initialOpacity : 1,
      visibility: 'visible'
    });

    const tl = gsap.timeline({
      paused: true,
      delay,
      onComplete: () => {
        onCompleteRef.current?.();
        if (disappearAfter > 0) {
          gsap.to(el, {
            [axis]: reduce ? 0 : reverse ? distance : -distance,
            opacity: animateOpacity ? initialOpacity : 0,
            delay: disappearAfter,
            duration: disappearDuration,
            ease: disappearEase,
            onComplete: () => onDisappearRef.current?.()
          });
        }
      }
    });

    tl.to(el, {
      [axis]: 0,
      scale: 1,
      opacity: 1,
      duration: reduce ? 0.3 : duration,
      ease: reduce ? 'none' : ease
    });

    const st = ScrollTrigger.create({
      trigger: el,
      scroller: scrollerTarget,
      start: `top ${startPct}%`,
      once,
      onEnter: () => tl.play(),
      onLeaveBack: once
        ? undefined
        : () => {
            tl.pause(0);
            gsap.set(el, { [axis]: offset, scale: startScale, opacity: animateOpacity ? initialOpacity : 1 });
          }
    });

    return () => {
      st.kill();
      tl.kill();
    };
  }, [
    container,
    distance,
    direction,
    reverse,
    duration,
    ease,
    initialOpacity,
    animateOpacity,
    scale,
    threshold,
    delay,
    once,
    disappearAfter,
    disappearDuration,
    disappearEase
  ]);

  return (
    <div ref={ref} className={className} style={{ visibility: 'hidden' }} {...props}>
      {children}
    </div>
  );
};

export default AnimatedContent;
