import { describe, it, expect, vi } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import { QueryClientProvider } from '@tanstack/react-query';
import { queryClient } from '@/lib/queryClient';
import Dashboard from './Dashboard';

vi.mock('@/lib/queryClient', async () => {
  const actual = await vi.importActual('@/lib/queryClient');
  return {
    ...actual,
    queryClient: actual.queryClient,
  };
});

const wrapper = ({ children }: { children: React.ReactNode }) => (
  <QueryClientProvider client={queryClient}>
    {children}
  </QueryClientProvider>
);

describe('Dashboard', () => {
  it('should render loading state initially', () => {
    render(<Dashboard />, { wrapper });
    
    expect(screen.getByText('Loading dashboard...')).toBeInTheDocument();
  });

  it('should render dashboard title', async () => {
    global.fetch = vi.fn()
      .mockResolvedValueOnce({
        ok: true,
        json: async () => [],
      } as Response)
      .mockResolvedValueOnce({
        ok: true,
        json: async () => [],
      } as Response)
      .mockResolvedValueOnce({
        ok: true,
        json: async () => ({
          weight: { value: 70, trend: { value: 2, isPositive: false } },
          workouts: { value: 10, trend: { value: 5, isPositive: true } },
          calories: { value: 2000, trend: { value: 3, isPositive: true } },
          steps: { value: 8000 },
        }),
      } as Response);

    render(<Dashboard />, { wrapper });

    await waitFor(() => {
      expect(screen.getByTestId('text-page-title')).toHaveTextContent('Dashboard');
    });
  });
});
