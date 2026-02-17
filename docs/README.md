# Athlyze - ACL Injury Prevention Platform

A comprehensive mobile-first web application optimized for iPhone 16 Pro Max (430px) designed to help athletes prevent ACL injuries through AI-powered movement analysis, personalized tracking, and evidence-based guidance.

---

## 📱 Application Overview

Athlyze provides **differentiated dashboards** for four user types:
- **Male Athletes** - Performance tracking and injury prevention
- **Female Athletes** - Enhanced with menstrual cycle-based risk management
- **Coaches** - Team management and athlete monitoring
- **Physical Therapists** - Clinical assessment and rehabilitation workflows
- **Admin** - System management and operational analytics (hidden access)

---

## 🎨 Design System

**Color Theme:** Teal-cyan-purple gradient scheme  
**Typography:** Custom font sizing system (see `styles/globals.css`)  
**Mobile Optimization:** Max-width 430px (iPhone 16 Pro Max)  
**CSS Framework:** Tailwind CSS v4.0  
**UI Components:** 40+ shadcn/ui components  

---

## 🔐 Authentication & Access

### User Signup Flow

1. **Landing Page** → Click "Get Started"
2. **"Who are you?" Selection:**
   - Athlete (11-step onboarding)
   - Coach (10-step onboarding)
   - Physical Therapist (9-step onboarding)
3. **Onboarding Process:**
   - Email & Password
   - Name & Gender (for athletes/coaches)
   - Affiliation (institution/clinic)
   - Role-specific information
   - Female athletes: Last menstrual period date

### User Login

**Standard Login:** Click "I Already Have an Account"
- Email pattern detection routes to correct dashboard
- Coaches: emails with "luis" + "enrique"
- PTs: emails with "pt" or "therapist"
- Athletes: all other emails

### 🔒 Admin Login (Hidden)

**Admin is NOT shown in signup - credential-based access only**

**Credentials:**
- Email: `adminathlyze@gmail.com`
- Password: `admin1`

**How to Access:**
1. Click "I Already Have an Account" (NOT "Get Started")
2. Enter exact credentials above
3. Click "Log In" → Admin Dashboard

**Security Notes:**
- Both email AND password must match exactly
- Email is case-insensitive
- Password is case-sensitive
- No other credentials grant admin access

---

## 👤 User Types & Features

---

## 🏃 ATHLETE DASHBOARD

### Universal Features (Male & Female)

#### 1. **Risk Score Tracking**
- Current risk score with color-coded status
- Trend indicators (improving/stable/declining)
- Historical tracking and progress visualization

#### 2. **Interactive Parameter Chart**
- Real-time metrics tracking over time:
  - **LESS** (Landing Error Scoring System)
  - **TJA** (Tuck Jump Assessment)
  - **SLS** (Single-Leg Squat)
  - **COD** (Change of Direction)
- Line graph visualization with data points
- Month-based timeline

#### 3. **Video Upload System**
- Upload movement videos for AI analysis
- Exercise type selection:
  - Jump Landing
  - Tuck Jump
  - Single-Leg Squat
  - Cutting/Agility
  - General Movement
- Real-time AI analysis simulation (3-second processing)
- Automatic clinical assessment scoring

#### 4. **Recent Uploads History**
- Chronological list of analyzed videos
- Quick view of scores and risk levels
- Tap to view detailed analysis

#### 5. **Coach Feedback**
- Flagged videos automatically sent to assigned coach
- View coach comments and recommendations
- Status tracking (Pending/Reviewed)
- Two-way communication system

#### 6. **Bottom Navigation**
- **Resources** - Educational content
- **Dashboard** - Main hub (highlighted)
- **Leaderboard** - Streak rankings
- **Find Coach** - Coach discovery by ZIP code

### 🚺 Female Athlete Exclusive Features

#### 1. **Menstrual Cycle Tracking**

**Collapsible/Expandable Cycle Card:**
- Current phase display with color coding:
  - 🔴 Menstrual Phase (Days 1-5)
  - 🟢 Follicular Phase (Days 6-13)
  - 🟡 Ovulatory Phase (Days 14-16) - HIGH RISK
  - 🟣 Luteal Phase (Days 17-28)
- Risk level indicator (Low/Moderate/High)
- Cycle day progress bar
- Days until next phase

**Phase-Specific Education:**
- Hormonal changes explanation
- ACL laxity information (up to 30% increase during ovulation)
- Research-backed clinical notes
- Injury prevention strategies

#### 2. **Training Intensity Recommendations**

**Phase-Appropriate Guidance:**
- **Menstrual Phase:** Low-moderate intensity, focus on technique
- **Follicular Phase:** Increase intensity, strength training emphasis
- **Ovulatory Phase:** Moderate intensity, EXTRA CAUTION, extended warm-ups
- **Luteal Phase:** Moderate intensity, recovery focus

**Training Focus Areas:**
- Recommended exercises by phase
- Recovery needs and timing
- Neuromuscular training emphasis
- Proprioception work

