import WorkoutChart from '../WorkoutChart';

const weightData = [
  { name: 'Mon', value: 74.2 },
  { name: 'Tue', value: 73.8 },
  { name: 'Wed', value: 73.5 },
  { name: 'Thu', value: 73.2 },
  { name: 'Fri', value: 72.9 },
  { name: 'Sat', value: 72.7 },
  { name: 'Sun', value: 72.5 },
];

const workoutData = [
  { name: 'Mon', value: 45 },
  { name: 'Tue', value: 60 },
  { name: 'Wed', value: 30 },
  { name: 'Thu', value: 75 },
  { name: 'Fri', value: 45 },
  { name: 'Sat', value: 90 },
  { name: 'Sun', value: 60 },
];

export default function WorkoutChartExample() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 p-6">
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
  );
}
