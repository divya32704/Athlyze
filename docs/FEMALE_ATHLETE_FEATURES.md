# Female Athlete Features Guide

## Overview

Female athletes now have access to comprehensive menstrual cycle-based injury prevention features that appear automatically on their dashboard when they select "female" as their gender during signup.

---

## 🎯 How to Access Female Features

### During Signup:
1. Click "Get Started" on landing page
2. Select **"Athlete"** as user type
3. Complete signup steps 1-6 (email, password, affiliation, name)
4. **Step 7: Select "Female" as gender** ← This is the key step!
5. Continue through steps 8-11
6. **Step 12: Enter last menstrual period date** (YYYY-MM-DD format)
7. Complete signup

### Result:
- User is classified as a **female_athlete** in the system
- Dashboard automatically displays all female-specific features
- Features are hidden for male athletes and those who select "prefer not to say"

---

## ✨ Female-Specific Features

### 1. **Cycle Phase Tracking Card** (Collapsible)

**Location:** Below Risk Score Card, above Upload Button

**Features:**
- **Current Phase Display:**
  - 🔴 Menstrual Phase (Days 1-5)
  - 🟢 Follicular Phase (Days 6-13)
  - 🟡 Ovulatory Phase (Days 14-16) - HIGH RISK
  - 🟣 Luteal Phase (Days 17-28)

- **Visual Elements:**
  - Color-coded gradient backgrounds
  - Risk level badge (Low/Moderate/High)
  - Cycle day counter (e.g., "Day 14 of 28")
  - Progress bar showing cycle position
  - Days until next phase

- **Educational Content (Expandable):**
  - **Why This Matters:** Hormonal education about ACL laxity
  - **Training Intensity:** Phase-appropriate recommendations
  - **Training Focus:** What to emphasize in each phase
  - **Recovery Needs:** How much rest is needed
  - **Clinical Research Note:** Appears during ovulatory phase with warning about 30% increased ACL laxity

**Risk Levels by Phase:**
- Menstrual: Low Risk
- Follicular: Low Risk
- Ovulatory: ⚠️ **HIGH RISK** (includes warning icon)
- Luteal: Moderate Risk

---

### 2. **Quick Stats Dashboard**

**Location:** Below Cycle Phase Card

**4 Metric Cards:**

#### Training Readiness
- **Icon:** Activity meter
- **Display:** Percentage (e.g., 82%)
- **Color:** Teal gradient
- **Purpose:** Overall readiness to train based on recovery status

#### Sleep Quality
- **Icon:** Moon
- **Display:** Hours (e.g., 7.5h)
- **Color:** Purple gradient
- **Purpose:** Track sleep from previous night

#### Hydration
- **Icon:** Water droplet
- **Display:** Percentage of daily goal (e.g., 68%)
- **Color:** Blue gradient
- **Purpose:** Monitor daily water intake

#### Injury Prevention Streak
- **Icon:** Flame
- **Display:** Number of days (e.g., 12)
- **Color:** Orange gradient
- **Purpose:** Consecutive days with training/uploads

---

### 3. **Phase-Specific Warm-up Routines** (Collapsible)

**Location:** Below Quick Stats

**Standard Warm-up (15-20 minutes):**
1. Light cardio (5 minutes)
2. Dynamic hip circles (10 reps each direction)
3. Leg swings (10 reps each leg)
4. Walking lunges with rotation (10 reps each leg)
5. Single-leg balance holds (30 seconds each leg)
6. Monster walks with resistance band (10 reps each direction)
7. Squat to overhead reach (10 reps)
8. Lateral bounds - controlled (5 reps each side)

**Extended Warm-up for Ovulatory Phase (20-25 minutes):**
- All standard exercises PLUS:
9. Single-leg Romanian deadlifts (8 reps each leg)
10. Controlled single-leg squats (8 reps each leg)
11. Wobble board balance work (2 minutes)
12. Slow eccentric step-downs (10 reps each leg)

**Special Features:**
- Orange highlighting for additional exercises during high-risk phase
- Warning banner explaining why extended warm-up is critical
- Numbered exercises with duration/rep guidance
- Pro tip section with technique reminders

