import Link from 'next/link';
import AnimatedContent from '@/components/AnimatedContent';
import FanCards from '@/components/FanCards';
import SectionHeading from '@/components/home/SectionHeading';
import { HIGHLIGHTS } from '@/lib/content';
import { GITHUB_URL, languageColor, type Repo } from '@/lib/github';
import { timeAgo } from '@/lib/format';

export default function Projects({ repos }: { repos: Repo[] | null }) {
  const latest = (repos ?? []).slice(0, 3).map(r => ({
    title: r.title,
    href: r.url,
    language: r.language,
    languageColor: languageColor(r.language),
    updated: timeAgo(r.pushedAt),
  }));

  return (
    <section id="projects" className="scroll-mt-24 py-16 md:py-24">
      <SectionHeading eyebrow="02 · Projects" title="Selected work.">
        Three projects I&apos;m proud of, and what I pushed to GitHub most recently.
      </SectionHeading>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2 md:gap-6">
        <AnimatedContent>
          <ol className="glass h-full divide-y divide-white/[0.07] p-2 sm:p-3">
            {HIGHLIGHTS.map((p, i) => {
              const body = (
                <>
                  <div className="flex items-baseline justify-between gap-3">
                    <h3 className="text-lg font-semibold leading-snug tracking-tight text-white">{p.name}</h3>
                    <span className="font-mono text-xs text-muted">{String(i + 1).padStart(2, '0')}</span>
                  </div>
                  <p className="mt-1.5 text-sm leading-relaxed text-gray-300">{p.description}</p>
                  <ul className="mt-3 flex flex-wrap gap-1.5">
                    {p.tech.map(t => (
                      <li key={t} className="rounded-full bg-primary-soft px-2.5 py-1 text-xs font-medium text-blue-200">
                        {t}
                      </li>
                    ))}
                  </ul>
                </>
              );
              return (
                <li key={p.name}>
                  {p.href ? (
                    <a
                      href={p.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="pressable group block rounded-2xl p-4 hover:bg-white/[0.04] sm:p-5"
                    >
                      {body}
                      <span className="mt-3 inline-block text-xs font-medium text-primary group-hover:text-blue-300">
                        View on GitHub ↗
                      </span>
                    </a>
                  ) : (
                    <div className="p-4 sm:p-5">{body}</div>
                  )}
                </li>
              );
            })}
          </ol>
        </AnimatedContent>

        <AnimatedContent delay={0.08}>
          <div className="glass flex h-full flex-col p-6 sm:p-8">
            <div className="flex items-center justify-between gap-3">
              <h3 className="eyebrow !text-accent">Latest on GitHub</h3>
              <span className="inline-flex items-center gap-1.5 text-xs text-muted">
                <span className="size-1.5 rounded-full bg-emerald" aria-hidden="true" />
                Live
              </span>
            </div>

            {latest.length ? (
              <>
                <FanCards cards={latest} />
                <p className="text-center text-xs text-muted">
                  <span className="hidden sm:inline">Hover the stack, click a card to open it.</span>
                  <span className="sm:hidden">Tap a card to lift it, tap again to open it.</span>
                </p>
              </>
            ) : (
              <p className="my-auto py-16 text-center text-sm text-gray-300">
                GitHub isn&apos;t answering right now.{' '}
                <a className="text-primary underline-offset-4 hover:underline" href={GITHUB_URL}>
                  See my repositories on GitHub ↗
                </a>
              </p>
            )}
          </div>
        </AnimatedContent>
      </div>

      <AnimatedContent className="mt-6 flex flex-wrap items-center gap-3">
        <Link
          href="/projects"
          className="pressable rounded-full bg-primary px-6 py-3 text-sm font-semibold text-white hover:bg-blue-400"
        >
          {repos ? `See all ${repos.length} projects` : 'See all projects'} →
        </Link>
        <a
          href={GITHUB_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="pressable glass !rounded-full px-6 py-3 text-sm font-semibold text-white hover:bg-white/10"
        >
          GitHub profile ↗
        </a>
      </AnimatedContent>
    </section>
  );
}
