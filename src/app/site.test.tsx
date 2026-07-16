import { axe } from 'jest-axe';
import { render, screen } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import HomePage from './page';
import ContactPage from './contact/page';
import WorkPage from './work/page';
import NotFound from './not-found';
import PrivacyPage from './privacy/page';
import Navigation from '@/components/Navigation';
import manifest from './manifest';
import robots from './robots';
import sitemap from './sitemap';

const navigationMocks = vi.hoisted(() => ({
  usePathname: vi.fn(() => '/'),
}));

vi.mock('next/navigation', () => navigationMocks);

describe('site pages', () => {
  it.each([
    ['home', HomePage, "hello, I'm Alex"],
    ['work', WorkPage, 'work'],
    ['contact', ContactPage, "let's work together"],
    ['privacy', PrivacyPage, 'privacy'],
    ['not found', NotFound, 'page not found'],
  ])('renders an accessible %s page', async (_name, Page, heading) => {
    const { container } = render(<Page />);

    expect(screen.getByRole('heading', { level: 1, name: heading })).toBeInTheDocument();
    expect(await axe(container)).toHaveNoViolations();
  });

  it('uses one consistent contact email address', () => {
    render(<ContactPage />);

    expect(screen.getByRole('link', { name: 'email@byalex.gg' })).toHaveAttribute(
      'href',
      'mailto:email@byalex.gg',
    );
  });

  it('features the selected projects on the independent work page', () => {
    render(<WorkPage />);

    expect(screen.getByRole('heading', { level: 1, name: 'work' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 2, name: 'AvTLDR' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 2, name: 'Winmux' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 2, name: 'Smelted.dev' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Visit AvTLDR' })).toHaveAttribute(
      'href',
      'https://www.avtldr.news/',
    );
    expect(screen.getByRole('link', { name: 'Visit Smelted.dev' })).toHaveAttribute(
      'href',
      'https://smelted.dev/',
    );
    expect(screen.getByText('Description coming soon.')).toBeInTheDocument();
    expect(screen.queryByText(/builtbybit/i)).not.toBeInTheDocument();
    expect(screen.queryByRole('link', { name: /store/i })).not.toBeInTheDocument();
  });
});

describe('primary navigation', () => {
  beforeEach(() => {
    navigationMocks.usePathname.mockReturnValue('/');
  });

  it('marks only the current page', () => {
    const { rerender } = render(<Navigation />);

    expect(screen.getByRole('link', { name: 'home' })).toHaveAttribute('aria-current', 'page');
    expect(screen.getByRole('link', { name: 'work' })).not.toHaveAttribute('aria-current');
    expect(screen.getByRole('link', { name: 'contact' })).not.toHaveAttribute('aria-current');

    navigationMocks.usePathname.mockReturnValue('/contact');
    rerender(<Navigation />);

    expect(screen.getByRole('link', { name: 'contact' })).toHaveAttribute('aria-current', 'page');
    expect(screen.getByRole('link', { name: 'home' })).not.toHaveAttribute('aria-current');
    expect(screen.getByRole('link', { name: 'work' })).not.toHaveAttribute('aria-current');
  });
});

describe('generated discovery metadata', () => {
  it('publishes only the active, indexable pages in the sitemap', () => {
    expect(sitemap().map((entry) => entry.url)).toEqual([
      'https://byalex.gg/',
      'https://byalex.gg/contact',
      'https://byalex.gg/work',
      'https://byalex.gg/privacy',
    ]);
  });

  it('allows crawling and points robots to the sitemap', () => {
    expect(robots()).toMatchObject({
      rules: { userAgent: '*', allow: '/' },
      sitemap: 'https://byalex.gg/sitemap.xml',
    });
  });

  it('uses one consistent dark-theme web app manifest', () => {
    expect(manifest()).toMatchObject({
      name: "Alex's Portfolio",
      start_url: '/',
      background_color: '#000000',
      theme_color: '#000000',
    });
  });
});
