import AnimatedContent from '@/components/AnimatedContent';

type Props = { eyebrow: string; title: string; children?: React.ReactNode; className?: string };

export default function SectionHeading({ eyebrow, title, children, className = '' }: Props) {
  return (
    <AnimatedContent className={`mb-8 max-w-2xl md:mb-12 ${className}`}>
      <p className="eyebrow mb-3">{eyebrow}</p>
      <h2 className="text-balance text-3xl font-semibold leading-[1.1] tracking-[-0.025em] text-white sm:text-4xl md:text-5xl">
        {title}
      </h2>
      {children && <div className="mt-4 text-pretty text-base leading-relaxed text-gray-300 sm:text-lg">{children}</div>}
    </AnimatedContent>
  );
}