#### 3. **Phase-Specific Warm-up Routines**

**Detailed Exercise Protocols:**
- Standard warm-up: 10-15 minutes
- Ovulatory phase: 20-25 minutes (extended)
- Dynamic stretching sequences
- Neuromuscular activation drills
- Balance and stability exercises

**Each routine includes:**
- Exercise names and descriptions
- Duration/repetition guidance
- Progressive complexity
- Safety modifications

#### 4. **Quick Stats Dashboard**

**4 Metric Cards:**
- **Training Readiness** - Percentage score based on recovery
- **Sleep Quality** - Hours tracked with quality rating
- **Hydration** - Daily intake monitoring
- **Injury Prevention Streak** - Consecutive training days

#### 5. **Nutrition Guidance**

**Phase-Synchronized Dietary Recommendations:**
- **Menstrual:** Iron-rich foods, anti-inflammatory diet
- **Follicular:** Protein for muscle building, complex carbs
- **Ovulatory:** Collagen support, antioxidants
- **Luteal:** Magnesium, B-vitamins, healthy fats

**Includes:**
- Specific food recommendations
- Supplement suggestions
- Hydration guidelines
- Macro-nutrient timing

---

## 👨‍🏫 COACH DASHBOARD

### Core Features

#### 1. **Team Management**
- **My Athletes Tab:**
  - Complete roster view
  - Individual athlete cards with risk scores
  - Quick status indicators (At Risk/Good/Excellent)
  - Search and filter functionality
  - Tap for detailed athlete profile

**Athlete Detail View:**
- Personal information
- Current risk score with trend
- Recent video analyses
- Compliance tracking
- Contact information
- Performance history

#### 2. **Video Review System**
- **Pending Reviews Queue:**
  - Videos flagged by AI analysis
  - Priority sorting by risk level
  - Athlete name and exercise type
  - Quick view of AI scores
  - One-tap to review

**Review Interface:**
- Full video playback
- AI analysis results
- Item-by-item scoring breakdown
- Add personalized feedback
- Coaching cues and recommendations
- Mark as reviewed

#### 3. **Messaging System**
- **Inbox Tab:**
  - Threaded conversations with athletes
  - Unread message indicators
  - Search conversations
  - Quick reply functionality
  - Attachment support

**Conversation View:**
- Message history
- Read/unread status
- Timestamp display
- Type new message
- Send button

#### 4. **Team Analytics**
- **Reports Tab:**
  - Team-wide compliance metrics
  - Individual athlete reports
  - Risk score distribution
  - Trend analysis
  - Export functionality

**Quick Actions:**
- Send feedback to athletes
- Review flagged videos
- Invite new athletes
- Generate reports

#### 5. **Coach Resources**
- Educational materials
- Training protocols
- ACL prevention research
- Video demonstrations
- Best practices guides

#### 6. **Coach Leaderboard**
- View athlete rankings
- Team performance metrics
- Streak tracking
- Motivation tools

### Bottom Navigation (Coach)
- **Athletes** - Team roster (highlighted)
- **Videos** - Review queue
- **Messages** - Inbox
- **Reports** - Analytics

---

## 🏥 PHYSICAL THERAPIST DASHBOARD

### Clinical Workflow Features

#### 1. **Triage Queue**

**Priority-Based Patient List:**
- Color-coded risk levels (High/Moderate/Low)
- Patient name and condition
- Days since last assessment
- Compliance status
- Quick action buttons

**Filtering Options:**
- All Patients
- High Risk only
- Due for Assessment
- Post-Surgery Recovery
- Return to Sport Clearance

**Queue Metrics:**
- Total patients
- High-risk count
- Assessments due today
- Average compliance rate

#### 2. **Patient Management**

**Add Patient Functionality:**
- **Via Coach Referral:**
  - Import from coach network
  - Pre-filled movement assessment data
  - Injury history transfer
  - Coach communication link

- **Manual Entry:**
  - Patient demographics
  - Injury details (date, type, surgery info)
  - Current phase (Acute/Subacute/Return to Sport)
  - Medical history
  - Initial assessment scheduling

**Patient Detail View:**
- Complete patient profile
- Risk score timeline
- Assessment history
- Treatment plan
- Compliance tracking
- Progress notes
- Communication log

#### 3. **Clinical Assessment System**

**Record Assessment Functionality:**
- **Quick Assessment:**
  - Pre-built templates
  - Standard clinical tests
  - Fast entry mode

- **Detailed Assessment:**
  - Comprehensive biomechanical analysis
  - Custom metric selection:
    - LESS score (0-17 scale)
    - TJA score (0-10 scale)
    - SLS - FPPA (degrees)
    - Knee Valgus angle (degrees)
    - Trunk Lean angle (degrees)
    - Hip Drop (cm)
  - Video analysis integration
  - Clinical notes and observations

