// Public GitHub data for the portfolio. Fetched on the server and cached for an hour,
// so the site stays well under GitHub's 60 requests/hour limit for unauthenticated calls.
// Set GITHUB_TOKEN in the environment to raise that limit (no scopes needed).

export const GITHUB_USER = 'PDPyeh';
export const GITHUB_URL = `https://github.com/${GITHUB_USER}`;
const REVALIDATE_SECONDS = 3600;

export type Repo = {
  name: string;
  title: string;
  url: string;
  description: string | null;
  language: string | null;
  stars: number;
  homepage: string | null;
  pushedAt: string;
  createdAt: string;
};

type ApiRepo = {
  name: string;
  html_url: string;
  description: string | null;
  language: string | null;
  stargazers_count: number;
  homepage: string | null;
  pushed_at: string;
  created_at: string;
  fork: boolean;
  archived: boolean;
};

/** "103_WeatherApi" -> "Weather Api", "SpendMat-DailySpendingChecker" -> "SpendMat Daily Spending Checker". */
export function prettyRepoName(name: string) {
  const words = name
    .replace(/([a-z])([A-Z])/g, '$1 $2')
    .split(/[-_\s]+/)
    // drop student-ID tokens such as 103, 0103 and 20230140103
    .filter(w => w && !/^(0?103|20230140103)$/.test(w))
    .map(w => w[0].toUpperCase() + w.slice(1));
  const title = words.join(' ').trim();
  return title || name;
}

export async function getRepos(): Promise<Repo[] | null> {
  const headers: HeadersInit = { Accept: 'application/vnd.github+json', 'X-GitHub-Api-Version': '2022-11-28' };
  if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;

  try {
    const data: ApiRepo[] = [];
    // 100 per page is GitHub's maximum; follow pages until a short one (capped at 5 pages).
    for (let page = 1; page <= 5; page++) {
      const res = await fetch(
        `https://api.github.com/users/${GITHUB_USER}/repos?per_page=100&sort=pushed&page=${page}`,
        { headers, next: { revalidate: REVALIDATE_SECONDS } }
      );
      if (!res.ok) return data.length ? mapRepos(data) : null;
      const batch = (await res.json()) as ApiRepo[];
      data.push(...batch);
      if (batch.length < 100) break;
    }
    return mapRepos(data);
  } catch {
    return null;
  }
}

function mapRepos(data: ApiRepo[]): Repo[] {
  return data
      .filter(r => !r.fork && !r.archived)
      .map(r => ({
        name: r.name,
        title: prettyRepoName(r.name),
        url: r.html_url,
        description: r.description,
        language: r.language,
        stars: r.stargazers_count,
        homepage: r.homepage || null,
        pushedAt: r.pushed_at,
        createdAt: r.created_at,
      }))
      .sort((a, b) => b.pushedAt.localeCompare(a.pushedAt));
}

// Colours from GitHub's linguist palette, so a language looks the same here as on GitHub.
const LANGUAGE_COLORS: Record<string, string> = {
  JavaScript: '#f1e05a',
  TypeScript: '#3178c6',
  Kotlin: '#a97bff',
  Java: '#b07219',
  'C++': '#f34b7d',
  'C#': '#178600',
  Python: '#3572a5',
  PHP: '#4f5d95',
  HTML: '#e34c26',
  CSS: '#663399',
  Blade: '#f7523f',
};

export const languageColor = (lang: string | null) => (lang && LANGUAGE_COLORS[lang]) || '#9ca3af';
