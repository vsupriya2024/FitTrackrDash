import { useMemo } from "react";
import { useQuery } from "@tanstack/react-query";
import StatCard from "@/components/StatCard";
import WorkoutChart from "@/components/WorkoutChart";
import RecentWorkouts from "@/components/RecentWorkouts";
import AddWorkoutDialog from "@/components/AddWorkoutDialog";
import { Activity, Flame, Footprints, Scale } from "lucide-react";
import type { Workout, Stat } from "@shared/schema";

interface DashboardStats {
  weight: { value: number; trend: { value: number; isPositive: boolean } };
  workouts: { value: number; trend: { value: number; isPositive: boolean } };
  calories: { value: number; trend: { value: number; isPositive: boolean } };
  steps: { value: number };
}

export default function Dashboard() {
  const { data: workouts = [], isLoading: workoutsLoading } = useQuery<Workout[]>({
    queryKey: ['/api/workouts'],
  });

  const { data: stats = [], isLoading: statsLoading } = useQuery<Stat[]>({
    queryKey: ['/api/stats'],
  });

  const { data: dashboardStats, isLoading: dashboardStatsLoading } = useQuery<DashboardStats>({
    queryKey: ['/api/dashboard-stats'],
  });

  const weightData = useMemo(() => {
    return stats.slice(-7).map(stat => ({
      name: new Date(stat.date).toLocaleDateString('en-US', { weekday: 'short' }),
      value: parseFloat(stat.weight || '0')
    }));
  }, [stats]);

  const workoutDurationData = useMemo(() => {
    const last7Days = Array.from({ length: 7 }, (_, i) => {
      const date = new Date();
      date.setDate(date.getDate() - (6 - i));
      return date.toISOString().split('T')[0];
    });

    return last7Days.map(date => {
      const dayWorkouts = workouts.filter(w => w.date === date);
      const totalDuration = dayWorkouts.reduce((sum, w) => sum + w.duration, 0);
      return {
        name: new Date(date).toLocaleDateString('en-US', { weekday: 'short' }),
        value: totalDuration
      };
    });
  }, [workouts]);

  const recentWorkouts = useMemo(() => {
    return workouts.slice(0, 5);
  }, [workouts]);

  const isLoading = workoutsLoading || statsLoading || dashboardStatsLoading;

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-full">
        <div className="text-muted-foreground">Loading dashboard...</div>
      </div>
    );
  }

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
          value={dashboardStats?.weight.value || 0}
          unit="kg"
          icon={Scale}
          trend={dashboardStats?.weight.trend}
          iconColor="text-chart-1"
        />
        <StatCard
          title="Workouts"
          value={dashboardStats?.workouts.value || 0}
          unit="this week"
          icon={Activity}
          trend={dashboardStats?.workouts.trend}
          iconColor="text-chart-2"
        />
        <StatCard
          title="Calories"
          value={dashboardStats?.calories.value.toLocaleString() || '0'}
          unit="avg/day"
          icon={Flame}
          trend={dashboardStats?.calories.trend}
          iconColor="text-chart-4"
        />
        <StatCard
          title="Steps"
          value={dashboardStats?.steps.value.toLocaleString() || '0'}
          unit="today"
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
          data={workoutDurationData}
          type="bar"
          dataKey="value"
          color="hsl(var(--chart-2))"
        />
      </div>

      {recentWorkouts.length > 0 && <RecentWorkouts workouts={recentWorkouts} />}
    </div>
  );
}
