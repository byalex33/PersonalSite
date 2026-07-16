import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Privacy',
  description: 'How byalex.gg handles analytics and contact information.',
  alternates: {
    canonical: '/privacy',
  },
  openGraph: {
    url: '/privacy',
    title: 'Privacy | byalex.gg',
    description: 'How byalex.gg handles analytics and contact information.',
  },
  twitter: {
    card: 'summary',
    title: 'Privacy | byalex.gg',
    description: 'How byalex.gg handles analytics and contact information.',
  },
};

export default function PrivacyPage() {
  return (
    <section className="page prose" aria-labelledby="privacy-title">
      <p className="eyebrow">Your privacy</p>
      <h1 id="privacy-title">privacy</h1>

      <p>
        This website uses Swetrix to understand aggregate visits and improve the site. Analytics are configured to respect your browser&apos;s Do Not Track preference.
      </p>
      <p>
        The site does not ask you to create an account or submit personal information through a web form. If you contact me by email or through another platform, that service&apos;s privacy terms apply to your message.
      </p>
      <p>
        Questions about this notice can be sent to <a href="mailto:email@byalex.gg">email@byalex.gg</a>.
      </p>
    </section>
  );
}
