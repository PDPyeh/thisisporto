import ProfileCard from '@/components/ProfileCard';
import AnimatedContent from '@/components/AnimatedContent';
import { PROFILE } from '@/lib/content';

export default function Hero({ repoCount }: { repoCount: number | null }) {
  return (
    <section
      id="home"
      className="grid min-h-[100svh] scroll-mt-24 grid-cols-1 items-center gap-12 pb-16 pt-28 md:grid-cols-[1.05fr_0.95fr] md:gap-8 md:pt-32"
    >
      <div>
        <AnimatedContent>
          <p className="mb-6 inline-flex items-center gap-2 rounded-full bg-emerald/10 px-3 py-1.5 text-xs font-medium text-emerald-300 ring-1 ring-emerald/25">
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald opacity-60 motion-reduce:hidden" />
              <span className="relative inline-flex size-2 rounded-full bg-emerald" />
            </span>
            Open to opportunities
          </p>
        </AnimatedContent>

        <AnimatedContent delay={0.06}>
          <p className="eyebrow mb-4">
            {PROFILE.role} · Yogyakarta
          </p>
          <h1 className="font-pixel text-[clamp(1.5rem,5vw,3.1rem)] leading-[1.3] text-white">
            Pradipa
            <br />
            <span className="text-primary">Yogananda</span>
          </h1>
        </AnimatedContent>

        <AnimatedContent delay={0.12}>
          <p className="mt-6 max-w-md text-pretty text-lg leading-relaxed text-gray-300">
            I build web and Android apps with React, Next.js and Kotlin, and I care about how they feel to use.
            Information Technology student at Universitas Muhammadiyah Yogyakarta.
          </p>
        </AnimatedContent>

        <AnimatedContent delay={0.18} className="mt-8 flex flex-wrap items-center gap-3">
          <a
            href="#projects"
            className="pressable rounded-full bg-primary px-6 py-3 text-sm font-semibold text-white shadow-[0_8px_30px_-8px_rgba(59,130,246,0.7)] hover:bg-blue-400"
          >
            See my projects
          </a>
          <a
            href="#contact"
            className="pressable glass !rounded-full px-6 py-3 text-sm font-semibold text-white hover:bg-white/10"
          >
            Get in touch
          </a>
        </AnimatedContent>

        {repoCount !== null && (
          <AnimatedContent delay={0.24}>
            <a
              href={PROFILE.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-white"
            >
              <span className="font-pixel text-[0.7rem] text-accent">{repoCount}</span>
              public repositories on GitHub
              <span aria-hidden="true">↗</span>
            </a>
          </AnimatedContent>
        )}
      </div>

      <AnimatedContent delay={0.1} distance={48} className="flex justify-center md:justify-end">
        <ProfileCard
          avatarUrl="/photos/myfoto.webp"
          name="PRADIPA YOGANANDA"
          title="Software Engineer"
          enableTilt
          enableMobileTilt
          priority
          behindGlowEnabled
          behindGlowColor="rgba(59, 130, 246, 0.55)"
          innerGradient="linear-gradient(145deg, rgba(30, 58, 138, 0.65) 0%, rgba(59, 130, 246, 0.35) 50%, rgba(147, 51, 234, 0.35) 100%)"
        />
      </AnimatedContent>
    </section>
  );
}
