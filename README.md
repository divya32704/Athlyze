# 🏃‍♀️ Athlyze - ACL Injury Prevention Platform

> Train smart. Move strong.

A comprehensive platform for ACL injury prevention, assessment, and rehabilitation management for athletes, coaches, and physical therapists.

## 🚀 Quick Start

### Prerequisites
- Node.js (v18 or higher)
- npm or pnpm

### Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

### Access on Mobile
```bash
# Start server with network access
npm run dev -- --host

# Then open on your phone (same WiFi network):
# http://YOUR_LOCAL_IP:3000/
```

## 📱 Features

### For Athletes
- **Video Analysis**: Upload exercise videos for AI-powered movement analysis
- **Risk Assessment**: Real-time ACL injury risk scoring using LESS, TJA, and SLS assessments
- **Personalized Dashboard**: Track progress, streaks, and risk trends
- **Female Athlete Tracking**: Menstrual cycle tracking and injury risk correlation
- **Community Stories**: Share and learn from other athletes' experiences
- **Coach Connection**: Find and connect with certified coaches

### For Coaches
- **Team Management**: Monitor multiple athletes' progress and risk scores
- **Video Review**: Provide feedback on athletes' movement patterns
- **Analytics Dashboard**: Team-wide statistics and trends
- **Athlete Communication**: Direct messaging and feedback system
- **Resource Library**: Access training programs and educational content

### For Physical Therapists
- **Patient Management**: Track rehabilitation progress
- **Clinical Assessments**: Detailed movement analysis and reporting
- **Custom Treatment Plans**: Create and assign personalized rehabilitation programs
- **Progress Tracking**: Monitor recovery milestones
- **Export Reports**: Generate clinical reports for documentation

### For Administrators
- **User Management**: Manage all platform users
- **Analytics**: Platform-wide usage statistics
- **Audit Logs**: Track system activities
- **Settings**: Configure platform parameter


## 📁 Project Structure

```
Athlyze/
├── src/
│   ├── components/
│   │   ├── ui/              # Reusable UI components (shadcn/ui)
│   │   ├── figma/           # Figma-imported components
│   │   ├── Admin*.tsx       # Admin dashboard components
│   │   ├── Coach*.tsx       # Coach dashboard components
│   │   ├── PT*.tsx          # Physical therapist components
│   │   ├── Dashboard.tsx    # Athlete dashboard
│   │   ├── Auth*.tsx        # Authentication screens
│   │   └── ...              # Other shared components
│   ├── assets/              # Static assets (images, icons)
│   ├── styles/              # Global styles
│   ├── App.tsx              # Main application component
│   └── main.tsx             # Application entry point
├── docs/                    # Documentation files
├── public/                  # Public assets
├── .gitignore              # Git ignore rules
├── package.json            # Project dependencies
├── vite.config.ts          # Vite configuration
└── README.md               # This file
```

## 🛠️ Tech Stack

- **Frontend**: React 18 + TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS
- **UI Components**: Radix UI + shadcn/ui
- **Charts**: Recharts
- **Icons**: Lucide React
- **State Management**: React Hooks

## 📊 Key Assessments

### LESS (Landing Error Scoring System)
Evaluates landing mechanics during drop vertical jumps to identify poor movement patterns that increase ACL injury risk.

### TJA (Tuck Jump Assessment)
Assesses plyometric technique and identifies neuromuscular control deficits.

### SLS (Single Leg Squat)
Measures frontal plane knee control and identifies valgus collapse risk.

## 🎨 Design

- Fully responsive design (mobile-first)
- Accessible UI components
- Smooth animations and transitions

## 📱 Responsive Breakpoints

- Mobile: < 640px
- Tablet: 640px - 1024px
- Desktop: > 1024px

## 🚧 Development

### Available Scripts

```bash
# Development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

### Code Style

- Use TypeScript for type safety
- Follow React best practices
- Use functional components with hooks
- Keep components small and focused
- Use Tailwind utility classes

## 📝 Documentation

Detailed documentation available in the `/docs` folder:

- **Admin Features**: `docs/ADMIN_ACCESS.md`
- **Female Athlete Features**: `docs/FEMALE_ATHLETE_FEATURES.md`
- **PT Features**: `docs/PT_FEATURES_GUIDE.md`
- **Features Overview**: `docs/ATHLYZE_FEATURES_OVERVIEW.md`

## 📄 License

[Add your license here]

---

**Made with ❤️ for athlete safety**
