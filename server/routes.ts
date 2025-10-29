import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertWorkoutSchema, insertStatSchema } from "@shared/schema";

export async function registerRoutes(app: Express): Promise<Server> {
  app.get("/api/workouts", async (_req, res) => {
    try {
      const workouts = await storage.getAllWorkouts();
      res.json(workouts);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch workouts" });
    }
  });

  app.get("/api/workouts/:id", async (req, res) => {
    try {
      const workout = await storage.getWorkout(req.params.id);
      if (!workout) {
        return res.status(404).json({ message: "Workout not found" });
      }
      res.json(workout);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch workout" });
    }
  });

  app.post("/api/workouts", async (req, res) => {
    try {
      const validated = insertWorkoutSchema.parse(req.body);
      const workout = await storage.createWorkout(validated);
      res.status(201).json(workout);
    } catch (error) {
      if (error instanceof Error && error.name === 'ZodError') {
        return res.status(400).json({ message: "Invalid workout data", error });
      }
      res.status(500).json({ message: "Failed to create workout" });
    }
  });

  app.delete("/api/workouts/:id", async (req, res) => {
    try {
      const deleted = await storage.deleteWorkout(req.params.id);
      if (!deleted) {
        return res.status(404).json({ message: "Workout not found" });
      }
      res.status(204).send();
    } catch (error) {
      res.status(500).json({ message: "Failed to delete workout" });
    }
  });

  app.get("/api/stats", async (req, res) => {
    try {
      const { startDate, endDate } = req.query;
      
      if (startDate && endDate) {
        const stats = await storage.getStatsByDateRange(
          startDate as string, 
          endDate as string
        );
        return res.json(stats);
      }
      
      const stats = await storage.getAllStats();
      res.json(stats);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch stats" });
    }
  });

  app.get("/api/stats/:id", async (req, res) => {
    try {
      const stat = await storage.getStat(req.params.id);
      if (!stat) {
        return res.status(404).json({ message: "Stat not found" });
      }
      res.json(stat);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch stat" });
    }
  });

  app.post("/api/stats", async (req, res) => {
    try {
      const validated = insertStatSchema.parse(req.body);
      const stat = await storage.createStat(validated);
      res.status(201).json(stat);
    } catch (error) {
      if (error instanceof Error && error.name === 'ZodError') {
        return res.status(400).json({ message: "Invalid stat data", error });
      }
      res.status(500).json({ message: "Failed to create stat" });
    }
  });

  app.get("/api/dashboard-stats", async (_req, res) => {
    try {
      const workouts = await storage.getAllWorkouts();
      const stats = await storage.getAllStats();
      
      const now = new Date();
      const sevenDaysAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
      const fourteenDaysAgo = new Date(now.getTime() - 14 * 24 * 60 * 60 * 1000);
      
      const thisWeekWorkouts = workouts.filter(w => 
        new Date(w.date) >= sevenDaysAgo
      );
      const lastWeekWorkouts = workouts.filter(w => 
        new Date(w.date) >= fourteenDaysAgo && new Date(w.date) < sevenDaysAgo
      );
      
      const latestWeight = stats.length > 0 ? parseFloat(stats[stats.length - 1].weight || '0') : 0;
      const previousWeight = stats.length > 1 ? parseFloat(stats[stats.length - 2].weight || '0') : latestWeight;
      const weightChange = previousWeight > 0 ? ((latestWeight - previousWeight) / previousWeight * 100) : 0;
      
      const thisWeekCalories = thisWeekWorkouts.reduce((sum, w) => sum + w.calories, 0);
      const lastWeekCalories = lastWeekWorkouts.reduce((sum, w) => sum + w.calories, 0);
      const avgCalories = thisWeekWorkouts.length > 0 ? Math.round(thisWeekCalories / thisWeekWorkouts.length) : 0;
      const caloriesChange = lastWeekCalories > 0 ? ((thisWeekCalories - lastWeekCalories) / lastWeekCalories * 100) : 0;
      
      const todaySteps = stats.length > 0 ? stats[stats.length - 1].steps : 0;
      
      const workoutChange = lastWeekWorkouts.length > 0 
        ? ((thisWeekWorkouts.length - lastWeekWorkouts.length) / lastWeekWorkouts.length * 100) 
        : 0;

      res.json({
        weight: {
          value: latestWeight,
          trend: {
            value: Math.abs(parseFloat(weightChange.toFixed(1))),
            isPositive: weightChange < 0
          }
        },
        workouts: {
          value: thisWeekWorkouts.length,
          trend: {
            value: Math.abs(parseFloat(workoutChange.toFixed(1))),
            isPositive: workoutChange > 0
          }
        },
        calories: {
          value: avgCalories,
          trend: {
            value: Math.abs(parseFloat(caloriesChange.toFixed(1))),
            isPositive: caloriesChange > 0
          }
        },
        steps: {
          value: todaySteps
        }
      });
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch dashboard stats" });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
