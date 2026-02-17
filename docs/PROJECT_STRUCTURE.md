# 📂 Athlyze Project Structure

This document explains the organization of the Athlyze codebase.

## Directory Structure

```
Athlyze/
├── docs/                          # All documentation files
│   ├── ADMIN_ACCESS.md           # Admin features guide
│   ├── FEMALE_ATHLETE_FEATURES.md # Female-specific features
│   ├── PT_FEATURES_GUIDE.md      # Physical therapist features
│   ├── ATHLYZE_FEATURES_OVERVIEW.md # Complete feature list
│   ├── PROJECT_STRUCTURE.md      # This file
│   └── ...                       # Other documentation
│
├── public/                        # Static public assets
│   └── ...                       # Served directly
│
├── src/                          # Source code
│   ├── assets/                   # Images, fonts, etc.
│   │   └── ...
│   │
│   ├── components/               # React components
│   │   ├── ui/                  # Reusable UI components (shadcn/ui)
│   │   │   ├── button.tsx
│   │   │   ├── card.tsx
│   │   │   ├── input.tsx
│   │   │   └── ...
│   │   │
│   │   ├── figma/               # Figma-imported utilities
│   │   │   └── ImageWithFallback.tsx
│   │   │
│   │   ├── Admin*.tsx           # Admin dashboard components
│   │   │   ├── AdminDashboard.tsx
│   │   │   ├── AdminUsers.tsx
│   │   │   ├── AdminAnalytics.tsx
│   │   │   └── AdminSettings.tsx
│   │   │
│   │   ├── Coach*.tsx           # Coach dashboard components
│   │   │   ├── CoachDashboard.tsx
│   │   │   ├── CoachAthletes.tsx
│   │   │   ├── CoachResources.tsx
│   │   │   └── CoachLeaderboard.tsx
│   │   │
│   │   ├── PT*.tsx              # Physical therapist components
│   │   │   ├── PTPatients.tsx
│   │   │   ├── PTAssessments.tsx
│   │   │   └── PTResources.tsx
│   │   │
│   │   ├── Auth*.tsx            # Authentication
│   │   │   ├── AuthScreen.tsx
│   │   │   └── SignupFlow.tsx
│   │   │
│   │   ├── Dashboard.tsx        # Athlete main dashboard
│   │   ├── Resources.tsx        # Resource library
│   │   ├── Stories.tsx          # Community stories
│   │   ├── Leaderboard.tsx      # Gamification leaderboard
│   │   │
│   │   └── Shared Components    # Shared across roles
│   │       ├── VideoAnalysisDetail.tsx
│   │       ├── ParameterChart.tsx
│   │       ├── RecentUploads.tsx
│   │       └── ...
│   │
│   ├── styles/                  # Global styles
│   │   └── globals.css
│   │
│   ├── App.tsx                  # Main app component
│   ├── main.tsx                 # Entry point
│   └── index.css                # Global CSS
│
├── .gitignore                    # Git ignore rules
├── package.json                  # Dependencies
├── vite.config.ts               # Vite config
├── tsconfig.json                # TypeScript config
└── README.md                     # Main documentation
```

## Component Organization

### By User Role

Components are organized by the user role they serve:

- **Admin Components** (`Admin*.tsx`): User management, analytics, settings
- **Coach Components** (`Coach*.tsx`): Team management, athlete monitoring
- **PT Components** (`PT*.tsx`): Patient management, assessments
- **Athlete Components**: Dashboard, resources, stories, leaderboard

### Shared Components

Components used across multiple roles are in the root `/components` folder:
- Authentication screens
- Video analysis
- Charts and visualizations
- Common UI elements

### UI Components

Base UI components from shadcn/ui are in `/components/ui/`:
- Buttons, cards, inputs
- Modals, sheets, dialogs
- Form elements
- Navigation components

## File Naming Conventions

- **PascalCase** for component files: `Dashboard.tsx`
- **camelCase** for utility files: `utils.ts`
- **kebab-case** for CSS files: `global-styles.css`
- **Descriptive names**: `VideoAnalysisDetail.tsx` not `VAD.tsx`

## Import Guidelines

```typescript
// External libraries first
import { useState } from "react";
import { Card } from "./ui/card";

// Internal components
import { Dashboard } from "./Dashboard";
import { VideoAnalysis } from "./VideoAnalysis";

// Assets and styles
import logo from "./assets/logo.png";
import "./styles.css";
```

## State Management

- **Local State**: `useState` for component-specific state
- **Shared State**: Props drilling (future: Context API or Zustand)
- **Forms**: React Hook Form
- **Server State**: TanStack Query (if API integration added)

## Styling Approach

1. **Tailwind CSS** for utility-first styling
2. **CSS Modules** for component-specific styles (if needed)
3. **Global CSS** for theme variables and resets

## Best Practices

### Component Structure

```typescript
// 1. Imports
import { useState } from "react";

// 2. Types/Interfaces
interface Props {
  title: string;
}

// 3. Component
export function MyComponent({ title }: Props) {
  // 4. State
  const [count, setCount] = useState(0);

  // 5. Handlers
  const handleClick = () => {
    setCount(count + 1);
  };

  // 6. Render
  return <div>{title}</div>;
}
```

### Keep Components Small

- Single responsibility principle
- Extract complex logic into custom hooks
- Break down large components into smaller ones

### TypeScript

- Always define prop types
- Use strict mode
- Avoid `any` type
- Define interfaces for data structures

## Adding New Features

1. Create component in appropriate folder
2. Define TypeScript interfaces
3. Import in parent component
4. Update routing (if needed)
5. Add tests (future)
6. Update documentation

## Documentation

Keep documentation up to date:
- Update README for major features
- Add JSDoc comments for complex functions
- Document API endpoints (when added)
- Update this structure guide for new folders

## Future Organization Plans

As the project grows, consider:
- Moving to feature-based folders
- Adding `/hooks` folder for custom hooks
- Creating `/utils` for helper functions
- Adding `/types` for TypeScript definitions
- Implementing `/contexts` for global state
- Setting up `/api` for backend integration

---

Last Updated: November 2024
