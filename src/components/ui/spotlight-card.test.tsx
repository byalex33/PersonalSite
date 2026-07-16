import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { GlowCard } from './spotlight-card';

describe('GlowCard', () => {
  it('tracks the pointer relative to the card and hides the glow after leaving', () => {
    render(
      <GlowCard glowColor="pink">
        <span>Card content</span>
      </GlowCard>,
    );

    const card = screen.getByText('Card content').parentElement as HTMLDivElement;
    expect(card.style.getPropertyValue('--base')).toBe('320');
    expect(card.style.getPropertyValue('--spread')).toBe('30');
    card.getBoundingClientRect = vi.fn(() => ({
      bottom: 520,
      height: 320,
      left: 100,
      right: 356,
      top: 200,
      width: 256,
      x: 100,
      y: 200,
      toJSON: () => ({}),
    }));

    fireEvent.pointerEnter(card, { clientX: 228, clientY: 360 });

    expect(card.style.getPropertyValue('--x')).toBe('128.00');
    expect(card.style.getPropertyValue('--y')).toBe('160.00');
    expect(card.style.getPropertyValue('--xp')).toBe('0.50');
    expect(card.style.getPropertyValue('--border-spot-opacity')).toBe('1');

    fireEvent.pointerLeave(card);

    expect(card.style.getPropertyValue('--bg-spot-opacity')).toBe('0');
    expect(card.style.getPropertyValue('--border-spot-opacity')).toBe('0');
    expect(card.style.getPropertyValue('--outer')).toBe('0');
  });
});