**Assessment Types:**
- Initial Evaluation
- Progress Check
- Return to Sport Test
- Post-Surgery Follow-up
- Discharge Assessment

**Assessment Output:**
- Automated risk scoring
- Movement quality grades
- Clinical recommendations
- Treatment plan adjustments
- Progress documentation

#### 4. **Treatment Planning**

**Custom Rehab Plans:**
- Phase-specific protocols
- Exercise prescription
- Progressive loading
- Return to sport criteria
- Home exercise programs

**Plan Components:**
- Exercise library
- Video demonstrations
- Frequency and duration
- Progression criteria
- Red flags and precautions

#### 5. **Compliance Monitoring**
- Home exercise completion rates
- Appointment attendance
- Self-reported symptoms
- Progress photographs
- Communication responsiveness

#### 6. **Clinical Resources**
- Evidence-based protocols
- Assessment guidelines
- Treatment algorithms
- Research articles
- CPT codes and documentation

### Bottom Navigation (PT)
- **Triage** - Patient queue (highlighted)
- **Patients** - Full roster
- **Assessments** - Testing tools
- **Resources** - Clinical library

### Quick Actions Available
- ➕ Add Patient
- 📋 Record Assessment  
- 📊 View Analytics
- 💬 Message Patient
- 📝 Update Treatment Plan

---

## 👨‍💼 ADMIN DASHBOARD

### System Management

#### 1. **Dashboard Overview**

**Key Metrics:**
- Total users (Athletes/Coaches/PTs)
- Videos analyzed this month
- System health status
- Active user rate
- Storage usage

**Recent Activity:**
- New user registrations
- Recent video uploads
- System alerts
- Error logs

**Quick Actions:**
- Add new user
- View all users
- System settings
- Generate reports
- Backup database

#### 2. **User Management**

**User Directory:**
- Complete user list with filters:
  - All Users
  - Athletes
  - Coaches
  - Physical Therapists
  - Admins
- Search by name, email, role
- Sort by registration date, activity

**User Actions:**
- View detailed profile
- Edit user information
- Suspend/Activate account
- Delete user
- Reset password
- Change permissions

**User Detail View:**
- Personal information
- Account status
- Activity history
- Risk scores (for athletes)
- Performance metrics (for coaches)
- Clinical data (for PTs)
- Login history
- Device information

#### 3. **System Management & Security**

**User Access Control:**
- Role-based permissions
- Feature access management
- Data visibility controls
- Admin privilege assignment
- Bulk permission updates

**AI Risk Score Algorithm Weightings:**
- Adjustable risk factors:
  - Female gender (0-100%)
  - BMI/Obesity (0-100%)
  - Previous ACL injury (0-100%)
  - Family history (0-100%)
  - Sport type (0-100%)
  - Training volume (0-100%)
  - Biomechanical scores (0-100%)

**Real-time Adjustment:**
- Slider-based weighting
- Preview calculated scores
- Apply to all users
- Version tracking
- Rollback capability

**Comprehensive Audit Log:**
- All system actions logged:
  - User logins/logouts
  - Video uploads
  - Assessment completions
  - Permission changes
  - Setting modifications
  - Data exports
  - Admin actions

**Log Filtering:**
- By date range
- By user
- By action type
- By severity level
- Export to CSV

#### 4. **High-Level Operational Analytics**

**Louisiana Map Visualization:**
- Geographic distribution of users
- Heatmap of high-risk athletes
- Specialist locations (coaches/PTs)
- Regional compliance rates
- ZIP code clustering
- Click regions for details

**System-Wide Metrics:**
- **Rehab Compliance Rate:**
  - Overall percentage
  - Trend over time
  - Comparison by region
  - By user type breakdown

- **ACL Incident Count:**
  - Total incidents logged
  - By gender breakdown
  - By sport type
  - Monthly trends
  - Prevention effectiveness rate

**Top Risk Trends Chart:**
- Biomechanical risk factors ranked:
  - Knee Valgus (most common)
  - Trunk Lean
  - Hip Drop
  - Asymmetry
  - Landing Mechanics
  - Dynamic Stability

**Trend Analysis:**
- Line graph over 6-12 months
- Multiple factors compared
- Seasonal patterns
- Intervention effectiveness

#### 5. **Analytics & Reports**

**User Growth:**
- Registration trends
- User type distribution
- Retention rates
- Churn analysis

**Video Analysis Trends:**
- Total videos processed
- Average scores by assessment type
- Flag rate trends
- Processing time metrics

**Risk Distribution:**
- High/Moderate/Low risk breakdown
- By gender, sport, age group
- Improvement over time
- Intervention success rates

**Export Functionality:**
- PDF reports
- CSV data exports
- Chart images
- Custom date ranges
- Scheduled reports

#### 6. **Settings & Configuration**

**Platform Settings:**
- Maintenance mode toggle
- Registration controls (open/closed/invite-only)
- Feature flags (enable/disable features)
- Maximum upload size
- Session timeout duration

