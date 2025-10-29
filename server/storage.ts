import { type Workout, type InsertWorkout, type Stat, type InsertStat } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  getAllWorkouts(): Promise<Workout[]>;
  getWorkout(id: string): Promise<Workout | undefined>;
  createWorkout(workout: InsertWorkout): Promise<Workout>;
  deleteWorkout(id: string): Promise<boolean>;
  
  getAllStats(): Promise<Stat[]>;
  getStat(id: string): Promise<Stat | undefined>;
  getStatsByDateRange(startDate: string, endDate: string): Promise<Stat[]>;
  createStat(stat: InsertStat): Promise<Stat>;
}

export class MemStorage implements IStorage {
  private workouts: Map<string, Workout>;
  private stats: Map<string, Stat>;

  constructor() {
    this.workouts = new Map();
    this.stats = new Map();
    this.seedData();
  }

  private seedData() {
    const now = new Date();
    
    const mockWorkouts: Workout[] = [
      {
        id: randomUUID(),
        type: 'running',
        duration: 45,
        calories: 420,
        date: new Date(now.getTime() - 1 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
        notes: 'Morning run',
        createdAt: new Date(now.getTime() - 1 * 24 * 60 * 60 * 1000),
      },
      {
        id: randomUUID(),
        type: 'strength',
        duration: 60,
        calories: 350,
        date: new Date(now.getTime() - 2 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
        notes: null,
        createdAt: new Date(now.getTime() - 2 * 24 * 60 * 60 * 1000),
      },
      {
        id: randomUUID(),
        type: 'yoga',
        duration: 30,
        calories: 150,
        date: new Date(now.getTime() - 3 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
        notes: null,
        createdAt: new Date(now.getTime() - 3 * 24 * 60 * 60 * 1000),
      },
      {
        id: randomUUID(),
        type: 'cycling',
        duration: 75,
        calories: 580,
        date: new Date(now.getTime() - 4 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
        notes: 'Outdoor ride',
        createdAt: new Date(now.getTime() - 4 * 24 * 60 * 60 * 1000),
      },
      {
        id: randomUUID(),
        type: 'hiit',
        duration: 30,
        calories: 320,
        date: new Date(now.getTime() - 5 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
        notes: null,
        createdAt: new Date(now.getTime() - 5 * 24 * 60 * 60 * 1000),
      },
    ];

    mockWorkouts.forEach(workout => {
      this.workouts.set(workout.id, workout);
    });

    for (let i = 6; i >= 0; i--) {
      const date = new Date(now.getTime() - i * 24 * 60 * 60 * 1000);
      const stat: Stat = {
        id: randomUUID(),
        weight: (74.2 - (i * 0.25)).toFixed(2),
        steps: Math.floor(7000 + Math.random() * 3000),
        date: date.toISOString().split('T')[0],
        createdAt: date,
      };
      this.stats.set(stat.id, stat);
    }
  }

  async getAllWorkouts(): Promise<Workout[]> {
    return Array.from(this.workouts.values()).sort((a, b) => 
      new Date(b.date).getTime() - new Date(a.date).getTime()
    );
  }

  async getWorkout(id: string): Promise<Workout | undefined> {
    return this.workouts.get(id);
  }

  async createWorkout(insertWorkout: InsertWorkout): Promise<Workout> {
    const id = randomUUID();
    const workout: Workout = { 
      ...insertWorkout,
      notes: insertWorkout.notes ?? null,
      id,
      createdAt: new Date()
    };
    this.workouts.set(id, workout);
    return workout;
  }

  async deleteWorkout(id: string): Promise<boolean> {
    return this.workouts.delete(id);
  }

  async getAllStats(): Promise<Stat[]> {
    return Array.from(this.stats.values()).sort((a, b) => 
      new Date(a.date).getTime() - new Date(b.date).getTime()
    );
  }

  async getStat(id: string): Promise<Stat | undefined> {
    return this.stats.get(id);
  }

  async getStatsByDateRange(startDate: string, endDate: string): Promise<Stat[]> {
    const start = new Date(startDate).getTime();
    const end = new Date(endDate).getTime();
    
    return Array.from(this.stats.values())
      .filter(stat => {
        const statDate = new Date(stat.date).getTime();
        return statDate >= start && statDate <= end;
      })
      .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
  }

  async createStat(insertStat: InsertStat): Promise<Stat> {
    const id = randomUUID();
    const stat: Stat = { 
      ...insertStat,
      weight: insertStat.weight ?? null,
      steps: insertStat.steps ?? null,
      id,
      createdAt: new Date()
    };
    this.stats.set(id, stat);
    return stat;
  }
}

export const storage = new MemStorage();
