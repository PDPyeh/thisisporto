import AnimatedContent from '@/components/AnimatedContent';
import ParallaxTicket from '@/components/ParallaxTicket';
import SectionHeading from '@/components/home/SectionHeading';
import { PROFILE } from '@/lib/content';
import { FaEnvelope, FaGithub, FaLinkedin, FaXTwitter } from 'react-icons/fa6';

const LINKS = [
  { label: 'Email', handle: PROFILE.email, href: `mailto:${PROFILE.email}`, icon: FaEnvelope, color: '#3b82f6' },
  { label: 'GitHub', handle: '@PDPyeh', href: PROFILE.links.github, icon: FaGithub, color: '#f3f4f6' },
  { label: 'LinkedIn', handle: 'pradipa-y', href: PROFILE.links.linkedin, icon: FaLinkedin, color: '#0a66c2' },
  { label: 'X', handle: '@hosseii_', href: PROFILE.links.x, icon: FaXTwitter, color: '#f3f4f6' },
];

export default function Contact({ repoCount }: { repoCount: number | null }) {
  return (
    <section id="contact" className="scroll-mt-24 py-16 md:py-24">
      <SectionHeading eyebrow="03 · Contact" title="Let's build something together.">
        Have a project, an internship or a question? Send me a message. Or scan the pass for my GitHub.
      </SectionHeading>

      <div className="grid grid-cols-1 items-center gap-10 md:grid-cols-2 md:gap-6">
        <AnimatedContent distance={48} className="flex flex-col items-center gap-4">
          <ParallaxTicket
            titleLines={['PRADIPA', 'YOGANANDA']}
            meta="Yogyakarta · Open to work"
            number="No. 0103"
            qrValue={PROFILE.links.github}
            qrLabel="QR code that opens github.com/PDPyeh"
            details={[
              { label: 'Repos', value: repoCount !== null ? String(repoCount) : '90+' },
              { label: 'Since', value: '2023' },
              { label: 'Base', value: 'YK' },
            ]}
            ariaLabel="Pradipa Yogananda visitor pass. Press to flip and show a QR code to GitHub"
          />
          <p className="text-xs text-muted">Click the pass to flip it.</p>
        </AnimatedContent>

        <AnimatedContent delay={0.08}>
          <ul className="glass divide-y divide-white/[0.07] p-2">
            {LINKS.map(({ label, handle, href, icon: Icon, color }) => {
              const external = !href.startsWith('mailto:');
              return (
                <li key={label}>
                  <a
                    href={href}
                    {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                    className="pressable group flex items-center gap-4 rounded-2xl p-4 hover:bg-white/[0.05]"
                  >
                    <span
                      className="grid size-11 flex-none place-items-center rounded-xl bg-white/[0.07] text-lg ring-1 ring-white/10"
                      style={{ color }}
                      aria-hidden="true"
                    >
                      <Icon />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-[0.95rem] font-semibold text-white">{label}</span>
                      <span className="block truncate text-sm text-muted">{handle}</span>
                    </span>
                    <span
                      className="text-muted transition-transform duration-200 group-hover:translate-x-0.5 group-hover:text-white"
                      aria-hidden="true"
                    >
                      {external ? '↗' : '→'}
                    </span>
                  </a>
                </li>
              );
            })}
          </ul>
        </AnimatedContent>
      </div>
    </section>
  );
}