**Notification Settings:**
- Email notifications (enable/disable)
- SMS alerts (for high-risk users)
- Push notifications
- Admin alert thresholds
- Notification templates

**Security Configuration:**
- Password requirements
- Two-factor authentication
- Login attempt limits
- Session management
- IP whitelisting

**Email/SMTP Configuration:**
- SMTP server settings
- Email templates
- Sender information
- Bounce handling
- Test email functionality

**AI Analysis Parameters:**
- Clinical thresholds:
  - LESS threshold (default: ≥5)
  - TJA threshold (default: ≥6)
  - SLS FPPA threshold (default: ≥15°)
  - COD quality thresholds
- Processing timeout
- Auto-flag rules
- Coach notification triggers

**Database Management:**
- Backup scheduling
- Restore from backup
- Data export
- Storage monitoring
- Cleanup old data

### Bottom Navigation (Admin)
- **Dashboard** - Overview (highlighted)
- **Users** - User management
- **Analytics** - System analytics
- **Settings** - Configuration

---

## 🎯 AI Video Analysis System

### Supported Exercise Types
1. **Jump Landing** - LESS assessment
2. **Tuck Jump** - TJA assessment  
3. **Single-Leg Squat** - SLS assessment
4. **Cutting/Agility** - COD assessment
5. **General Movement** - Comprehensive analysis

### Clinical Assessments

#### LESS (Landing Error Scoring System)
**Threshold:** ≥5 indicates increased risk  
**Scoring:** 0-17 points  
**Items Evaluated:**
- Knee valgus at initial contact
- Lateral trunk flexion
- Trunk flexion
- Knee flexion displacement
- Hip flexion at initial contact
- Stance width
- Foot position
- Initial foot contact
- Toe-to-heel landing
- Knee valgus displacement
- Joint displacement symmetry
- Overall impression

**Risk Categories:**
- **Low Risk:** 0-4 points
- **Moderate Risk:** 5-6 points  
- **High Risk:** 7+ points

#### TJA (Tuck Jump Assessment)
**Threshold:** ≥6 indicates increased risk  
**Scoring:** 0-10 flaws  
**Items Evaluated:**
- Lower extremity valgus at landing
- Thighs not parallel (peak of jump)
- Thighs not equal side-to-side
- Foot placement not shoulder width
- Foot placement not parallel
- Foot contact timing not equal
- Excessive landing contact noise
- Pause between jumps
- Technique declines prior to 10 seconds
- Does not land in same footprint

**Risk Categories:**
- **Low Risk:** 0-5 flaws
- **High Risk:** 6+ flaws

#### SLS (Single-Leg Squat)
**Threshold:** FPPA ≥15° indicates risk  
**Measurement:** Frontal Plane Projection Angle (FPPA)  
**Items Evaluated:**
- Knee valgus angle
- Hip drop
- Trunk lean
- Pelvic rotation
- Foot pronation
- Overall stability

**Risk Categories:**
- **Low Risk:** <10°
- **Moderate Risk:** 10-14°
- **High Risk:** ≥15°

#### COD (Change of Direction)
**Assessment:** Movement quality during agility tasks  
**Items Evaluated:**
- Deceleration technique
- Cutting angle mechanics
- Weight transfer
- Knee stability
- Trunk control
- Speed of execution

### Analysis Workflow

1. **Upload Video** → Select exercise type
2. **AI Processing** → 3-second simulation
3. **Scoring** → Automatic assessment against thresholds
4. **Flagging** → High-risk videos sent to coach
5. **Feedback Loop** → Coach reviews and provides guidance
6. **Progress Tracking** → Scores logged in parameter chart

### Analysis Output

**Detailed Breakdown:**
- Overall score with risk level
- Item-by-item scoring (✓ Pass / ⚠️ Warning / ✗ Fail)
- Movement pattern descriptions
- Coaching cues for improvement
- Video timestamp markers
- Comparison to previous assessments

**Personalized Recommendations:**
- Specific exercises to address deficiencies
- Drill progressions
- Strength training focus areas
- Flexibility requirements
- Return-to-training criteria

---

## 🏆 Leaderboard System

### Features
- **Streak-based Rankings** - Consecutive days with uploads
- **Top 3 Podium Display** - Trophy icons (🥇🥈🥉)
- **Full Leaderboard** - Scrollable list with user highlighting
- **Personal Stats:**
  - Current rank
  - Current streak
  - Total training sessions
  - Best streak
- **Dynamic User Display** - Names and initials shown
- **Motivation Messaging** - Encouragement based on performance

### Ranking Logic
- Primary: Longest current streak
- Secondary: Total sessions (tiebreaker)
- Updated in real-time
- Resets daily at midnight

---

## 🔍 Find Coach Feature

### Search Functionality
- **ZIP Code-Based Search**
- Geographic radius filtering
- Sport specialization filters
- Experience level filters
- Availability status