---

### 4. **Training Intensity Recommendations**

**Displayed within Cycle Phase Card**

#### Menstrual Phase
- **Intensity:** Low to Moderate
- **Focus:** Technique refinement, light neuromuscular training
- **Recovery:** Listen to your body, reduce intensity if experiencing discomfort

#### Follicular Phase
- **Intensity:** Moderate to High
- **Focus:** Maximize strength and power development, plyometrics with proper form
- **Recovery:** Standard protocols, body is energized and ready

#### Ovulatory Phase ⚠️
- **Intensity:** Moderate (EXTRA CAUTION REQUIRED)
- **Focus:** Controlled movements, perfect technique over intensity, avoid max effort plyometrics
- **Recovery:** Extended warm-ups (20-25 min), extra proprioception work

#### Luteal Phase
- **Intensity:** Moderate
- **Focus:** Maintain consistency, careful attention to technique
- **Recovery:** Increased focus on sleep and stress management

---

### 5. **Nutrition Guidance** (Collapsible)

**Location:** Below Warm-up Routines

**Phase-Specific Dietary Recommendations:**

#### Menstrual Phase
✓ Iron-rich foods (spinach, lean red meat, lentils)  
✓ Anti-inflammatory foods (salmon, berries, turmeric)  
✓ Dark chocolate for magnesium  
✓ Stay well-hydrated  

#### Follicular Phase
✓ High-quality protein for muscle building  
✓ Complex carbohydrates for energy  
✓ Colorful vegetables for micronutrients  
✓ Healthy fats from nuts and avocado  

#### Ovulatory Phase
✓ Foods supporting collagen synthesis (bone broth, vitamin C)  
✓ Antioxidant-rich foods (berries, dark leafy greens)  
✓ Omega-3 fatty acids for joint health  
✓ Adequate protein for tissue support  

#### Luteal Phase
✓ Magnesium-rich foods (nuts, seeds, whole grains)  
✓ B-vitamins (eggs, leafy greens, legumes)  
✓ Healthy fats to support hormone production  
✓ Limit sodium to reduce bloating  

**Includes:**
- Nutrition note explaining the importance of phase-based eating
- Green color scheme for health/nutrition theme
- Checkmark bullets for each recommendation

---

## 🔬 Evidence-Based Research

### Hormonal Impact on ACL Risk

**Estrogen & Ligament Laxity:**
- Estrogen receptors exist in the ACL
- Peak estrogen during ovulation reduces collagen synthesis
- Ligament laxity increases by **up to 30%** during ovulatory phase
- Female athletes are **4-6x more likely** to sustain non-contact ACL injuries

**Critical Window:**
- Days 14-16 of cycle (ovulatory phase)
- 3-day high-risk period
- Requires modified training approach

**Research Citations:**
- Studies show neuromuscular training reduces ACL injury risk by 50-70%
- Phase-based training can reduce injury risk in female athletes
- Extended warm-ups improve neuromuscular control during high-risk periods

---

## 📊 Technical Implementation

### Data Flow

1. **Signup:**
   - User selects "female" at Step 7
   - User enters last period date at Step 12
   - SignupFlow passes `{ gender: "female", lastPeriodDate: "YYYY-MM-DD" }` to AuthScreen
   - AuthScreen classifies user as `female_athlete` and passes data to App

2. **App State:**
   - App stores userData with `gender` and `lastPeriodDate`
   - Passes data to Dashboard component as props

3. **Dashboard Rendering:**
   - Dashboard checks `gender === "female"`
   - If true, renders `<WomensDashboardFeatures />` component
   - If false/undefined, features are hidden

### Cycle Calculation Logic

```typescript
const calculateCycleInfo = () => {
  const lastPeriod = new Date(lastPeriodDate);
  const today = new Date();
  const daysSinceLastPeriod = (today - lastPeriod) / (1000 * 60 * 60 * 24);
  const cycleDay = (daysSinceLastPeriod % 28) + 1;
  
  // Determine phase based on cycle day
  if (cycleDay >= 1 && cycleDay <= 5) return "menstrual";
  if (cycleDay >= 6 && cycleDay <= 13) return "follicular";
  if (cycleDay >= 14 && cycleDay <= 16) return "ovulatory";
  return "luteal";
}
```

