import { describe, it, expect } from 'vitest';
import {
  calculatePercentageChange,
  calculateAverage,
  formatNumber,
  getDateRange,
  filterByDateRange,
} from './statsCalculations';

describe('statsCalculations', () => {
  describe('calculatePercentageChange', () => {
    it('should calculate positive percentage change', () => {
      expect(calculatePercentageChange(120, 100)).toBe(20);
    });

    it('should calculate negative percentage change', () => {
      expect(calculatePercentageChange(80, 100)).toBe(-20);
    });

    it('should return 0 when previous is 0', () => {
      expect(calculatePercentageChange(100, 0)).toBe(0);
    });

    it('should return 0 when both values are equal', () => {
      expect(calculatePercentageChange(100, 100)).toBe(0);
    });
  });

  describe('calculateAverage', () => {
    it('should calculate average of numbers', () => {
      expect(calculateAverage([10, 20, 30])).toBe(20);
    });

    it('should return 0 for empty array', () => {
      expect(calculateAverage([])).toBe(0);
    });

    it('should handle single value', () => {
      expect(calculateAverage([42])).toBe(42);
    });

    it('should handle decimal values', () => {
      expect(calculateAverage([1.5, 2.5, 3.0])).toBeCloseTo(2.33, 1);
    });
  });

  describe('formatNumber', () => {
    it('should format whole numbers', () => {
      expect(formatNumber(1000)).toBe('1,000');
    });

    it('should format decimal numbers', () => {
      expect(formatNumber(1234.56)).toBe('1,234.6');
    });

    it('should handle zero', () => {
      expect(formatNumber(0)).toBe('0');
    });
  });

  describe('getDateRange', () => {
    it('should return correct date range', () => {
      const { start, end } = getDateRange(7);
      const diffInDays = Math.floor((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24));
      expect(diffInDays).toBe(7);
    });

    it('should return today as end date', () => {
      const { end } = getDateRange(7);
      const today = new Date();
      expect(end.toDateString()).toBe(today.toDateString());
    });
  });

  describe('filterByDateRange', () => {
    const items = [
      { date: '2024-01-01', value: 1 },
      { date: '2024-01-15', value: 2 },
      { date: '2024-01-31', value: 3 },
    ];

    it('should filter items within date range', () => {
      const start = new Date('2024-01-10');
      const end = new Date('2024-01-20');
      const filtered = filterByDateRange(items, start, end);
      expect(filtered).toHaveLength(1);
      expect(filtered[0].value).toBe(2);
    });

    it('should include items on boundary dates', () => {
      const start = new Date('2024-01-01');
      const end = new Date('2024-01-31');
      const filtered = filterByDateRange(items, start, end);
      expect(filtered).toHaveLength(3);
    });

    it('should return empty array when no items match', () => {
      const start = new Date('2024-02-01');
      const end = new Date('2024-02-28');
      const filtered = filterByDateRange(items, start, end);
      expect(filtered).toHaveLength(0);
    });
  });
});
