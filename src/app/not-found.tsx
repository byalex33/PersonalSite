import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Page Not Found',
  robots: {
    index: false,
    follow: false,
  },
  alternates: {
    canonical: null,
  },
};

export default function NotFound() {
  return (
    <section className="page not-found" aria-labelledby="not-found-title">
      <p className="eyebrow">404</p>
      <h1 id="not-found-title">page not found</h1>
      <p className="lead">The page you were looking for has moved or does not exist.</p>
      <Link className="text-button" href="/">Return home</Link>
    </section>
  );
}
