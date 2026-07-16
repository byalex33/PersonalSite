import type { Metadata } from 'next';
import { ArrowUpRight } from 'lucide-react';
import { GlowCard } from '@/components/ui/spotlight-card';

const projects = [
  {
    name: 'AvTLDR',
    category: 'Aviation news',
    description:
      'Daily global aviation news, distilled into the stories that matter and why they matter.',
    href: 'https://www.avtldr.news/',
    glowColor: 'pink',
  },
  {
    name: 'Winmux',
    category: 'In development',
    description: 'Description coming soon.',
    glowColor: 'purple',
  },
  {
    name: 'Smelted.dev',
    category: 'Open source',
    description: 'A React component library that anyone can contribute to.',
    href: 'https://smelted.dev/',
    glowColor: 'orange',
  },
] as const;

export const metadata: Metadata = {
  title: 'Work',
  description: 'Selected projects built by Alex.',
  alternates: {
    canonical: '/work',
  },
};

export default function WorkPage() {
  return (
    <section className="page work-page" aria-labelledby="work-title">
      <p className="eyebrow">Selected projects</p>
      <h1 id="work-title">work</h1>

      <div className="work-grid">
        {projects.map((project) => (
          <GlowCard
            key={project.name}
            className="work-card"
            customSize
            glowColor={project.glowColor}
          >
            <div className="relative z-10 flex h-full flex-col items-start justify-between">
              <div>
                <div className="mb-7 text-[0.7rem] font-bold uppercase tracking-[0.12em] text-zinc-400">
                  {project.category}
                </div>
                <h2 className="mb-2 text-[1.35rem] font-semibold leading-tight tracking-[-0.035em] text-white">
                  {project.name}
                </h2>
                <div className="text-sm leading-6 text-zinc-400">{project.description}</div>
              </div>

              {'href' in project && (
                <a
                  className="project-card-link"
                  href={project.href}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Visit {project.name}
                  <ArrowUpRight size={15} strokeWidth={1.8} aria-hidden="true" />
                </a>
              )}
            </div>
          </GlowCard>
        ))}
      </div>
    </section>
  );
}