### Coach Profiles Display
- Coach name and credentials
- Photo/avatar
- Specializations (sports, age groups)
- Experience level (years coaching)
- Success rate/testimonials
- Location (city, state)
- Availability indicators (Accepting athletes / Full roster)
- Contact options (Message / Request connection)

### Connection Process
1. Search by ZIP code
2. Browse coach profiles
3. View detailed coach information
4. Send connection request
5. Await coach approval
6. Begin collaboration

---

## 📚 Resources Section

### Educational Content
- **ACL Injury Prevention Articles**
  - Risk factors and statistics
  - Biomechanics education
  - Training principles
  - Recovery strategies

- **Movement Pattern Education**
  - Landing mechanics
  - Cutting techniques
  - Strength training
  - Flexibility and mobility

- **Female-Specific Content**
  - Menstrual cycle and injury risk
  - Hormonal influences
  - Training adaptations
  - Nutrition guidance

### Video Library
- Exercise demonstrations
- Assessment technique tutorials
- Warm-up routines
- Corrective exercises
- Upload capability from resources

### Evidence-Based Training Tips
- Research-backed protocols
- Clinical practice guidelines
- Expert recommendations
- Case studies
- Success stories

---

## 📊 Technical Architecture

### Frontend Stack
- **React** - UI framework
- **TypeScript** - Type safety
- **Tailwind CSS v4.0** - Styling
- **shadcn/ui** - Component library (40+ components)
- **Lucide React** - Icons
- **Recharts** - Data visualization

### State Management
- React Hooks (useState, useEffect)
- Local component state
- Props drilling for shared state
- Mock data structures

### Data Structures

**User:**
```typescript
{
  id: string;
  name: string;
  email: string;
  userType: "male_athlete" | "female_athlete" | "coach" | "physical_therapist" | "admin";
  gender?: "male" | "female" | "prefer_not_to_say";
  createdAt: Date;
  isAffiliated?: boolean;
  institution?: string;
  // ... additional fields by user type
}
```

**Athlete Specific:**
```typescript
{
  riskScore: number;
  streak: number;
  totalSessions: number;
  currentPhase?: "menstrual" | "follicular" | "ovulatory" | "luteal";
  cycleDay?: number;
  lastPeriodDate?: Date;
  trainingReadiness?: number;
  sleepHours?: number;
  hydrationLevel?: number;
}
```

**Video Analysis:**
```typescript
{
  id: string;
  athleteId: string;
  exerciseType: string;
  uploadDate: Date;
  analysisResults: {
    lessScore?: number;
    tjaScore?: number;
    slsScore?: number;
    codScore?: number;
    riskLevel: "low" | "moderate" | "high";
    items: Array<{
      name: string;
      status: "pass" | "warning" | "fail";
      value?: number;
    }>;
  };
  coachFeedback?: {
    coachId: string;
    comment: string;
    status: "pending" | "reviewed";
    reviewDate?: Date;
  };
}
```

**Coach:**
```typescript
{
  athletes: string[]; // athlete IDs
  specializations: string[];
  yearsExperience: number;
  location: {
    city: string;
    state: string;
    zipCode: string;
  };
  availability: "accepting" | "full";
  reviewsPending: number;
  messagesUnread: number;
}
```

**Physical Therapist:**
```typescript
{
  patients: string[]; // patient IDs
  clinicName: string;
  specialties: string[];
  certifications: string[];
  location: {
    city: string;
    state: string;
    zipCode: string;
  };
  triageQueue: Array<{
    patientId: string;
    priority: "high" | "moderate" | "low";
    daysSinceAssessment: number;
  }>;
}
```

### Simulated AI Analysis
- 3-second delay to mimic processing
- Random score generation within clinical ranges
- Automatic threshold checking
- Item-by-item status assignment
- Risk level calculation

### Current Limitations (Mock Data)
- ⚠️ No real backend integration
- ⚠️ No database persistence (data lost on refresh)
- ⚠️ No actual AI video processing
- ⚠️ No real authentication (pattern-based routing)
- ⚠️ No file upload to server (simulated)
- ⚠️ No real-time messaging
- ⚠️ No email notifications

---

## 📁 File Structure

### Root Files
```
├── App.tsx                              # Main application shell and routing
├── ADMIN_ACCESS.md                      # Admin login documentation
├── ADMIN_LOGIN_IMPLEMENTATION.md        # Admin implementation details
├── PT_FEATURES_GUIDE.md                 # Physical therapist feature guide
├── Attributions.md                      # Credits and licenses
└── README.md                            # This file
```

