import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Activity, Flame, Clock } from "lucide-react";

interface Workout {
  id: string;
  type: string;
  duration: number;
  calories: number;
  date: string;
}

interface RecentWorkoutsProps {
  workouts: Workout[];
}

const workoutTypeColors: Record<string, string> = {
  running: "bg-chart-1/10 text-chart-1 border-chart-1/20",
  cycling: "bg-chart-2/10 text-chart-2 border-chart-2/20",
  strength: "bg-chart-3/10 text-chart-3 border-chart-3/20",
  yoga: "bg-chart-4/10 text-chart-4 border-chart-4/20",
  swimming: "bg-chart-5/10 text-chart-5 border-chart-5/20",
  hiit: "bg-destructive/10 text-destructive border-destructive/20",
};

export default function RecentWorkouts({ workouts }: RecentWorkoutsProps) {
  return (
    <Card className="p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-xl font-semibold">Recent Workouts</h3>
        <Badge variant="secondary" data-testid="badge-workout-count">
          {workouts.length} workouts
        </Badge>
      </div>
      <div className="space-y-3">
        {workouts.map((workout) => (
          <div
            key={workout.id}
            className="flex items-center justify-between p-4 rounded-lg border hover-elevate"
            data-testid={`workout-item-${workout.id}`}
          >
            <div className="flex items-center gap-4 flex-1">
              <div className="p-2 rounded-lg bg-muted">
                <Activity className="h-5 w-5 text-primary" />
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <span className="font-medium capitalize">{workout.type}</span>
                  <Badge 
                    variant="outline" 
                    className={workoutTypeColors[workout.type] || ""}
                  >
                    {workout.type}
                  </Badge>
                </div>
                <div className="flex items-center gap-4 text-sm text-muted-foreground">
                  <div className="flex items-center gap-1">
                    <Clock className="h-4 w-4" />
                    <span>{workout.duration} min</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Flame className="h-4 w-4" />
                    <span>{workout.calories} cal</span>
                  </div>
                </div>
              </div>
            </div>
            <div className="text-sm text-muted-foreground">
              {new Date(workout.date).toLocaleDateString('en-US', { 
                month: 'short', 
                day: 'numeric' 
              })}
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
}
