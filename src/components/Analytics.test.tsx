import { render, waitFor } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import Analytics from './Analytics';

const analyticsMocks = vi.hoisted(() => ({
  init: vi.fn(),
  stop: vi.fn(),
  trackViews: vi.fn(),
}));

vi.mock('swetrix', () => ({
  init: analyticsMocks.init,
  trackViews: analyticsMocks.trackViews,
}));

describe('Analytics', () => {
  beforeEach(() => {
    analyticsMocks.init.mockClear();
    analyticsMocks.stop.mockClear();
    analyticsMocks.trackViews.mockReset();
    analyticsMocks.trackViews.mockResolvedValue({ stop: analyticsMocks.stop });
  });

  it('initialises privacy-aware analytics before tracking the first page view', async () => {
    const { unmount } = render(<Analytics />);

    await waitFor(() => expect(analyticsMocks.trackViews).toHaveBeenCalledOnce());

    expect(analyticsMocks.init).toHaveBeenCalledWith(
      'S4A5tyYNbCb8',
      { respectDNT: true },
    );
    expect(analyticsMocks.init.mock.invocationCallOrder[0]).toBeLessThan(
      analyticsMocks.trackViews.mock.invocationCallOrder[0],
    );

    unmount();
    expect(analyticsMocks.stop).toHaveBeenCalledOnce();
  });
});