### Components Directory
```
components/
├── AuthScreen.tsx                       # Landing page and login
├── SignupFlow.tsx                       # Multi-step onboarding
├── Dashboard.tsx                        # Athlete dashboard (main)
├── Leaderboard.tsx                      # Streak rankings
├── Resources.tsx                        # Educational content
├── FindCoach.tsx                        # Coach discovery
│
├── CoachDashboard.tsx                   # Coach main dashboard
├── CoachAthletes.tsx                    # Athlete roster management
├── CoachMessaging.tsx                   # Coach inbox
├── CoachLeaderboard.tsx                 # Team leaderboard view
├── CoachResources.tsx                   # Coach resources
│
├── PhysicalTherapistDashboard.tsx       # PT main dashboard
├── PTAddPatientSheet.tsx                # Add patient modal
├── PTAddAssessmentSheet.tsx             # Assessment recording
├── PTPatientDetailSheet.tsx             # Patient detail view
├── PTCustomPlanEditor.tsx               # Treatment plan builder
│
├── AdminDashboard.tsx                   # Admin main dashboard
├── AdminUsers.tsx                       # User management
├── AdminAnalytics.tsx                   # System analytics
├── AdminAuditLog.tsx                    # Audit log viewer
├── AdminSettings.tsx                    # System settings
│
├── VideoUploadSheet.tsx                 # Video upload modal
├── VideoAnalysisDetail.tsx              # Analysis results view
├── VideoDetailSheet.tsx                 # Video detail modal
├── CoachFeedback.tsx                    # Coach feedback interface
│
├── ParameterChart.tsx                   # Metrics chart component
├── RecentUploads.tsx                    # Upload history list
├── ProfileSheet.tsx                     # User profile modal
│
├── AthleteDetailSheet.tsx               # Athlete profile (for coaches)
├── SendFeedbackSheet.tsx                # Send feedback modal
├── ReviewReportsSheet.tsx               # Reports interface
├── IndividualReportsSheet.tsx           # Individual athlete reports
├── InviteAthletesSheet.tsx              # Invite athletes modal
│
├── FindCoachSheet.tsx                   # Coach detail sheet
├── ResourceDetail.tsx                   # Resource article view
├── ConfirmationDialog.tsx               # Confirmation modal
├── UserDetailDialog.tsx                 # Admin user detail
├── PermissionManagementDialog.tsx       # Permission editor
│
├── figma/
│   └── ImageWithFallback.tsx            # Image component (protected)
│
└── ui/                                  # shadcn/ui components (40+)
    ├── accordion.tsx
    ├── alert-dialog.tsx
    ├── alert.tsx
    ├── avatar.tsx
    ├── badge.tsx
    ├── button.tsx
    ├── calendar.tsx
    ├── card.tsx
    ├── chart.tsx
    ├── checkbox.tsx
    ├── dialog.tsx
    ├── input.tsx
    ├── label.tsx
    ├── select.tsx
    ├── sheet.tsx
    ├── table.tsx
    ├── tabs.tsx
    └── ... (30+ more components)
```

### Styles
```
styles/
└── globals.css                          # Global styles and design tokens
```

---

## 🚀 Getting Started

### Prerequisites
- Node.js 16+ 
- npm or yarn
- Modern web browser

### Installation
```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

### First Time Setup

1. **Access the app** in browser at `http://localhost:3000`

2. **Create an account:**
   - Click "Get Started"
   - Select user type (Athlete/Coach/PT)
   - Complete onboarding flow

3. **Explore dashboards:**
   - Athletes: Upload videos, track progress
   - Coaches: Manage athletes, review videos
   - PTs: Triage patients, record assessments
   - Admin: Use credentials `adminathlyze@gmail.com` / `admin1`

### Test Credentials

**For quick testing, use login with these email patterns:**

**Athlete:**
- Email: `athlete@example.com` (or any email)
- Password: Any 6+ characters

**Coach:**
- Email: `luis.enrique@example.com`
- Password: Any 6+ characters

**Physical Therapist:**
- Email: `pt@example.com` or `therapist@clinic.com`
- Password: Any 6+ characters

**Admin:**
- Email: `adminathlyze@gmail.com`
- Password: `admin1`

---

## 🔄 User Flows

### Athlete Onboarding Flow (11 Steps)
1. Select "Athlete"
2. Enter email
3. Create password
4. Affiliation status
5. Institution name (if affiliated)
6. Full name
7. Gender selection
8. Physical stats (age, weight, height)
9. Training experience
10. Sports played
11. Injury history
12. Last menstrual period (if female)

### Coach Onboarding Flow (10 Steps)
1. Select "Coach"
2. Enter email
3. Create password
4. Affiliation status
5. Institution name (if affiliated)
6. Full name
7. Gender selection
8. Location (ZIP code)
9. Sports coached
10. Coaching details (team, level, years)

### PT Onboarding Flow (9 Steps)
1. Select "Physical Therapist"
2. Enter email
3. Create password
4. Affiliation status
5. Institution/clinic name (if affiliated)
6. Full name
7. Location (ZIP code)
8. Specialties
9. Practice details (clinic, certifications, years)

### Video Analysis Flow
1. Tap "Upload Video" button
2. Select exercise type
3. Choose video file
4. Confirm upload
5. AI processing (3 seconds)
6. View detailed analysis
7. Check for coach feedback (if flagged)
8. Track progress in parameter chart

