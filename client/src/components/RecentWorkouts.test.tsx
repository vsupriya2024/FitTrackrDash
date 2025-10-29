import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import RecentWorkouts from './RecentWorkouts';

describe('RecentWorkouts', () => {
  const mockWorkouts = [
    {
      id: '1',
      type: 'running',
      duration: 45,
      calories: 420,
      date: '2024-01-15',
    },
    {
      id: '2',
      type: 'cycling',
      duration: 60,
      calories: 500,
      date: '2024-01-14',
    },
  ];

  it('should render workout list', () => {
    render(<RecentWorkouts workouts={mockWorkouts} />);
    
    expect(screen.getByText('Recent Workouts')).toBeInTheDocument();
    expect(screen.getByTestId('badge-workout-count')).toHaveTextContent('2 workouts');
  });

  it('should display workout details', () => {
    render(<RecentWorkouts workouts={mockWorkouts} />);
    
    const runningBadge = screen.getByText((content, element) => {
      return element?.tagName.toLowerCase() === 'span' && content === 'running';
    });
    expect(runningBadge).toBeInTheDocument();
    expect(screen.getByText('45 min')).toBeInTheDocument();
    expect(screen.getByText('420 cal')).toBeInTheDocument();
  });

  it('should render each workout item', () => {
    render(<RecentWorkouts workouts={mockWorkouts} />);
    
    expect(screen.getByTestId('workout-item-1')).toBeInTheDocument();
    expect(screen.getByTestId('workout-item-2')).toBeInTheDocument();
  });
});
