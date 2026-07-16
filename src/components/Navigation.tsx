'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

const links = [
  { href: '/', label: 'home' },
  { href: '/work', label: 'work' },
  { href: '/contact', label: 'contact' },
];

export default function Navigation() {
  const pathname = usePathname();

  return (
    <nav aria-label="Primary navigation">
      {links.map(({ href, label }) => {
        const current = pathname === href;

        return (
          <Link key={href} href={href} aria-current={current ? 'page' : undefined}>
            {label}
          </Link>
        );
      })}
    </nav>
  );
}
