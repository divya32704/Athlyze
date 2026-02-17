# Testing Female Athlete Features - Quick Guide

## 🧪 How to Test

### Option 1: Sign Up as a New Female Athlete (Recommended)

1. **Start Fresh**
   - Clear your browser cache or open in incognito mode
   - Go to the app homepage

2. **Click "Get Started"**

3. **Step 1: Select "Athlete"**
   - Choose the "Athlete" option with User icon

4. **Steps 2-6: Complete Basic Info**
   - Email: Use any email (e.g., `sarah.athlete@test.com`)
   - Password: Any password with 6+ characters (e.g., `test123`)
   - Affiliated: Select "Yes" or "No"
   - Institution: Enter if affiliated (e.g., "State University")
   - Name: Enter your full name (e.g., "Sarah Johnson")

5. **Step 7: SELECT "FEMALE" ⚠️ THIS IS THE KEY STEP**
   - Choose **Female** from the gender options
   - This triggers all female-specific features

6. **Step 8: Physical Details**
   - Age: e.g., "22"
   - Weight: e.g., "140 lbs"
   - Height: e.g., "5'6\""

7. **Step 9: Experience**
   - e.g., "5 years"

8. **Step 10: Sports & Injuries**
   - Sports: e.g., "Soccer, Basketball"
   - Injuries: Optional

9. **Step 11: Last Menstrual Period Date ⚠️ IMPORTANT**
   - Click the date input
   - **For HIGH RISK (Ovulatory Phase):** Select a date 14 days ago
   - **For LOW RISK (Follicular Phase):** Select a date 10 days ago
   - **For MODERATE RISK (Luteal Phase):** Select a date 20 days ago
   - Or leave blank for default (Follicular phase, day 10)

10. **Complete Signup**
    - Click "Complete Signup"
    - You should see the female-specific features immediately!

---

### Option 2: Quick Login as Female Athlete (For Testing)

1. **Login with a test account**
   - Email: `female.athlete@test.com` or `sarah.jones@test.com`
   - Password: Any 6+ character password (e.g., `test123`)

2. **Result:** 
   - The system will automatically detect "female" in the email
   - Mock data will be set with:
     - Gender: Female
     - Last Period: 14 days ago (Ovulatory phase - HIGH RISK)

---

## ✅ What You Should See

### On Dashboard (for Female Athletes):

1. **Current Phase Card**
   - White card showing phase name (e.g., "Follicular Phase")
   - Risk badge (Low/Moderate/High Risk)
   - "Day X of cycle • Day X of phase"
   - Cycle Progress bar showing "Day X/28"

2. **Recommended Training Intensity Card**
   - Lightning bolt (⚡) icon
   - Intensity Level (e.g., "Moderate to High")
   - Focus Area with specific activities
   - Blue box with Recovery Needs

3. **Phase-Specific Warm-up Card**
   - Activity icon
   - List of warm-up exercises with durations
   - 4 exercises for most phases
   - 7 exercises for ovulatory phase (HIGH RISK)

### These Should NOT Appear:
- For male athletes
- For athletes who selected "prefer not to say"
- For coaches
- For physical therapists

---

## 🔍 Debugging Console Logs

Open browser Developer Tools (F12) → Console tab

You should see:
```
Dashboard - Gender: female | Is Female: true | Last Period: 2025-10-19
WomensDashboardFeatures rendered - lastPeriodDate: 2025-10-19
```

If you see:
```
Dashboard - Gender: undefined | Is Female: false | Last Period: undefined
```
Then the gender data is not being passed correctly.

---

## 🎯 Testing Different Cycle Phases

### Test Menstrual Phase (Days 1-5) - LOW RISK
- Last Period Date: **Today or 1-4 days ago**
- Expected Results:
  - Phase: "Menstrual Phase"
  - Risk Badge: "Low Risk" (green)
  - Intensity: "Low to Moderate"
  - Focus: "Light cardio, yoga, mobility work"
  - 4 warm-up exercises

### Test Follicular Phase (Days 6-13) - LOW RISK
- Last Period Date: **10 days ago**
- Expected Results:
  - Phase: "Follicular Phase"  
  - Risk Badge: "Low Risk" (green)
  - Intensity: "Moderate to High"
  - Focus: "Strength training, power development, plyometrics"
  - 5 warm-up exercises

### Test Ovulatory Phase (Days 14-16) - HIGH RISK ⚠️
- Last Period Date: **14 days ago**
- Expected Results:
  - Phase: "Ovulatory Phase"
  - Risk Badge: "High Risk" (red)
  - Intensity: "Moderate (Extra Caution)"
  - Focus: "Controlled movements, perfect technique, neuromuscular training"
  - **7 warm-up exercises** (extended for high-risk period)

### Test Luteal Phase (Days 17-28) - MODERATE RISK
- Last Period Date: **20 days ago**
- Expected Results:
  - Phase: "Luteal Phase"
  - Risk Badge: "Moderate Risk" (yellow)
  - Intensity: "Moderate"
  - Focus: "Maintain consistency, technique focus, listen to body"
  - 4 warm-up exercises

---

## 📱 Visual Verification Checklist

- [ ] Current Phase Card appears
- [ ] Correct phase name is displayed
- [ ] Risk badge has appropriate color (green/yellow/red)
- [ ] Cycle day counter shows (e.g., "Day 14 of 28")
- [ ] Progress bar is visible and shows correct percentage
- [ ] Training Intensity Card appears
- [ ] Lightning bolt icon is visible
- [ ] Intensity level matches phase
- [ ] Focus area text is phase-appropriate
- [ ] Recovery needs section appears in blue box
- [ ] Warm-up Card appears
- [ ] Correct number of exercises for phase
- [ ] Exercise durations are aligned right
- [ ] All cards have proper spacing and styling

