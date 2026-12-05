'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { S, step, register, SPRINGS, prefersReducedMotion } from '@/lib/spring';

const ITEMS = [
  { id: 'home', label: 'home', color: '#3b82f6' },
  { id: 'about', label: 'about', color: '#10b981' },
  { id: 'projects', label: 'projects', color: '#f59e0b' },
  { id: 'contact', label: 'contact', color: '#8b5cf6' },
] as const;

type Id = (typeof ITEMS)[number]['id'];

/** Which home-page section is in the middle of the viewport. */
function useActiveSection(enabled: boolean) {
  const [active, setActive] = useState<Id>('home');
  useEffect(() => {
    if (!enabled) return;
    const io = new IntersectionObserver(
      entries => {
        for (const e of entries) if (e.isIntersecting) setActive(e.target.id as Id);
      },
      { rootMargin: '-45% 0px -50% 0px' }
    );
    ITEMS.forEach(i => {
      const el = document.getElementById(i.id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, [enabled]);
  return [active, setActive] as const;
}

export default function NavBar() {
  const pathname = usePathname();
  const onHome = pathname === '/';
  const [section, setSection] = useActiveSection(onHome);
  const active: Id | null = onHome ? section : pathname.startsWith('/projects') ? 'projects' : null;
  const [hovered, setHovered] = useState<Id | null>(null);
  const shown = hovered ?? active;

  const listRef = useRef<HTMLUListElement>(null);
  const pillRef = useRef<HTMLDivElement>(null);
  const linkRefs = useRef<Partial<Record<Id, HTMLAnchorElement | null>>>({});
  const edges = useRef({ L: S(0, ...SPRINGS.navLead), R: S(0, ...SPRINGS.navLead), placed: false });

  // Stretchy highlight: the edge facing the move leads, the other trails behind and makes the stretch.
  useLayoutEffect(() => {
    const pill = pillRef.current;
    const el = shown ? linkRefs.current[shown] : null;
    if (!pill) return;
    if (!el) {
      pill.style.opacity = '0';
      return;
    }
    const { L, R } = edges.current;
    const left = el.offsetLeft;
    const right = left + el.offsetWidth;
    pill.style.opacity = '1';
    pill.style.backgroundColor = ITEMS.find(i => i.id === shown)!.color;

    if (!edges.current.placed || prefersReducedMotion()) {
      L.x = L.t = left;
      R.x = R.t = right;
      L.v = R.v = 0;
      edges.current.placed = true;
      pill.style.transform = `translateX(${left}px)`;
      pill.style.width = `${right - left}px`;
      return;
    }
    const movingRight = left > L.t;
    const [lead, trail] = [SPRINGS.navLead, SPRINGS.navTrail];
    [L.k, L.c] = movingRight ? trail : lead;
    [R.k, R.c] = movingRight ? lead : trail;
    L.t = left;
    R.t = right;

    let settled = 0;
    const unregister = register({
      frame(dt) {
        step(L, dt);
        step(R, dt);
      },
      render() {
        pill.style.transform = `translateX(${L.x}px)`;
        pill.style.width = `${Math.max(0, R.x - L.x)}px`;
        const still = Math.abs(L.x - L.t) + Math.abs(R.x - R.t) + Math.abs(L.v) + Math.abs(R.v) < 0.05;
        settled = still ? settled + 1 : 0;
        if (settled > 2) unregister();
      },
    });
    return unregister;
  }, [shown]);

  // Keep the pill on its item when fonts load or the window resizes.
  useEffect(() => {
    const list = listRef.current;
    if (!list) return;
    const ro = new ResizeObserver(() => {
      const el = shown ? linkRefs.current[shown] : null;
      const pill = pillRef.current;
      if (!el || !pill) return;
      const { L, R } = edges.current;
      L.x = L.t = el.offsetLeft;
      R.x = R.t = el.offsetLeft + el.offsetWidth;
      edges.current.placed = true;
      pill.style.transform = `translateX(${L.x}px)`;
      pill.style.width = `${R.x - L.x}px`;
    });
    ro.observe(list);
    return () => ro.disconnect();
  }, [shown]);

  const onLinkClick = (id: Id) => (e: React.MouseEvent) => {
    if (!onHome) return; // let Next navigate to /#id
    const target = document.getElementById(id);
    if (!target) return;
    e.preventDefault();
    target.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
    history.replaceState(null, '', id === 'home' ? '/' : `#${id}`);
    setSection(id);
  };

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-6 sm:pt-4">
      <nav
        aria-label="Main navigation"
        className="glass pointer-events-auto mx-auto flex max-w-6xl items-center justify-between gap-3 !rounded-full py-1.5 pl-2 pr-1.5 sm:pl-5"
      >
        <Link
          href="/"
          onClick={onLinkClick('home')}
          className="pressable hidden items-baseline rounded-full px-2 py-2 font-pixel text-[0.7rem] sm:flex"
          aria-label="Pradipa Yogananda, home"
        >
          <span className="text-primary">#about</span>
          <span className="text-foreground">me</span>
          <span className="ml-0.5 font-sans text-xs text-muted">®</span>
        </Link>

        <div className="relative w-full sm:w-auto" onPointerLeave={() => setHovered(null)}>
          <div
            ref={pillRef}
            aria-hidden="true"
            className="absolute left-0 top-0 h-full rounded-full opacity-0 transition-[background-color] duration-300"
          />
          <ul ref={listRef} className="flex items-center justify-between sm:justify-end">
          {ITEMS.map(item => {
            const isActive = active === item.id;
            return (
              <li key={item.id}>
                <Link
                  ref={el => {
                    linkRefs.current[item.id] = el;
                  }}
                  href={item.id === 'home' ? '/' : `/#${item.id}`}
                  onClick={onLinkClick(item.id)}
                  onPointerEnter={e => e.pointerType === 'mouse' && setHovered(item.id)}
                  onFocus={() => setHovered(item.id)}
                  onBlur={() => setHovered(null)}
                  aria-current={isActive ? (onHome ? 'location' : 'page') : undefined}
                  className={`pressable relative block rounded-full px-3 py-2.5 text-[0.8rem] font-medium tracking-tight sm:px-4 sm:text-sm ${
                    shown === item.id ? 'text-white' : 'text-gray-300 hover:text-white'
                  }`}
                >
                  {item.label}
                </Link>
              </li>
            );
          })}
          </ul>
        </div>
      </nav>
    </header>
  );
}