### Component Structure

```
Dashboard.tsx
  ├── Risk Score Card (universal)
  └── WomensDashboardFeatures.tsx (conditional on gender === "female")
      ├── Cycle Phase Tracking Card (Collapsible)
      │   ├── Phase header with color gradient
      │   ├── Risk badge & progress bar
      │   └── Educational content (expandable)
      │       ├── Hormonal education
      │       ├── Training recommendations
      │       ├── Recovery needs
      │       └── Clinical research note (ovulatory only)
      ├── Quick Stats Dashboard
      │   ├── Training Readiness Card
      │   ├── Sleep Quality Card
      │   ├── Hydration Card
      │   └── Streak Card
      ├── Warm-up Routines (Collapsible)
      │   ├── Standard exercises (8)
      │   ├── Extended exercises (4 additional for ovulatory)
      │   └── Pro tip section
      └── Nutrition Guidance (Collapsible)
          ├── Phase-specific food list
          └── Nutrition note
```

---

## 🎨 Visual Design

### Color Schemes by Phase

- **Menstrual:** Red to Pink gradient (`from-red-500 to-pink-500`)
- **Follicular:** Green to Emerald gradient (`from-green-500 to-emerald-500`)
- **Ovulatory:** Yellow to Orange gradient (`from-yellow-500 to-orange-500`)
- **Luteal:** Purple to Violet gradient (`from-purple-500 to-violet-500`)

### Quick Stats Color Schemes

- **Readiness:** Teal gradient (`from-teal-50 to-cyan-50`)
- **Sleep:** Purple gradient (`from-purple-50 to-violet-50`)
- **Hydration:** Blue gradient (`from-blue-50 to-cyan-50`)
- **Streak:** Orange gradient (`from-orange-50 to-amber-50`)

### Icons (Lucide React)

- Calendar - Cycle tracking
- AlertTriangle - High-risk warnings
- Activity - Training readiness
- Moon - Sleep quality
- Droplets - Hydration
- Flame - Streak counter
- Dumbbell - Training/warm-up
- Utensils - Nutrition
- ChevronDown/Up - Collapsible controls

---

## 🔄 User Experience Flow

### First-Time Female Athlete

1. **Signup:** Select female, enter last period date
2. **First Login:** See empty dashboard with welcome message
3. **After Upload:** Cycle card appears with full features
4. **Ongoing:** Features update daily based on cycle calculation

### Returning Female Athlete

1. **Login:** Dashboard loads with current cycle phase
2. **Phase Updates:** Automatically recalculates based on days since last period
3. **Visual Cues:** Color and risk level change as cycle progresses
4. **High-Risk Alert:** Warning banner during ovulatory phase (Days 14-16)

### Feature Interaction

- **Collapsed by Default:** Warm-up and Nutrition start collapsed to reduce screen clutter
- **Expanded by Default:** Cycle Phase Card starts open for visibility
- **Toggle State:** Click any card header to expand/collapse
- **Smooth Animations:** Collapsible transitions for better UX
- **Mobile Optimized:** All cards fit within 430px iPhone 16 Pro Max width

---

## 🚀 Testing

### Test Accounts

**Female Athlete (High-Risk Phase):**
- Email: `female.athlete@test.com`
- Password: `test123`
- Gender: Female
- Last Period: (Set to 14 days ago for ovulatory phase)

**Female Athlete (Low-Risk Phase):**
- Email: `sarah.jones@test.com`
- Password: `test123`
- Gender: Female
- Last Period: (Set to 7 days ago for follicular phase)

**Male Athlete (Control):**
- Email: `male.athlete@test.com`
- Password: `test123`
- Gender: Male
- Result: No female features visible

### What to Check