---

## 🐛 Troubleshooting

### Problem: Female features don't appear after selecting "female"

**Possible Causes:**
1. **Not selecting "Female" at Step 7**
   - Make sure you click the "Female" radio button during signup

2. **Logging in (not signing up)**
   - Login flow uses mock data
   - Use email with "female", "sarah", or "woman" in it
   - Or sign up fresh with Step 7 = Female

3. **Browser cache**
   - Clear cache and cookies
   - Try incognito/private mode

4. **Check Console**
   - Open Developer Tools (F12)
   - Look for: `Dashboard - Gender: female`
   - If undefined, data is not flowing correctly

### Problem: Features appear but wrong cycle phase

**Solution:**
- Check the last period date you entered
- Use the formula: (Today - Last Period Date) % 28 = Cycle Day
- Days 1-5: Menstrual
- Days 6-13: Follicular  
- Days 14-16: Ovulatory
- Days 17-28: Luteal

### Problem: Features appear for male athletes

**This should not happen!**
- Check console for gender value
- Verify Dashboard conditional: `gender === "female"`

---

## 🎨 Expected Visual Design

### Current Phase Card
```
┌─────────────────────────────────────┐
│ Current Phase                       │
│                                     │
│ Follicular Phase    [Low Risk]     │
│ Day 10 of cycle • Day 5 of phase   │
│                                     │
│ Cycle Progress          Day 10/28  │
│ ▓▓▓▓▓▓▓░░░░░░░░░░░░░░░             │
└─────────────────────────────────────┘
```

### Training Intensity Card
```
┌─────────────────────────────────────┐
│ ⚡ Recommended Training Intensity   │
│                                     │
│ Intensity Level                     │
│             Moderate to High        │
│                                     │
│ Focus Area                          │
│ Strength training, power            │
│ development, plyometrics            │
│                                     │
│ ┌─────────────────────────────────┐ │
│ │ 🏃 Recovery Needs               │ │
│ │ Standard - You should feel      │ │
│ │ energized                       │ │
│ └─────────────────────────────────┘ │
└─────────────────────────────────────┘
```

### Warm-up Card
```
┌─────────────────────────────────────┐
│ 🏃 Phase-Specific Warm-up           │
│                                     │
│ Dynamic stretching      8-10 min   │
│ ────────────────────────────────── │
│ Light jogging              5 min   │
│ ────────────────────────────────── │
│ Hip mobility circles       3 min   │
│ ────────────────────────────────── │
│ Walking lunges       2 sets x 10   │
│ ────────────────────────────────── │
│ Lateral band walks   2 sets x 15   │
└─────────────────────────────────────┘
```

---

## ✨ Quick Test Scenarios

### Scenario 1: High-Risk Athlete
**Goal:** Test the extended warm-up during ovulatory phase

1. Sign up as female athlete
2. Set last period: 14 days ago
3. Check dashboard
4. ✅ Should see "Ovulatory Phase" + "High Risk" badge
5. ✅ Should see 7 warm-up exercises (not 4-5)

### Scenario 2: Low-Risk Athlete  
**Goal:** Test standard warm-up during follicular phase

1. Sign up as female athlete
2. Set last period: 10 days ago
3. Check dashboard
4. ✅ Should see "Follicular Phase" + "Low Risk" badge
5. ✅ Should see 5 warm-up exercises

### Scenario 3: Male Athlete Control
**Goal:** Verify features don't appear for males

1. Sign up as athlete
2. Select "Male" at Step 7
3. Check dashboard
4. ✅ Should NOT see any cycle tracking cards
5. ✅ Should only see: Risk Score Card + Upload Button + Chart + Recent Uploads

---

## 📊 Success Criteria

### ✅ Test Passes If:
- [ ] Features appear ONLY for female athletes
- [ ] Cycle phase calculates correctly based on last period date
- [ ] Risk level matches phase (Low/Moderate/High)
- [ ] Training recommendations are phase-appropriate
- [ ] Warm-up exercises change based on phase (4-7 exercises)
- [ ] Progress bar reflects correct cycle day
- [ ] All cards render properly on mobile (430px width)
- [ ] No features appear for male athletes or coaches

### ❌ Test Fails If:
- [ ] Features appear for male athletes
- [ ] Features don't appear for female athletes  
- [ ] Cycle phase is always the same regardless of date
- [ ] Risk level doesn't match phase
- [ ] Warm-up routine doesn't change
- [ ] Console shows errors
- [ ] Gender is undefined in console logs

---

## 🚀 Demo Account Credentials

For quick testing:

**Female Athlete (Ovulatory Phase - High Risk):**
- Email: `female.athlete@test.com`
- Password: `test123`
- Auto-set: Gender = Female, Last Period = 14 days ago

**Female Athlete #2:**
- Email: `sarah.jones@test.com`
- Password: `test123`
- Auto-set: Gender = Female, Last Period = 14 days ago

**Male Athlete (Control):**
- Email: `alex.smith@test.com`
- Password: `test123`
- Result: No female features visible

---

## 📝 Notes

- The cycle calculation assumes a 28-day cycle
- If no last period date is provided, defaults to day 10 (follicular phase)
- Mock data is used for login (signup uses real entered data)
- All dates should be in YYYY-MM-DD format
- Features render immediately on dashboard load (no page refresh needed)

---

**Last Updated:** November 2, 2025  
**Component:** WomensDashboardFeatures.tsx  
**Status:** ✅ Fully Implemented
