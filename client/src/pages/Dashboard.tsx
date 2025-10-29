import { useState } from "react";
import StatCard from "@/components/StatCard";
import WorkoutChart from "@/components/WorkoutChart";
import RecentWorkouts from "@/components/RecentWorkouts";
import AddWorkoutDialog from "@/components/AddWorkoutDialog";
import { Activity, Flame, Footprints, Scale } from "lucide-react";

export default function Dashboard() {
  //todo: remove mock functionality
  const [stats] = useState({
    weight: { value: 72.5, unit: "kg", trend: { value: 2.3, isPositive: false } },
    workouts: { value: 12, unit: "this week", trend: { value: 15, isPositive: true } },
    calories: { value: "2,450", unit: "avg/day", trend: { value: 5, isPositive: true } },
    steps: { value: "8,432", unit: "today" },
  });

  //todo: remove mock functionality
  const weightData = [
    { name: 'Mon', value: 74.2 },
    { name: 'Tue', value: 73.8 },
    { name: 'Wed', value: 73.5 },
    { name: 'Thu', value: 73.2 },
    { name: 'Fri', value: 72.9 },
    { name: 'Sat', value: 72.7 },
    { name: 'Sun', value: 72.5 },
  ];

  //todo: remove mock functionality
  const workoutData = [
    { name: 'Mon', value: 45 },
    { name: 'Tue', value: 60 },
    { name: 'Wed', value: 30 },
    { name: 'Thu', value: 75 },
    { name: 'Fri', value: 45 },
    { name: 'Sat', value: 90 },
    { name: 'Sun', value: 60 },
  ];

  //todo: remove mock functionality
  const recentWorkouts = [
    {
      id: '1',
      type: 'running',
      duration: 45,
      calories: 420,
      date: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
    },
    {
      id: '2',
      type: 'strength',
      duration: 60,
      calories: 350,
      date: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
    },
    {
      id: '3',
      type: 'yoga',
      duration: 30,
      calories: 150,
      date: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
    },
    {
      id: '4',
      type: 'cycling',
      duration: 75,
      calories: 580,
      date: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000).toISOString(),
    },
    {
      id: '5',
      type: 'hiit',
      duration: 30,
      calories: 320,
      date: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold" data-testid="text-page-title">Dashboard</h1>
          <p className="text-muted-foreground mt-1">Track your fitness journey</p>
        </div>
        <AddWorkoutDialog />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Weight"
          value={stats.weight.value}
          unit={stats.weight.unit}
          icon={Scale}
          trend={stats.weight.trend}
          iconColor="text-chart-1"
        />
        <StatCard
          title="Workouts"
          value={stats.workouts.value}
          unit={stats.workouts.unit}
          icon={Activity}
          trend={stats.workouts.trend}
          iconColor="text-chart-2"
        />
        <StatCard
          title="Calories"
          value={stats.calories.value}
          unit={stats.calories.unit}
          icon={Flame}
          trend={stats.calories.trend}
          iconColor="text-chart-4"
        />
        <StatCard
          title="Steps"
          value={stats.steps.value}
          unit={stats.steps.unit}
          icon={Footprints}
          iconColor="text-chart-3"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <WorkoutChart
          title="Weight Trend (Last 7 Days)"
          data={weightData}
          type="line"
          dataKey="value"
          color="hsl(var(--chart-1))"
        />
        <WorkoutChart
          title="Workout Duration (Minutes)"
          data={workoutData}
          type="bar"
          dataKey="value"
          color="hsl(var(--chart-2))"
        />
      </div>

      <RecentWorkouts workouts={recentWorkouts} />
    </div>
  );
}
