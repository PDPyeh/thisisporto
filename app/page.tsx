import Hero from '@/components/home/Hero';
import About from '@/components/home/About';
import Projects from '@/components/home/Projects';
import Contact from '@/components/home/Contact';
import { getRepos } from '@/lib/github';

export const revalidate = 3600;

export default async function Home() {
  const repos = await getRepos();
  const repoCount = repos?.length ?? null;

  return (
    <main className="mx-auto max-w-6xl px-5 sm:px-8">
      <Hero repoCount={repoCount} />
      <About />
      <Projects repos={repos} />
      <Contact repoCount={repoCount} />
    </main>
  );
}
