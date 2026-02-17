# 🔧 Signup & Dashboard Issue Troubleshooting

## Issue: Dashboard Not Showing After Creating Account

If you complete the signup flow but the dashboard doesn't appear, follow these debugging steps:

---

## 🛠️ Step 1: Open Developer Console

**Chrome/Edge/Firefox:**
- Press `F12` (Windows/Linux)
- Press `Cmd + Option + I` (Mac)

**Safari:**
- Press `Cmd + Option + C` (Mac)
- Or go to: Safari → Preferences → Advanced → Check "Show Develop menu"
- Then: Develop → Show JavaScript Console

---

## 🔍 Step 2: Watch Console During Signup

### **What to Look For:**

As you complete the signup, you should see these messages in order:

1. **When you complete the last step:**
   ```
   🎯 completeSignup() called for userType: athlete
   ```
   (or "coach" or "physical_therapist")

2. **Then immediately:**
   ```
   📞 Calling onComplete for athlete...
   ```

3. **Then:**
   ```
   🎉 Signup completed with data: {email: "...", name: "...", userType: "athlete", ...}
   ```

4. **Then:**
   ```
   ✅ Calling onLogin with userType: male_athlete (or female_athlete)
   ```

5. **Finally:**
   ```
   🔐 handleLogin called: {type: "male_athlete", isSignup: true, user: {...}}
   ✅ User authenticated: {type: "male_athlete", isNewUser: true, userData: {...}}
   ```

---

## ❌ Common Issues & Solutions

### Issue 1: No Console Messages
**Problem:** Nothing appears in the console  
**Solution:** 
- Make sure the console tab is open BEFORE you click the final signup button
- Try refreshing the page and starting signup again
- Check if JavaScript is enabled in your browser

---

### Issue 2: Signup Completes But Stops at "Calling onComplete"
**Problem:** You see "📞 Calling onComplete..." but nothing after  
**Solution:**
- There's a connection issue between SignupFlow and AuthScreen
- Refresh the page and try again
- Clear browser cache (Ctrl+Shift+Delete)

---

### Issue 3: "handleLogin called" Shows But No Dashboard
**Problem:** You see all the console messages but dashboard still doesn't show  
**Solution:**
- Check if `isSignup: true` and `isNewUser: true` in the logs
- If they're `false`, there's a state issue
- Try hard refresh: `Ctrl+Shift+R` (Windows) or `Cmd+Shift+R` (Mac)

---

### Issue 4: Stops at a Specific Step in Signup
**Problem:** You can't proceed past a certain question  
**Solution:**

**For Athletes (11 steps):**
1. User type selection
2. Email
3. Password (must be 6+ characters)
4. Affiliated? (yes/no)
5. Institution (if affiliated = yes)
6. Full name
7. Gender
8. Age, weight, height
9. Experience level
10. Sports
11. Previous injuries
12. Last period date (ONLY if gender = female)

**For Coaches (10 steps):**
1. User type selection
2. Email
3. Password
4. Affiliated?
5. Institution (if affiliated)
6. Full name
7. Gender
8. Location (ZIP code)
9. Sports coached
10. Team name, level, years

**For Physical Therapists (9 steps):**
1. User type selection
2. Email
3. Password
4. Affiliated?
5. Institution (if affiliated)
6. Full name
7. Location (no gender step for PTs)
8. Specialties
9. Clinic, certifications, years

---

## 🧪 Test the Signup Flow

### Quick Test - Athlete Signup:

1. Click "Get Started"
2. Select "Athlete"
3. Email: `test@example.com`
4. Password: `test123`
5. Affiliated: "No"
6. Name: `Test User`
7. Gender: "Male"
8. Age: `20`, Weight: `150`, Height: `5'10"`
9. Experience: `Intermediate`
10. Sports: `Soccer, Basketball`
11. Injuries: `None`
12. (If female: Last period date)

**Expected Result:** Dashboard should appear immediately after last step

---

## 🔬 Advanced Debugging

### Check React State

In the console, after attempting signup, type:
```javascript
// This won't work in production, but helps during development
console.log(window.location)
```

You should NOT see any errors like:
- `Cannot read property 'onLogin' of undefined`
- `setIsAuthenticated is not a function`
- `Maximum update depth exceeded`

---

## 📸 What Should Happen

**Before Signup:**
- You see the landing page with logo
- "Get Started" and "I Already Have an Account" buttons

**During Signup:**
- Progress bar at top showing completion %
- Each step shows clearly (11 for athletes, 10 for coaches, 9 for PTs)
- "Next" button proceeds to next step
- "Back" button goes to previous step

**After Signup:**
- Screen should IMMEDIATELY change to dashboard
- You should see:
  - Header with "Welcome [Your Name]"
  - Risk score card (empty for new users)
  - Upload button
  - Bottom navigation tabs

**If you see the landing page or login screen again, the signup failed!**

---

## 🆘 If Nothing Works

### Try These Steps:

1. **Clear All Browser Data:**
   - Open browser settings
   - Clear browsing data
   - Select "All time"
   - Check: Cookies, Cache, Site data
   - Clear and restart browser

2. **Try Different Browser:**
   - If using Chrome, try Firefox
   - If using Safari, try Chrome
   - Incognito/Private mode

3. **Check Browser Compatibility:**
   - Requires modern browser (Chrome 90+, Firefox 88+, Safari 14+)
   - JavaScript must be enabled
   - Cookies must be enabled

4. **Verify No Browser Extensions Blocking:**
   - Disable ad blockers
   - Disable privacy extensions
   - Disable form autofill extensions
   - Try in Incognito/Private mode

---

## ✅ Successful Signup Checklist

After signup, you should see:

- [ ] Dashboard screen (not auth screen)
- [ ] Your name in the header
- [ ] "Welcome [Name]" text (not "Welcome back")
- [ ] Bottom navigation with 4 tabs
- [ ] No error messages
- [ ] No blank screen
- [ ] Can click navigation tabs

---

## 🐛 Known Issues

### Issue: Gender Selection Causes PT Signup to Fail
**Status:** Fixed - PTs no longer have gender step (they skip from name to location)

### Issue: Last Period Date Required for Male Athletes
**Status:** Fixed - Last period date only shown for female athletes

### Issue: Can't Proceed Without Institution
**Status:** Fixed - Institution step is skipped if "Not affiliated" is selected

---

## 💬 Reporting Issues

If the issue persists, note these details:

1. **What step did you get stuck on?**
2. **What messages appear in console?**
3. **What browser are you using?**
4. **Screenshot of the screen where you're stuck**
5. **Any error messages (red text in console)**

Share these details with your team for faster debugging!

