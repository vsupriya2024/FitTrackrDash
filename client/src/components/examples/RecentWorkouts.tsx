import RecentWorkouts from '../RecentWorkouts';

const mockWorkouts = [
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

export default function RecentWorkoutsExample() {
  return (
    <div className="p-6">
      <RecentWorkouts workouts={mockWorkouts} />
    </div>
  );
}