1. ✅ Cycle phase calculates correctly based on last period date
2. ✅ Risk level matches phase (High for ovulatory, Low for menstrual/follicular, Moderate for luteal)
3. ✅ Progress bar reflects correct cycle day
4. ✅ Phase colors match design (red/green/yellow/purple)
5. ✅ Quick stats display with proper values
6. ✅ Warm-up routine shows 12 exercises during ovulatory phase vs 8 for other phases
7. ✅ Nutrition recommendations match current phase
8. ✅ Educational content is phase-appropriate
9. ✅ Collapsible cards expand/collapse smoothly
10. ✅ Features completely hidden for male athletes

---

## 📱 Mobile Optimization

- **Max Width:** 430px (iPhone 16 Pro Max)
- **Touch Targets:** 44x44px minimum for all interactive elements
- **Spacing:** 4-unit (16px) gap between cards
- **Typography:** Responsive text sizes that scale appropriately
- **Safe Area:** Respects iOS notch and home indicator
- **Scroll:** Full vertical scroll with fixed header and bottom nav

---

## 🔧 Customization Options

### For Future Development

**Editable Features:**
- Allow users to log actual period start dates
- Adjust cycle length from default 28 days
- Track symptoms by phase
- Log training intensity and compare to recommendations
- Set custom nutrition goals by phase
- Add calendar view of cycle predictions

**Integration Points:**
- Wearable data (sleep, HRV, activity)
- Calendar sync for training planning
- Coach visibility to athlete cycle phase (with permission)
- Automated training plan adjustments
- Push notifications during high-risk periods

---

## 📈 Success Metrics

### Key Performance Indicators

1. **Feature Adoption:**
   - % of female athletes who complete last period date
   - % who expand cycle tracking card daily
   - % who follow warm-up routines

2. **Injury Prevention:**
   - Reduction in ACL injuries during ovulatory phase
   - Compliance with extended warm-ups
   - Risk score trends by cycle phase

3. **Engagement:**
   - Time spent viewing educational content
   - Frequency of checking cycle phase
   - Training adjustments based on phase

4. **User Satisfaction:**
   - Survey responses about feature usefulness
   - Retention rate of female athletes vs male
   - NPS scores for cycle tracking features

---

## ✅ Current Status

### ✅ Completed
- Full cycle phase tracking with 4 phases
- Risk level calculation and display
- Educational content for each phase
- Training intensity recommendations
- Quick stats dashboard (4 metrics)
- Phase-specific warm-up routines (standard + extended)
- Nutrition guidance for all phases
- Collapsible/expandable UI
- Mobile-optimized design
- Gender-based conditional rendering
- Last period date capture in signup
- Data flow from signup → App → Dashboard

### 🚧 Limitations (Mock Data)
- Quick stats (readiness, sleep, hydration) use static mock values
- No actual tracking/logging of these metrics
- Cycle assumes 28-day regularity
- No irregular cycle support
- No manual period logging after signup

### 📋 Future Enhancements
- Real tracking for sleep, hydration, readiness
- Manual period date logging/updates
- Custom cycle length configuration
- Symptom tracking by phase
- Calendar view of cycle predictions
- Coach dashboard integration (see athlete cycle phase)
- Training plan auto-adjustments
- Push notifications for phase changes

---

## 🎓 Educational Value

### Learning Outcomes for Athletes

By using these features, female athletes will:

1. **Understand** the connection between menstrual cycle and injury risk
2. **Recognize** high-risk periods (ovulatory phase)
3. **Modify** training intensity appropriately by phase
4. **Implement** extended warm-ups during peak risk
5. **Optimize** nutrition to support hormonal health
6. **Track** patterns between cycle phase and performance
7. **Communicate** with coaches about training needs
8. **Reduce** ACL injury risk through informed decision-making

### Coach Education

Coaches benefit from understanding:
- Why female athletes may need modified training plans
- The science behind cycle-based injury risk
- How to support female athletes safely
- Evidence-based injury prevention strategies
- When to adjust training intensity/volume

---

**Version:** 1.0.0  
**Last Updated:** November 2, 2025  
**Component:** WomensDashboardFeatures.tsx  
**Integration:** Dashboard.tsx (conditional rendering)  
