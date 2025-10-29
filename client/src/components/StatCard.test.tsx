import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import StatCard from './StatCard';
import { Activity } from 'lucide-react';

describe('StatCard', () => {
  it('should render title and value', () => {
    render(
      <StatCard
        title="Workouts"
        value={12}
        icon={Activity}
      />
    );
    
    expect(screen.getByText(/workouts/i)).toBeInTheDocument();
    expect(screen.getByText('12')).toBeInTheDocument();
  });

  it('should render unit when provided', () => {
    render(
      <StatCard
        title="Weight"
        value={72.5}
        unit="kg"
        icon={Activity}
      />
    );
    
    expect(screen.getByText('kg')).toBeInTheDocument();
  });

  it('should render positive trend', () => {
    render(
      <StatCard
        title="Workouts"
        value={12}
        icon={Activity}
        trend={{ value: 15, isPositive: true }}
      />
    );
    
    expect(screen.getByText('15%')).toBeInTheDocument();
    expect(screen.getByText('vs last week')).toBeInTheDocument();
  });

  it('should render negative trend', () => {
    render(
      <StatCard
        title="Weight"
        value={70}
        icon={Activity}
        trend={{ value: 5, isPositive: false }}
      />
    );
    
    expect(screen.getByText('5%')).toBeInTheDocument();
  });

  it('should not render trend when not provided', () => {
    render(
      <StatCard
        title="Steps"
        value={8432}
        icon={Activity}
      />
    );
    
    expect(screen.queryByText('vs last week')).not.toBeInTheDocument();
  });
});
