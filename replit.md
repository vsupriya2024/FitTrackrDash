# Fitness Dashboard

## Overview

A modern fitness tracking web application that enables users to monitor workout activities, body metrics, and progress over time. The application provides interactive data visualizations, trend analysis, and comprehensive workout logging capabilities. Built as a full-stack TypeScript application with a React frontend and Express backend.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework & Build System**
- React 18 with TypeScript for type-safe component development
- Vite as the build tool and development server for fast hot module replacement
- Client-side routing managed by Wouter (lightweight alternative to React Router)

**State Management & Data Fetching**
- TanStack Query (React Query) handles server state, caching, and data synchronization
- Custom query client configured with specific behaviors for API requests
- No global state management library needed; component-level state with React hooks

**UI Component System**
- Shadcn UI component library (Radix UI primitives) for accessible, customizable components
- Tailwind CSS for utility-first styling with custom design tokens
- Design system follows Material Design principles with custom CSS variables for theming
- Dark mode support via class-based theme switching stored in localStorage

**Data Visualization**
- Recharts library for rendering line and bar charts (weight trends, workout duration)
- Responsive chart containers that adapt to different screen sizes

**Design Rationale**
- Separation of concerns: UI components are modular and reusable
- Type safety throughout with shared schema types between frontend and backend
- Component composition over inheritance for flexibility
- Accessibility-first approach using Radix UI primitives

### Backend Architecture

**Server Framework**
- Express.js with TypeScript for the REST API
- Request validation using Zod schemas shared between client and server
- Middleware for JSON parsing, URL encoding, and request logging

**Data Layer**
- Currently uses in-memory storage implementation (`MemStorage` class)
- Storage interface (`IStorage`) designed for easy swap to PostgreSQL
- Drizzle ORM configured and ready for PostgreSQL integration (schema defined, migrations configured)
- Database schema includes `workouts` and `stats` tables with proper relationships

**API Design**
- RESTful endpoints following standard HTTP conventions:
  - GET `/api/workouts` - List all workouts
  - GET `/api/workouts/:id` - Get single workout
  - POST `/api/workouts` - Create workout
  - DELETE `/api/workouts/:id` - Delete workout
  - GET `/api/stats` - List all statistics
  - POST `/api/stats` - Create statistic entry
  - GET `/api/dashboard-stats` - Aggregated dashboard metrics with trends
- Consistent error handling with appropriate HTTP status codes
- Request/response logging middleware for debugging

**Data Validation Strategy**
- Shared Zod schemas in `/shared/schema.ts` ensure consistent validation
- Type inference from Drizzle schemas provides compile-time safety
- Insert schemas omit auto-generated fields (id, createdAt)

**Rationale for Current Approach**
- In-memory storage allows rapid prototyping and testing without database setup
- Interface-based storage abstraction means switching to PostgreSQL requires minimal code changes
- Drizzle ORM chosen for type-safe queries and excellent TypeScript support
- Zod validation prevents invalid data from reaching storage layer

### Testing Infrastructure

**Test Framework**
- Vitest for unit and integration testing (Vite-native, fast execution)
- React Testing Library for component testing following best practices
- Jest DOM matchers for convenient assertions
- Coverage reporting with v8 provider

**Test Organization**
- Component tests co-located with source files (`.test.tsx` suffix)
- Utility function tests in dedicated test files
- Shared test setup in `client/src/test/setup.ts`
- Coverage thresholds configured (30% lines, 25% functions/branches)

**Mocking Strategy**
- ResizeObserver mocked globally for chart components
- Query client mocking for testing data-dependent components
- Fetch API mocked for API integration tests

## External Dependencies

### Database
- **PostgreSQL** (via Neon serverless driver)
  - Configured in `drizzle.config.ts` with connection via `DATABASE_URL`
  - Schema migrations in `/migrations` directory
  - Not currently connected; using in-memory storage as interim solution

### Third-Party Services & APIs
- **Google Fonts CDN** - Inter and Roboto Mono font families
- No external API integrations for workout/fitness data (all data user-generated)

### UI Component Libraries
- **Radix UI** - Headless component primitives for accessibility
  - Multiple components: Dialog, Dropdown, Select, Toast, Sidebar, etc.
  - Provides keyboard navigation, focus management, ARIA attributes
  
- **Recharts** - Charting library built on D3
  - Used for line charts (weight trends) and bar charts (workout duration)
  - Responsive containers with custom theming

### Development Tools
- **Replit-specific plugins** - Cartographer, dev banner, runtime error overlay
- **TypeScript** - Type checking across entire application
- **ESBuild** - Production bundling for server code
- **Drizzle Kit** - Database migration tool

### Styling & Icons
- **Tailwind CSS** - Utility-first CSS framework with custom configuration
- **Lucide React** - Icon library for consistent iconography
- **class-variance-authority** - Type-safe variant styling for components
- **tailwind-merge** & **clsx** - Conditional class composition utilities

### Form Handling
- **React Hook Form** - Form state management with validation
- **@hookform/resolvers** - Integration with Zod schema validation