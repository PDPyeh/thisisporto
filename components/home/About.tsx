'use client';

import AnimatedContent from '@/components/AnimatedContent';
import LogoLoop from '@/components/LogoLoop';
import SectionHeading from '@/components/home/SectionHeading';
import { EDUCATION, PROFILE } from '@/lib/content';
import {
  SiReact,
  SiNextdotjs,
  SiTypescript,
  SiTailwindcss,
  SiKotlin,
  SiNodedotjs,
  SiMysql,
  SiPostgresql,
  SiAdobephotoshop,
  SiAdobeaftereffects,
  SiAdobepremierepro,
} from 'react-icons/si';

const LOGOS = [
  { node: <SiReact />, title: 'React', href: 'https://react.dev' },
  { node: <SiNextdotjs />, title: 'Next.js', href: 'https://nextjs.org' },
  { node: <SiTypescript />, title: 'TypeScript', href: 'https://www.typescriptlang.org' },
  { node: <SiTailwindcss />, title: 'Tailwind CSS', href: 'https://tailwindcss.com' },
  { node: <SiKotlin />, title: 'Kotlin', href: 'https://kotlinlang.org' },
  { node: <SiNodedotjs />, title: 'Node.js', href: 'https://nodejs.org' },
  { node: <SiMysql />, title: 'MySQL', href: 'https://www.mysql.com' },
  { node: <SiPostgresql />, title: 'PostgreSQL', href: 'https://www.postgresql.org' },
  { node: <SiAdobephotoshop />, title: 'Adobe Photoshop', href: 'https://www.adobe.com/products/photoshop.html' },
  { node: <SiAdobeaftereffects />, title: 'Adobe After Effects', href: 'https://www.adobe.com/products/aftereffects.html' },
  { node: <SiAdobepremierepro />, title: 'Adobe Premiere Pro', href: 'https://www.adobe.com/products/premiere.html' },
];

const SKILL_GROUPS = [
  { label: 'Build', items: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Kotlin', 'Node.js', 'MySQL', 'PostgreSQL'] },
  { label: 'Create', items: ['Photoshop', 'After Effects', 'Premiere Pro'] },
];

const FACTS = [
  { label: 'Based in', value: PROFILE.location },
  { label: 'Focus', value: 'Full-stack web and Android' },
  { label: 'Status', value: 'Open to internships and projects' },
];

export default function About() {
  return (
    <section id="about" className="scroll-mt-24 py-16 md:py-24">
      <SectionHeading eyebrow="01 · About" title="Clean code, careful interfaces.">
        I&apos;m a full-stack developer who likes the whole path, from the database to the last pixel. Most of my
        work is JavaScript, TypeScript and Kotlin, and I edit video and graphics on the side.
      </SectionHeading>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-5 md:gap-6">
        <AnimatedContent className="md:col-span-3">
          <div className="glass h-full p-6 sm:p-8">
            <dl className="grid gap-5 sm:grid-cols-3">
              {FACTS.map(f => (
                <div key={f.label}>
                  <dt className="text-xs font-medium uppercase tracking-wider text-muted">{f.label}</dt>
                  <dd className="mt-1.5 text-[0.95rem] font-medium leading-snug text-white">{f.value}</dd>
                </div>
              ))}
            </dl>

            <div className="my-6 h-px bg-line sm:my-8" />

            <h3 className="eyebrow mb-4 !text-accent">Education</h3>
            <ol className="space-y-4">
              {EDUCATION.map(e => (
                <li key={e.title} className="relative pl-5">
                  <span className="absolute left-0 top-2 size-2 rounded-[2px] bg-accent" aria-hidden="true" />
                  <p className="text-lg font-semibold leading-snug tracking-tight text-white">{e.title}</p>
                  <p className="mt-0.5 text-sm text-gray-300">
                    {e.place} <span className="text-muted">· {e.years}</span>
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{e.description}</p>
                </li>
              ))}
            </ol>
          </div>
        </AnimatedContent>

        <AnimatedContent delay={0.08} className="md:col-span-2">
          <div className="glass relative flex h-full flex-col overflow-hidden p-6 sm:p-8">
            <h3 className="eyebrow mb-5">Toolbox</h3>
            <div
              className="-mx-6 overflow-hidden sm:-mx-8"
              style={{
                maskImage: 'linear-gradient(90deg, transparent, #000 14%, #000 86%, transparent)',
                WebkitMaskImage: 'linear-gradient(90deg, transparent, #000 14%, #000 86%, transparent)',
              }}
            >
              <LogoLoop logos={LOGOS} speed={60} direction="left" logoHeight={36} gap={32} hoverSpeed={0} scaleOnHover ariaLabel="Tools I use" />
            </div>

            <div className="mt-6 space-y-5 pb-16">
              {SKILL_GROUPS.map(g => (
                <div key={g.label}>
                  <p className="mb-2 text-xs font-medium uppercase tracking-wider text-muted">{g.label}</p>
                  <ul className="flex flex-wrap gap-1.5">
                    {g.items.map(i => (
                      <li key={i} className="rounded-full bg-white/[0.07] px-2.5 py-1 text-xs font-medium text-gray-200 ring-1 ring-white/10">
                        {i}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            <div
              className="absolute -bottom-5 -right-5 flex size-28 rotate-[-12deg] items-center justify-center rounded-full bg-accent text-center shadow-[0_10px_30px_-10px_rgba(250,204,21,0.6)] sm:size-32"
            >
              <span className="px-4 font-pixel text-[0.5rem] leading-[1.6] text-black sm:text-[0.55rem]">
                Passion is my drive
              </span>
            </div>
          </div>
        </AnimatedContent>
      </div>
    </section>
  );
}
