import StatCard from '../StatCard';
import { Activity, Flame, Footprints, Scale } from 'lucide-react';

export default function StatCardExample() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 p-6">
      <StatCard
        title="Weight"
        value={72.5}
        unit="kg"
        icon={Scale}
        trend={{ value: 2.3, isPositive: false }}
        iconColor="text-chart-1"
      />
      <StatCard
        title="Workouts"
        value={12}
        unit="this week"
        icon={Activity}
        trend={{ value: 15, isPositive: true }}
        iconColor="text-chart-2"
      />
      <StatCard
        title="Calories"
        value="2,450"
        unit="avg/day"
        icon={Flame}
        trend={{ value: 5, isPositive: true }}
        iconColor="text-chart-4"
      />
      <StatCard
        title="Steps"
        value="8,432"
        unit="today"
        icon={Footprints}
        iconColor="text-chart-3"
      />
    </div>
  );
}