### Coach Review Flow
1. Navigate to Videos tab
2. View pending reviews list
3. Tap video to review
4. Watch video playback
5. Review AI analysis
6. Add personalized feedback
7. Submit coaching cues
8. Mark as reviewed
9. Athlete receives notification

### PT Patient Assessment Flow
1. Navigate to Triage tab
2. Select patient from queue
3. Tap "Record Assessment"
4. Choose assessment type
5. Enter clinical measurements:
   - LESS, TJA, SLS scores
   - Biomechanical angles
   - Video analysis results
6. Add clinical notes
7. Update treatment plan
8. Save assessment
9. Patient chart updated
10. Risk score recalculated

---

## 📱 Mobile Optimization

### iPhone 16 Pro Max Specifications
- **Width:** 430px
- **Height:** 932px
- **Safe Area:** Respects iOS notch and home indicator
- **Touch Targets:** Minimum 44x44px
- **Font Scaling:** Accessible sizing

### Responsive Behavior
- **Max Width:** 430px container
- **Center Alignment:** Centered on larger screens
- **Bottom Navigation:** Fixed position with safe area padding
- **Scrollable Content:** Full height minus header and nav
- **Gestures:** Swipe, tap, long-press support

### Performance Optimizations
- Lazy loading for images
- Virtual scrolling for long lists
- Debounced search inputs
- Optimized re-renders
- Minimal bundle size

---

## 🎓 Evidence-Based Features

### Research Foundation

**Menstrual Cycle & ACL Risk:**
- Estrogen levels peak during ovulation (Days 14-16)
- ACL laxity increases up to 30% during ovulatory phase
- Injury risk highest during ovulation and early luteal phase
- Female athletes 4-6x more likely to tear ACL than males

**Clinical Assessment Validity:**
- LESS: Validated screening tool with high inter-rater reliability
- TJA: Identifies high-risk landing patterns
- SLS: Frontal plane projection angle predicts ACL injury risk
- COD: Cutting mechanics correlate with non-contact injuries

**Intervention Effectiveness:**
- Neuromuscular training reduces ACL injury risk by 50-70%
- Phase-based training can reduce injury risk in female athletes
- Extended warm-ups improve neuromuscular control
- Real-time feedback improves movement quality

### Clinical Thresholds

**LESS Score:**
- **≥5 points:** Increased risk (sensitivity 86%, specificity 70%)
- **≥7 points:** High risk (odds ratio 2.4)

**TJA Score:**
- **≥6 flaws:** Increased risk
- **≥8 flaws:** High risk

**SLS FPPA:**
- **≥15°:** Moderate risk (odds ratio 1.8)
- **≥20°:** High risk (odds ratio 2.7)

---

## 🔮 Future Enhancements

### Phase 2 (Backend Integration)
- [ ] Real AI video processing (computer vision)
- [ ] User authentication with JWT tokens
- [ ] Database persistence (PostgreSQL/MongoDB)
- [ ] File storage (AWS S3 or similar)
- [ ] Real-time messaging (WebSocket)
- [ ] Email notifications (SendGrid/AWS SES)
- [ ] Push notifications (Firebase Cloud Messaging)

### Phase 3 (Advanced Features)
- [ ] Wearable device integration (heart rate, sleep)
- [ ] GPS-based coach matching
- [ ] Insurance integration
- [ ] Telehealth video consultations
- [ ] Team collaboration tools
- [ ] Advanced analytics dashboard
- [ ] Machine learning model improvements

### Phase 4 (Scale & Expansion)
- [ ] Multi-language support
- [ ] Android optimization
- [ ] Tablet/desktop views
- [ ] API for third-party integrations
- [ ] White-label solution for institutions
- [ ] Research partnership portal
- [ ] Clinical trial management

---

## 🐛 Known Limitations

### Current Mock Data Limitations
1. **No Persistence:** All data lost on page refresh
2. **Simulated AI:** Random scores, not real analysis
3. **Pattern-Based Auth:** Email patterns route users, not real login
4. **No File Upload:** Videos not actually uploaded
5. **Static Messaging:** Messages are pre-written, not dynamic
6. **Hardcoded Admin:** Single admin credential hardcoded
7. **No Real-Time:** Updates require page refresh
8. **No Validation:** Limited input validation
9. **Mock Geography:** Louisiana map is visual only
10. **Simulated Delays:** 3-second delays are artificial

### Technical Debt
- Need proper state management (Redux/Zustand)
- Need API layer abstraction
- Need comprehensive error handling
- Need loading states for all async operations
- Need form validation library (Zod + React Hook Form)
- Need test coverage (Jest + React Testing Library)
- Need accessibility audit (WCAG 2.1 AA)

---

## 🔐 Security Considerations

