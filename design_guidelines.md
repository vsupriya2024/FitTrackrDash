# Fitness Dashboard - Design Guidelines

## Design Approach

**Selected Approach:** Design System with Material Design principles, drawing inspiration from modern fitness tracking apps like Strava and Apple Health.

**Rationale:** This is a data-intensive dashboard application where clarity, efficiency, and readability are paramount. Users need to quickly scan metrics, interpret trends, and input data. A systematic approach ensures consistency across complex data visualizations and interactive components.

**Core Design Principles:**
- Data clarity above visual flourish
- Scannable metric hierarchies
- Motivational but professional tone
- Responsive layouts that adapt gracefully across devices

---

## Typography

**Font Stack:** Inter (primary UI) via Google Fonts CDN + SF Mono/Roboto Mono (data/numbers)

**Hierarchy:**
- **Dashboard Title/Headers:** 2xl-3xl, font-bold (32-36px)
- **Section Headers:** xl-2xl, font-semibold (24-30px)
- **Stat Labels:** sm-base, font-medium, uppercase tracking-wide (14-16px)
- **Primary Numbers/Metrics:** 3xl-4xl, font-bold, tabular-nums (36-48px)
- **Secondary Data:** base-lg, font-normal (16-18px)
- **Chart Labels/Axes:** sm, font-medium (14px)
- **Body Text/Descriptions:** base, font-normal (16px)

**Key Principles:**
- Use tabular-nums class for all numerical data to maintain column alignment
- Maintain strong contrast between metric values and labels
- Apply consistent letter-spacing for uppercase labels (tracking-wide)

---

## Layout System

**Spacing Primitives:** Tailwind units of 2, 4, 6, 8, 12, 16 (e.g., p-4, m-8, gap-6)

**Grid Structure:**
- **Dashboard Layout:** Sidebar navigation (fixed w-64) + main content area (flex-1)
- **Main Content:** max-w-7xl container with px-6 lg:px-8
- **Card Grid:** grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6
- **Chart Sections:** Full-width or 2-column layouts (grid-cols-1 lg:grid-cols-2)

**Responsive Breakpoints:**
- Mobile (base): Single column, stacked cards, collapsible sidebar
- Tablet (md: 768px): 2-column stat cards, expanded navigation
- Desktop (lg: 1024px): 3-4 column grids, fixed sidebar
- Large (xl: 1280px): Maximum content width with optimal chart sizes

**Container Strategy:**
- Dashboard cards: p-6 rounded-lg border
- Stat widgets: p-4 minimum for touch targets
- Chart containers: p-6 with adequate breathing room
- Forms: p-4 with consistent field spacing (space-y-4)

---

## Component Library

### Core Dashboard Components

**Stat Cards:**
- Compact metric displays with value + label + trend indicator
- Structure: Icon (top-left) + Label (small caps) + Large Number + Delta/Change
- Variants: Simple stat, stat with sparkline, comparison stat
- Padding: p-6, rounded-lg

**Charts (using Recharts library):**
- **Line Charts:** Workout trends, weight progression, calorie tracking over time
- **Bar Charts:** Weekly workout comparisons, daily step counts, category breakdowns
- **Area Charts:** Cumulative progress visualization
- Chart dimensions: Responsive height (h-64 to h-80), full width with aspect ratio
- Grid: Subtle gridlines, clear axis labels, responsive tick counts

**Navigation:**
- **Sidebar:** Fixed position, w-64, with logo + nav items + user profile at bottom
- **Nav Items:** p-3, rounded-md, with icon (left) + label, clear hover states
- **Mobile:** Collapsible drawer with hamburger toggle
- **Breadcrumbs:** For deeper navigation contexts

**Forms & Inputs:**
- **Input Fields:** h-10-12, px-4, rounded-md border, focus ring
- **Date Pickers:** Inline calendar widget for selecting workout/entry dates
- **Number Inputs:** Large touch targets, increment/decrement steppers for mobile
- **Submit Buttons:** px-6 py-3, rounded-md, font-medium
- Form layout: space-y-4 with clear labels (font-medium mb-2)

**Data Tables:**
- Recent workouts/entries list with sortable columns
- Compact rows: py-3 px-4 with border-b
- Alternating row treatments for scannability
- Sticky headers on scroll

**Progress Indicators:**
- Circular progress rings for goal completion
- Linear progress bars for session/daily targets
- Percentage displays: 2xl font-bold
- Icon badges for achievements/milestones

**Overlays:**
- **Modals:** Add workout, edit stats, settings
- Structure: max-w-lg to max-w-2xl, p-6, rounded-lg with backdrop
- **Tooltips:** Chart data points, stat explanations (text-sm, p-2)
- **Toast Notifications:** Success/error feedback (top-right positioning)

### Icons
**Library:** Heroicons via CDN (outline for navigation, solid for stats/actions)
- Workout types: Dumbbell, running figure, cycling
- Stats: Trending up/down arrows, calendar, heart
- Actions: Plus, edit, trash, settings
- Size: h-5 w-5 for inline, h-6 w-6 for prominent

---

## Dashboard-Specific Patterns

**Overview Dashboard:**
- Hero stats row: 4 key metrics in grid-cols-4 (weight, workouts, calories, steps)
- Charts section: 2 major charts (line + bar) in 2-column layout
- Recent activity feed: Table or list view with last 5-7 entries
- Quick actions: Floating action button or prominent "Add Workout" CTA

**Workout Entry Form:**
- Multi-step or single-page form with clear sections
- Fields: Date, type, duration, calories, notes
- Real-time validation feedback
- Save as draft capability

**Statistics/Analytics View:**
- Time range selector (week/month/year) as tabs or dropdown
- Comparison metrics (vs. previous period)
- Detailed breakdowns by category
- Export data functionality

---

## Animations

**Minimal Motion:**
- Stat number counter animations on load (count-up effect, 0.5s duration)
- Chart entrance: Subtle fade-in + scale (0.3s)
- Card hover: Slight shadow lift (transition-shadow duration-200)
- **No** scroll-triggered animations or parallax effects
- **No** loading spinners longer than necessary - prefer skeleton screens

---

## Accessibility & Interaction

- Maintain 4.5:1 contrast ratio for all text and data labels
- Keyboard navigation for all interactive elements (tab order, focus states)
- ARIA labels for chart regions and icon-only buttons
- Touch targets minimum 44x44px (especially for mobile number inputs)
- Screen reader announcements for dynamic stat updates
- Error states with clear messaging and recovery paths

---

## Images

**No Hero Images:** This is a dashboard application - focus on data, not marketing imagery.

**Avatar/Profile:** User profile photo in sidebar (rounded-full, w-10 h-10)

**Empty States:** Use illustrations or icons for "no data yet" scenarios, not photos

**Workout Type Icons:** Vector icons representing activity types (running, cycling, strength training, yoga)