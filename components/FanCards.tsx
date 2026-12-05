'use client';

// Fan Cards, rebuilt in React from Motion Studies' fan-cards.
// One fan spring spreads the stack (offset + rotation around the bottom edge); each card has its
// own lift and scale spring for hover. It fans and browses by itself until the pointer comes in.
// Here each card is a GitHub repo: hover lifts it, click opens it. On touch, the first tap
// lifts a card and the second opens it.

import { useEffect, useRef } from 'react';
import { S, step, after, cancel, register, SPRINGS, prefersReducedMotion } from '@/lib/spring';
import './FanCards.css';

export type FanCard = {
  title: string;
  href: string;
  language: string | null;
  languageColor: string;
  updated: string;
};

export default function FanCards({ cards }: { cards: FanCard[] }) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const fanRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLAnchorElement | null)[]>([]);

  useEffect(() => {
    const wrap = wrapRef.current!;
    const fan = fanRef.current!;
    const reduce = prefersReducedMotion();
    const cs = cardRefs.current
      .filter((el): el is HTMLAnchorElement => !!el)
      .map((el, i) => ({ el, i, lift: S(0, ...SPRINGS.fanLift), sc: S(1, ...SPRINGS.fanScale) }));
    const f = S(0, ...SPRINGS.fanSpread);
    let hot = -1,
      clock = 0,
      userUntil = 0,
      inside = false,
      pointerType = 'mouse',
      room = wrap.clientWidth;

    function setHot(i: number) {
      hot = i;
      cs.forEach(c => {
        c.lift.t = c.i === hot ? -22 : 0;
        c.sc.t = c.i === hot ? 1.06 : 1;
        c.el.style.zIndex = String(c.i === hot ? 5 : c.i === 1 ? 3 : 2);
      });
    }
    setHot(-1);
    if (reduce) f.x = f.t = 1; // no autoplay: show the hand open and still

    const offs: (() => void)[] = [];
    const on = <K extends keyof HTMLElementEventMap>(el: HTMLElement, type: K, fn: (e: HTMLElementEventMap[K]) => void) => {
      el.addEventListener(type, fn);
      offs.push(() => el.removeEventListener(type, fn));
    };

    on(fan, 'pointerenter', e => {
      if (e.pointerType !== 'mouse') return;
      inside = true;
      userUntil = Infinity;
      f.t = 1;
    });
    on(fan, 'pointerleave', e => {
      if (e.pointerType !== 'mouse') return;
      inside = false;
      userUntil = clock + 2;
      if (!reduce) f.t = 0;
      setHot(-1);
    });
    on(fan, 'focusin', e => {
      const i = cs.findIndex(c => c.el === e.target);
      userUntil = Infinity;
      f.t = 1;
      if (i > -1) setHot(i);
    });
    on(fan, 'focusout', e => {
      if (fan.contains(e.relatedTarget as Node | null)) return;
      userUntil = clock + 2;
      if (!reduce) f.t = 0;
      setHot(-1);
    });
    cs.forEach(c => {
      on(c.el, 'pointerenter', e => {
        if (inside && e.pointerType === 'mouse') setHot(c.i);
      });
      on(c.el, 'pointerdown', e => {
        pointerType = e.pointerType;
      });
      on(c.el, 'click', e => {
        if (pointerType !== 'mouse' && hot !== c.i) {
          // first tap on touch: fan out and lift this card instead of leaving the page
          e.preventDefault();
          userUntil = clock + 6;
          f.t = 1;
          setHot(c.i);
          return;
        }
        c.lift.v = -260;
      });
    });

    const SEQ = [() => (f.t = 1), () => setHot(0), () => setHot(1), () => setHot(2), () => setHot(-1), () => (f.t = 0)];
    let n = 0;
    let timer: ReturnType<typeof after> | null = null;
    const auto = () => {
      if (clock >= userUntil) SEQ[n++ % SEQ.length]();
      timer = after(n % SEQ.length === 0 ? 1.4 : 0.75, auto);
    };
    if (!reduce) auto();

    const ro = new ResizeObserver(() => (room = wrap.clientWidth));
    ro.observe(wrap);

    const component = {
      frame(dt: number) {
        clock += dt;
        step(f, dt);
        cs.forEach(c => {
          step(c.lift, dt);
          step(c.sc, dt);
        });
      },
      render() {
        // the open fan is about 380px wide; shrink the hand in narrow columns, grow it a little in wide ones
        fan.style.transform = `scale(${Math.min(1.3, (room - 24) / 380).toFixed(4)})`;
        const spread = 78;
        cs.forEach(c => {
          const d = c.i - 1,
            x = d * (6 + f.x * (spread - 6)),
            r = d * (3 + f.x * 9);
          const y = Math.abs(d) * f.x * 12 + c.lift.x;
          c.el.style.transform = `translate(${x.toFixed(2)}px,${y.toFixed(2)}px) rotate(${r.toFixed(3)}deg) scale(${c.sc.x.toFixed(4)})`;
        });
      },
    };

    let unregister: (() => void) | null = null;
    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !unregister) unregister = register(component);
      else if (!entry.isIntersecting && unregister) {
        unregister();
        unregister = null;
      }
    });
    io.observe(wrap);

    return () => {
      io.disconnect();
      ro.disconnect();
      unregister?.();
      cancel(timer);
      offs.forEach(off => off());
    };
  }, [cards.length]);

  return (
    <div className="fc-wrap" ref={wrapRef}>
      <div className="fc-fan" ref={fanRef} role="list" aria-label="Latest repositories on GitHub">
        {cards.slice(0, 3).map((card, i) => (
          <a
            key={card.href}
            ref={el => {
              cardRefs.current[i] = el;
            }}
            href={card.href}
            target="_blank"
            rel="noopener noreferrer"
            role="listitem"
            className="fc-card"
            data-i={i}
            aria-label={`${card.title}, ${card.language ?? 'repository'}, updated ${card.updated}. Opens on GitHub.`}
          >
            <div className="fc-art" data-art={i} />
            <p className="fc-n">{String(i + 1).padStart(2, '0')}</p>
            <p className="fc-t">{card.title}</p>
            <p className="fc-lang">
              <span style={{ background: card.languageColor }} />
              {card.language ?? 'Code'}
            </p>
            <p className="fc-updated" suppressHydrationWarning>
              {card.updated}
            </p>
          </a>
        ))}
      </div>
    </div>
  );
}
