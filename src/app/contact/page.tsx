import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Contact Alex',
  description: 'Contact Alex about freelance development, collaboration, and full-stack web projects.',
  alternates: {
    canonical: '/contact',
  },
  openGraph: {
    url: '/contact',
    title: 'Contact Alex | Full-Stack Developer',
    description: 'Contact Alex about freelance development, collaboration, and full-stack web projects.',
  },
  twitter: {
    card: 'summary',
    title: 'Contact Alex | Full-Stack Developer',
    description: 'Contact Alex about freelance development, collaboration, and full-stack web projects.',
  },
};

export default function ContactPage() {
  return (
    <section className="page" aria-labelledby="contact-title">
      <p className="eyebrow">Get in touch</p>
      <h1 id="contact-title">let&apos;s work together</h1>

      <p className="lead">
        I&apos;m open to thoughtful opportunities and collaborations. Tell me what you&apos;re building, where you are in the process, and how I can help.
      </p>

      <dl className="contact-list">
        <div className="contact-item">
          <dt>Email</dt>
          <dd><a href="mailto:email@byalex.gg">email@byalex.gg</a></dd>
        </div>
      </dl>
    </section>
  );
}
