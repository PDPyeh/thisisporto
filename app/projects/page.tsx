import type { Metadata } from 'next';
import AnimatedContent from '@/components/AnimatedContent';
import RepoExplorer from '@/components/projects/RepoExplorer';
import { getRepos, GITHUB_URL, languageColor } from '@/lib/github';
import { timeAgo } from '@/lib/format';

export const revalidate = 3600;

export const metadata: Metadata = {
  title: 'Projects',
  description: 'Every public project Pradipa Yogananda has on GitHub, updated live.',
};

export default async function ProjectsPage() {
  const repos = await getRepos();
  const items = (repos ?? []).map(r => ({ ...r, color: languageColor(r.language), updated: timeAgo(r.pushedAt) }));
  const languages = new Set(items.map(r => r.language).filter(Boolean)).size;
  const since = items.length ? Math.min(...items.map(r => new Date(r.createdAt).getFullYear())) : null;

  return (
    <main className="mx-auto max-w-6xl px-5 pb-16 pt-28 sm:px-8 md:pt-36">
      <AnimatedContent className="max-w-2xl">
        <p className="eyebrow mb-3">Projects · Live from GitHub</p>
        <h1 className="text-balance text-4xl font-semibold leading-[1.05] tracking-[-0.03em] text-white sm:text-5xl md:text-6xl">
          Everything I&apos;ve built in public.
        </h1>
        <p className="mt-4 text-pretty text-lg leading-relaxed text-gray-300">
          Coursework, experiments and real projects, straight from{' '}
          <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer" className="text-primary underline-offset-4 hover:underline">
            github.com/PDPyeh
          </a>
          . Newest first.
        </p>
      </AnimatedContent>

      {repos ? (
        <>
          <AnimatedContent delay={0.08}>
            <dl className="mt-10 grid max-w-xl grid-cols-3 gap-3">
              {[
                { label: 'Repositories', value: items.length },
                { label: 'Languages', value: languages },
                { label: 'On GitHub since', value: since ?? '–' },
              ].map(s => (
                <div key={s.label} className="glass !rounded-2xl px-4 py-3.5">
                  <dt className="text-xs text-muted">{s.label}</dt>
                  <dd className="mt-1.5 font-pixel text-base text-white sm:text-lg">{s.value}</dd>
                </div>
              ))}
            </dl>
          </AnimatedContent>
          <RepoExplorer repos={items} />
        </>
      ) : (
        <div className="glass mt-10 p-8 text-center">
          <p className="text-gray-300">GitHub isn&apos;t answering right now, so the list can&apos;t load.</p>
          <a
            href={GITHUB_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="pressable mt-5 inline-block rounded-full bg-primary px-6 py-3 text-sm font-semibold text-white"
          >
            Open my GitHub profile ↗
          </a>
        </div>
      )}
    </main>
  );
}