### Current Security Issues (Mock Environment)
- ⚠️ **Hardcoded Admin Credentials** - Replace with environment variables
- ⚠️ **No Password Hashing** - Plain text passwords stored
- ⚠️ **No Rate Limiting** - Vulnerable to brute force
- ⚠️ **No CSRF Protection** - XSS and CSRF vulnerabilities
- ⚠️ **No Input Sanitization** - Injection risks
- ⚠️ **Client-Side Routing** - No server-side validation

### Production Security Requirements
1. **Authentication:**
   - OAuth 2.0 / OpenID Connect
   - JWT tokens with short expiration
   - Refresh token rotation
   - Multi-factor authentication (2FA)

2. **Authorization:**
   - Role-based access control (RBAC)
   - Attribute-based access control (ABAC)
   - Principle of least privilege
   - Permission auditing

3. **Data Protection:**
   - Encryption at rest (AES-256)
   - Encryption in transit (TLS 1.3)
   - HIPAA compliance for health data
   - PII data minimization

4. **Application Security:**
   - Input validation and sanitization
   - Output encoding
   - SQL injection prevention
   - XSS protection
   - CSRF tokens
   - Content Security Policy headers
   - Rate limiting and throttling

5. **Monitoring:**
   - Security event logging
   - Intrusion detection
   - Anomaly detection
   - Regular security audits
   - Penetration testing

---

## 📊 Success Metrics

### Athlete Engagement
- Daily active users
- Video upload frequency
- Streak maintenance rate
- Training compliance percentage
- Risk score improvement over time

### Coach Effectiveness
- Video review turnaround time
- Feedback quality ratings
- Athlete risk reduction under their coaching
- Communication response rate
- Team compliance rates

### PT Clinical Outcomes
- Patient assessment completion rate
- Return-to-sport success rate
- Re-injury rate reduction
- Treatment plan adherence
- Patient satisfaction scores

### Platform Health
- System uptime (target: 99.9%)
- Video processing speed
- User growth rate
- Retention rate (30/60/90 day)
- Net Promoter Score (NPS)

---

## 🤝 Contributing

### Development Guidelines
1. Follow existing code style and conventions
2. Use TypeScript for type safety
3. Follow React best practices and hooks patterns
4. Use Tailwind CSS classes (no inline styles)
5. Component names in PascalCase
6. File names match component names
7. Use existing shadcn/ui components when possible

### Code Structure
- Keep components focused and single-purpose
- Extract reusable logic into custom hooks
- Use composition over inheritance
- Prefer functional components
- Keep files under 500 lines

### Commit Messages
- Use conventional commits format
- Be descriptive and clear
- Reference issues when applicable

---

## 📄 License

Proprietary - All rights reserved

---

## 📞 Support

For questions, issues, or feature requests:
- Review documentation in `/README.md`
- Check `/ADMIN_ACCESS.md` for admin login help
- Review `/PT_FEATURES_GUIDE.md` for PT workflows
- Check `/ADMIN_LOGIN_IMPLEMENTATION.md` for implementation details

---

## 🎯 Current Status

### ✅ Completed Features
- ✅ Complete authentication system
- ✅ Multi-step onboarding (11/10/9 steps)
- ✅ Athlete dashboard (male & female)
- ✅ Female-specific cycle tracking
- ✅ AI video analysis simulation
- ✅ Clinical assessment scoring (LESS/TJA/SLS/COD)
- ✅ Coach dashboard with athlete management
- ✅ Coach video review workflow
- ✅ Coach messaging system
- ✅ Physical therapist dashboard
- ✅ PT triage queue with filtering
- ✅ PT patient management
- ✅ PT clinical assessment recording
- ✅ Admin dashboard with analytics
- ✅ Admin user management
- ✅ Admin audit logging
- ✅ Louisiana map visualization
- ✅ Leaderboard system
- ✅ Find coach feature
- ✅ Resources section
- ✅ Mobile-optimized responsive design
- ✅ Bottom navigation (4 tabs per user type)
- ✅ Profile management
- ✅ Teal gradient branding

### 🚧 In Progress / Mock Data
- 🚧 Backend API integration
- 🚧 Real AI video processing
- 🚧 Database persistence
- 🚧 File upload to cloud storage
- 🚧 Real-time messaging
- 🚧 Email notifications
- 🚧 Production authentication

### 📋 Roadmap
- Phase 2: Backend integration and real AI
- Phase 3: Advanced features and wearables
- Phase 4: Scale, expand, and partnerships

---

## 🙏 Acknowledgments

Built with:
- React & TypeScript
- Tailwind CSS v4.0
- shadcn/ui component library
- Lucide React icons
- Recharts for data visualization

Research based on:
- ACL injury prevention literature
- Biomechanics research
- Clinical assessment validations
- Female athlete health studies

---

**Version:** 1.0.0  
**Last Updated:** November 2, 2025  
**Optimized For:** iPhone 16 Pro Max (430x932px)  

---

**Ready for demo/prototype testing with mock data**  
**Production deployment requires backend integration**
