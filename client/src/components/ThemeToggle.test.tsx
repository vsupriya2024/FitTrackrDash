import { describe, it, expect, beforeEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import ThemeToggle from './ThemeToggle';

describe('ThemeToggle', () => {
  beforeEach(() => {
    localStorage.clear();
    document.documentElement.classList.remove('dark');
  });

  it('should render theme toggle button', () => {
    render(<ThemeToggle />);
    const button = screen.getByTestId('button-theme-toggle');
    expect(button).toBeInTheDocument();
  });

  it('should toggle theme when clicked', async () => {
    const user = userEvent.setup();
    render(<ThemeToggle />);
    
    const button = screen.getByTestId('button-theme-toggle');
    
    await user.click(button);
    
    expect(localStorage.getItem('theme')).toBe('dark');
    expect(document.documentElement.classList.contains('dark')).toBe(true);
  });

  it('should toggle back to light theme', async () => {
    const user = userEvent.setup();
    localStorage.setItem('theme', 'dark');
    document.documentElement.classList.add('dark');
    
    render(<ThemeToggle />);
    
    const button = screen.getByTestId('button-theme-toggle');
    await user.click(button);
    
    expect(localStorage.getItem('theme')).toBe('light');
    expect(document.documentElement.classList.contains('dark')).toBe(false);
  });
});
