import { describe, it, expect } from 'vitest';
import { insertWorkoutSchema, insertStatSchema } from './schema';

describe('Schema validation', () => {
  describe('insertWorkoutSchema', () => {
    it('should validate valid workout data', () => {
      const validWorkout = {
        type: 'running',
        duration: 45,
        calories: 300,
        date: '2024-01-15',
        notes: 'Morning run',
      };

      const result = insertWorkoutSchema.safeParse(validWorkout);
      expect(result.success).toBe(true);
    });

    it('should validate workout without notes', () => {
      const workout = {
        type: 'cycling',
        duration: 60,
        calories: 400,
        date: '2024-01-15',
      };

      const result = insertWorkoutSchema.safeParse(workout);
      expect(result.success).toBe(true);
    });

    it('should reject invalid workout data', () => {
      const invalidWorkout = {
        type: 'running',
        // missing required fields
      };

      const result = insertWorkoutSchema.safeParse(invalidWorkout);
      expect(result.success).toBe(false);
    });
  });

  describe('insertStatSchema', () => {
    it('should validate valid stat data', () => {
      const validStat = {
        weight: '72.5',
        steps: 8000,
        date: '2024-01-15',
      };

      const result = insertStatSchema.safeParse(validStat);
      expect(result.success).toBe(true);
    });

    it('should validate stat with only weight', () => {
      const stat = {
        weight: '70.0',
        date: '2024-01-15',
      };

      const result = insertStatSchema.safeParse(stat);
      expect(result.success).toBe(true);
    });

    it('should validate stat with only steps', () => {
      const stat = {
        steps: 10000,
        date: '2024-01-15',
      };

      const result = insertStatSchema.safeParse(stat);
      expect(result.success).toBe(true);
    });
  });
});
