'use client';

import { useDeferredValue, useMemo, useState } from 'react';
import type { Repo } from '@/lib/github';
import './RepoExplorer.css';

type Item = Repo & { color: string; updated: string };

const PAGE = 12;

export default function RepoExplorer({ repos }: { repos: Item[] }) {
  const [language, setLanguage] = useState<string>('All');
  const [query, setQuery] = useState('');
  const [limit, setLimit] = useState(PAGE);
  const deferredQuery = useDeferredValue(query);

  const languages = useMemo(() => {
    const counts = new Map<string, { count: number; color: string }>();
    for (const r of repos) {
      const key = r.language ?? 'Other';
      const entry = counts.get(key) ?? { count: 0, color: r.color };
      entry.count++;
      counts.set(key, entry);
    }
    return [...counts.entries()].sort((a, b) => b[1].count - a[1].count);
  }, [repos]);

  const filtered = useMemo(() => {
    const q = deferredQuery.trim().toLowerCase();
    return repos.filter(
      r =>
        (language === 'All' || (r.language ?? 'Other') === language) &&
        (!q || r.name.toLowerCase().includes(q) || r.title.toLowerCase().includes(q) || r.description?.toLowerCase().includes(q))
    );
  }, [repos, language, deferredQuery]);

  const visible = filtered.slice(0, limit);
  const listKey = `${language}|${deferredQuery}`;

  const choose = (lang: string) => {
    setLanguage(lang);
    setLimit(PAGE);
  };

  return (
    <section aria-label="Repositories" className="mt-12">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="-mx-5 overflow-x-auto px-5 pb-1 sm:mx-0 sm:px-0 [scrollbar-width:none]">
          <div role="group" aria-label="Filter by language" className="flex w-max gap-1.5 sm:w-auto sm:flex-wrap">
            {[['All', { count: repos.length, color: '#f3f4f6' }] as const, ...languages].map(([lang, { count, color }]) => {
              const on = language === lang;
              return (
                <button
                  key={lang}
                  type="button"
                  aria-pressed={on}
                  onClick={() => choose(lang)}
                  className={`pressable flex items-center gap-2 rounded-full px-3.5 py-2 text-sm font-medium ring-1 ${
                    on ? 'bg-white text-gray-900 ring-white' : 'bg-white/[0.05] text-gray-200 ring-white/10 hover:bg-white/10'
                  }`}
                >
                  {lang !== 'All' && <span className="size-2 rounded-[2px]" style={{ background: color }} aria-hidden="true" />}
                  {lang}
                  <span className={`font-mono text-xs ${on ? 'text-gray-500' : 'text-muted'}`}>{count}</span>
                </button>
              );
            })}
          </div>
        </div>

        <label className="relative block lg:w-72">
          <span className="sr-only">Search repositories</span>
          <input
            type="search"
            value={query}
            onChange={e => {
              setQuery(e.target.value);
              setLimit(PAGE);
            }}
            placeholder="Search repositories"
            className="w-full rounded-full bg-white/[0.06] px-4 py-2.5 text-sm text-white ring-1 ring-white/10 placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-primary"
          />
        </label>
      </div>

      <p className="mt-6 text-sm text-muted" aria-live="polite">
        {filtered.length === repos.length
          ? `${repos.length} repositories`
          : `${filtered.length} of ${repos.length} repositories`}
      </p>

      {visible.length ? (
        <ul key={listKey} className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((r, i) => (
            <li key={r.name} className="repo-in" style={{ animationDelay: `${(i % PAGE) * 45}ms` }}>
              <article className="glass group relative flex h-full flex-col !rounded-2xl p-5 transition-[background-color,transform] duration-200 hover:bg-gray-800/80 active:scale-[0.985]">
                <h2 className="text-base font-semibold leading-snug tracking-tight text-white">
                  <a href={r.url} target="_blank" rel="noopener noreferrer" className="after:absolute after:inset-0 after:rounded-2xl focus:outline-none focus-visible:after:ring-2 focus-visible:after:ring-accent">
                    {r.title}
                  </a>
                </h2>
                <p className="mt-1 truncate font-mono text-xs text-muted">{r.name}</p>
                <p className={`mt-3 line-clamp-2 text-sm leading-relaxed ${r.description ? 'text-gray-300' : 'text-gray-500'}`}>
                  {r.description ?? 'No description yet.'}
                </p>
                <div className="mt-auto flex items-center gap-3 pt-5 text-xs text-gray-300">
                  <span className="flex items-center gap-1.5">
                    <span className="size-2 rounded-[2px]" style={{ background: r.color }} aria-hidden="true" />
                    {r.language ?? 'Other'}
                  </span>
                  {r.stars > 0 && <span aria-label={`${r.stars} stars`}>★ {r.stars}</span>}
                  <span className="text-muted" suppressHydrationWarning>
                    {r.updated}
                  </span>
                  {r.homepage && (
                    <a
                      href={r.homepage}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="relative z-10 ml-auto rounded-full bg-emerald/15 px-2.5 py-1 font-medium text-emerald-300 ring-1 ring-emerald/25 hover:bg-emerald/25"
                    >
                      Live ↗
                    </a>
                  )}
                  <span
                    className={`${r.homepage ? '' : 'ml-auto'} text-muted transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-white`}
                    aria-hidden="true"
                  >
                    ↗
                  </span>
                </div>
              </article>
            </li>
          ))}
        </ul>
      ) : (
        <p className="glass mt-4 p-8 text-center text-gray-300">No repositories match “{deferredQuery}”.</p>
      )}

      {filtered.length > limit && (
        <div className="mt-8 flex justify-center">
          <button
            type="button"
            onClick={() => setLimit(l => l + PAGE)}
            className="pressable glass !rounded-full px-6 py-3 text-sm font-semibold text-white hover:bg-white/10"
          >
            Show {Math.min(PAGE, filtered.length - limit)} more
          </button>
        </div>
      )}
    </section>
  );
}
