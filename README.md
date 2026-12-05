# PradipasPorto

Personal portfolio of Pradipa Yogananda, built with Next.js 16, React 19 and Tailwind CSS 4.

## Run it

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## What's where

| Path | What it is |
| --- | --- |
| `app/page.tsx` | Home: hero, about, projects and contact sections (`components/home/`) |
| `app/projects/page.tsx` | Every public GitHub repo, with language filters and search (`components/projects/RepoExplorer.tsx`) |
| `components/SharedLayout.tsx` | WebGL pixel background, cursor trail, nav bar and footer |
| `components/NavBar.tsx` | Glass nav with a stretchy spring highlight that follows the section you're reading |
| `components/FanCards.tsx` | Fan Cards: the three latest repos fan out on hover |
| `components/ParallaxTicket.tsx` | Parallax Ticket: the contact pass that tilts in 3D and flips to a QR code |
| `lib/spring.ts` | Small spring engine shared by the animated components (one rAF loop) |
| `lib/github.ts` | Fetches public repos from GitHub, cached for an hour |
| `lib/content.ts` | Hand-written content: profile links, highlighted projects, education |

## GitHub data

Repos come from the public GitHub API and are cached for an hour (ISR), which stays far below the
60 requests/hour unauthenticated limit. To raise the limit, set `GITHUB_TOKEN` (a token with no scopes is enough)
in `.env.local` or in your Vercel project settings.

## Motion

Fan Cards and Parallax Ticket are React rebuilds of Motion Studies components and keep their spring values
(stiffness and damping) exactly. With "reduce motion" turned on in the OS, springs settle without overshoot,
autoplay and idle floating stop, and the background stays still.
