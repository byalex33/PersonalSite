import type { Metadata } from 'next';
import { ArrowUpRight } from 'lucide-react';
import { GlowCard } from '@/components/ui/spotlight-card';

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
        <GlowCard glowColor="pink">
          <div className="relative z-10 flex h-full flex-col items-start justify-between">
            <div>
              <div className="mb-7 text-[0.7rem] font-bold uppercase tracking-[0.12em] text-zinc-400">
                Aviation news
              </div>
              <h2 className="mb-2 text-[1.35rem] font-semibold leading-tight tracking-[-0.035em] text-white">
                AvTLDR
              </h2>
              <div className="text-sm leading-6 text-zinc-400">
                Daily global aviation news, distilled into the stories that matter and why they matter.
              </div>
            </div>

            <a
              className="avtldr-card-link"
              href="https://www.avtldr.news/"
              target="_blank"
              rel="noopener noreferrer"
            >
              Visit AvTLDR
              <ArrowUpRight size={15} strokeWidth={1.8} aria-hidden="true" />
            </a>
          </div>
        </GlowCard>
      </div>
    </section>
  );
}
