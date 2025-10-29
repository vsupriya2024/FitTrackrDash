# Fitness Dashboard

A modern web application for tracking fitness statistics, workouts, and progress over time. Built with React, TypeScript, and Express.js.

## Features

- **Dashboard Overview**: View key fitness metrics including weight, workouts, calories, and steps
- **Interactive Charts**: Visualize weight trends and workout duration with Recharts
- **Workout Logging**: Add and track workouts with type, duration, calories, and notes
- **Trend Analysis**: See week-over-week progress with percentage changes
- **Dark Mode**: Toggle between light and dark themes
- **Responsive Design**: Works seamlessly across desktop, tablet, and mobile devices

## Tech Stack

### Frontend
- React 18 with TypeScript
- Vite for fast development and builds
- TanStack Query for data fetching and state management
- Wouter for client-side routing
- Recharts for data visualization
- Tailwind CSS for styling
- Shadcn UI component library
- Lucide React for icons

### Backend
- Express.js with TypeScript
- In-memory storage (easily replaceable with PostgreSQL)
- Zod for request validation
- RESTful API design

### Testing
- Vitest for unit and integration tests
- React Testing Library for component tests
- Coverage reporting with v8

## Getting Started

### Installation

```bash
npm install
```

### Development

Start the development server:

```bash
npm run dev
```

The application will be available at `http://localhost:5000`

### Testing

Run tests:

```bash
npm test
```

Run tests with UI:

```bash
npm run test:ui
```

Generate coverage report:

```bash
npm run test:coverage
```

## Project Structure

```
├── client/               # Frontend application
│   ├── src/
│   │   ├── components/  # Reusable React components
│   │   ├── pages/       # Page components
│   │   ├── lib/         # Utility functions and configurations
│   │   ├── hooks/       # Custom React hooks
│   │   ├── utils/       # Helper functions
│   │   └── test/        # Test setup and utilities
├── server/              # Backend application
│   ├── routes.ts        # API route definitions
│   ├── storage.ts       # Data storage interface and implementation
│   └── index.ts         # Server entry point
├── shared/              # Shared code between frontend and backend
│   └── schema.ts        # Data models and validation schemas
└── vitest.config.ts     # Test configuration
```

## API Endpoints

### Workouts
- `GET /api/workouts` - Get all workouts
- `GET /api/workouts/:id` - Get a specific workout
- `POST /api/workouts` - Create a new workout
- `DELETE /api/workouts/:id` - Delete a workout

### Stats
- `GET /api/stats` - Get all stats
- `GET /api/stats/:id` - Get a specific stat
- `POST /api/stats` - Create a new stat
- `GET /api/stats?startDate=...&endDate=...` - Get stats within a date range

### Dashboard
- `GET /api/dashboard-stats` - Get calculated dashboard statistics including trends

## Data Models

### Workout
```typescript
{
  id: string;
  type: string;
  duration: number;
  calories: number;
  date: string;
  notes?: string;
  createdAt: Date;
}
```

### Stat
```typescript
{
  id: string;
  weight?: string;
  steps?: number;
  date: string;
  createdAt: Date;
}
```

## Testing Strategy

The project includes comprehensive unit tests for:
- Utility functions (calculations, formatting, date handling)
- React components (StatCard, ThemeToggle, RecentWorkouts)
- Data validation schemas
- Page components with React Query integration

Coverage thresholds are configured to ensure code quality.

## Future Enhancements

- PostgreSQL database integration
- User authentication and multi-user support
- Goal setting and achievement tracking
- Workout history timeline
- Data export functionality (CSV, JSON)
- Advanced filtering and search
- Workout categories and custom tags
- Social features and workout sharing

## License

MIT
