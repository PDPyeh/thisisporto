'use client';

// Parallax Ticket, rebuilt in React from Motion Studies' parallax-ticket.
// The ticket tilts toward the cursor; each layer moves by its own depth so the art, the sun
// and the title separate in space, and a glare follows the cursor. Click (or Enter/Space) flips
// it on a spring with a little overshoot to show a real QR code on the back. Untouched, it floats
// gently so the depth reads even without a cursor.

import { useEffect, useMemo, useRef } from 'react';
import qrcode from 'qrcode-generator';
import { S, step, clamp, register, SPRINGS, TICKET, prefersReducedMotion } from '@/lib/spring';
import './ParallaxTicket.css';

type Detail = { label: string; value: string };

type Props = {
  titleLines: string[];
  meta: string;
  number: string;
  qrValue: string;
  qrLabel: string;
  details: Detail[];
  ariaLabel: string;
};

function QrCode({ value, label }: { value: string; label: string }) {
  const { path, size } = useMemo(() => {
    const qr = qrcode(0, 'M');
    qr.addData(value);
    qr.make();
    const n = qr.getModuleCount();
    let d = '';
    for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) if (qr.isDark(y, x)) d += `M${x} ${y}h1v1h-1z`;
    return { path: d, size: n };
  }, [value]);
  return (
    <svg viewBox={`0 0 ${size} ${size}`} shapeRendering="crispEdges" role="img" aria-label={label}>
      <path d={path} fill="#0b1120" />
    </svg>
  );
}

// A small pixel sun: cells inside a circle, drawn as one path.
const SUN = (() => {
  const n = 12;
  const r = n / 2;
  let d = '';
  for (let y = 0; y < n; y++)
    for (let x = 0; x < n; x++) if ((x + 0.5 - r) ** 2 + (y + 0.5 - r) ** 2 <= r * r) d += `M${x} ${y}h1v1h-1z`;
  return { d, n };
})();

export default function ParallaxTicket({ titleLines, meta, number, qrValue, qrLabel, details, ariaLabel }: Props) {
  const stageRef = useRef<HTMLDivElement>(null);
  const ticketRef = useRef<HTMLDivElement>(null);
  const glareRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const stage = stageRef.current!;
    const ticket = ticketRef.current!;
    const glare = glareRef.current!;
    const layers = [...ticket.querySelectorAll<HTMLElement>('[data-depth]')].map(el => ({
      el,
      depth: parseFloat(el.dataset.depth!),
    }));
    const reduce = prefersReducedMotion();

    const RX = S(0, ...SPRINGS.ticketTilt);
    const RY = S(0, ...SPRINGS.ticketTilt);
    const F = S(0, ...SPRINGS.ticketFlip);
    const G = S(0, ...SPRINGS.ticketGlare);
    const LIFT = S(1, ...SPRINGS.ticketLift);
    let hover = false,
      nx = 0,
      ny = 0,
      flipped = false,
      clock = 0,
      gx = 50,
      gy = 30;

    const onMove = (e: PointerEvent) => {
      const r = stage.getBoundingClientRect();
      nx = clamp(((e.clientX - r.left) / r.width) * 2 - 1, -1, 1);
      ny = clamp(((e.clientY - r.top) / r.height) * 2 - 1, -1, 1);
      gx = (nx + 1) * 50;
      gy = (ny + 1) * 50;
      hover = true;
    };
    const onLeave = () => (hover = false);
    const onDown = () => (LIFT.t = 0.97);
    const onUp = () => (LIFT.t = 1);
    const flip = () => {
      flipped = !flipped;
      F.t = flipped ? 180 : 0;
      LIFT.v += 1.5;
      ticket.setAttribute('aria-pressed', String(flipped));
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        flip();
      }
    };

    stage.addEventListener('pointermove', onMove);
    stage.addEventListener('pointerleave', onLeave);
    stage.addEventListener('pointerdown', onDown);
    window.addEventListener('pointerup', onUp);
    ticket.addEventListener('click', flip);
    ticket.addEventListener('keydown', onKey);

    const component = {
      frame(dt: number) {
        clock += dt;
        if (hover) {
          RX.t = -ny * TICKET.tilt;
          RY.t = nx * TICKET.tilt;
          G.t = 1;
        } else if (reduce) {
          RX.t = RY.t = 0;
          G.t = 0.25;
        } else {
          RX.t = Math.sin(clock * 0.9) * 4;
          RY.t = Math.cos(clock * 0.7) * 7;
          G.t = 0.25;
        }
        [RX, RY, F, G, LIFT].forEach(s => step(s, dt));
      },
      render() {
        ticket.style.transform = `rotateX(${RX.x}deg) rotateY(${RY.x + F.x}deg) scale(${LIFT.x})`;
        // parallax: layers slide by depth against the tilt
        const ox = RY.x / TICKET.tilt,
          oy = -RX.x / TICKET.tilt;
        layers.forEach(l => {
          l.el.style.transform = `translate(${ox * TICKET.depth * l.depth}px,${oy * TICKET.depth * l.depth}px)`;
        });
        glare.style.setProperty('--g', String(clamp(G.x, 0, 1)));
        glare.style.setProperty('--gx', (hover ? gx : 50 + ox * 30) + '%');
        glare.style.setProperty('--gy', (hover ? gy : 30 + oy * 30) + '%');
      },
    };

    // Only run the springs while the ticket is on screen.
    let unregister: (() => void) | null = null;
    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !unregister) unregister = register(component);
      else if (!entry.isIntersecting && unregister) {
        unregister();
        unregister = null;
      }
    });
    io.observe(stage);

    return () => {
      io.disconnect();
      unregister?.();
      stage.removeEventListener('pointermove', onMove);
      stage.removeEventListener('pointerleave', onLeave);
      stage.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointerup', onUp);
      ticket.removeEventListener('click', flip);
      ticket.removeEventListener('keydown', onKey);
    };
  }, []);

  return (
    <div className="pt-stage" ref={stageRef}>
      <div
        className="pt-ticket"
        ref={ticketRef}
        role="button"
        tabIndex={0}
        aria-pressed="false"
        aria-label={ariaLabel}
      >
        <div className="pt-side pt-front">
          <div className="pt-layer pt-bg" data-depth=".25" />
          <div className="pt-layer pt-sun" data-depth=".55">
            <svg viewBox={`0 0 ${SUN.n} ${SUN.n}`} shapeRendering="crispEdges" aria-hidden="true">
              <path d={SUN.d} fill="#facc15" />
            </svg>
          </div>
          <div className="pt-shade" />
          <div className="pt-layer pt-text" data-depth=".9">
            <span className="pt-chip">Visitor pass</span>
            <div className="pt-title">
              {titleLines.map(l => (
                <span key={l}>{l}</span>
              ))}
            </div>
            <div className="pt-meta">
              <span>{meta}</span>
              <b>{number}</b>
            </div>
          </div>
          <div className="pt-glare" ref={glareRef} />
        </div>
        <div className="pt-side pt-back">
          <div className="pt-qr">
            <QrCode value={qrValue} label={qrLabel} />
          </div>
          <div className="pt-details">
            {details.map(d => (
              <div key={d.label}>
                {d.label}
                <b>{d.value}</b>
              </div>
            ))}
          </div>
          <span className="pt-hint">Tap to flip back</span>
        </div>
      </div>
    </div>
  );
}
