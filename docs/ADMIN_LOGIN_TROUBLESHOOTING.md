# 🔧 Admin Login Troubleshooting Guide

## ⚠️ Can't Access Admin Dashboard? Follow These Steps:

### Step 1: Use the Correct Screen
❌ **DON'T** click "Get Started" (signup flow)  
✅ **DO** click "I Already Have an Account" (login screen)

---

### Step 2: Enter EXACT Credentials

Copy and paste these (avoid typing to prevent errors):

**Email:**
```
adminathlyze@gmail.com
```

**Password:**
```
admin1
```

---

### Step 3: Common Mistakes to Avoid

#### ❌ Email Mistakes:
- `admin@athlyze.com` ← Wrong (missing letters)
- `admin.athlyze@gmail.com` ← Wrong (has extra dot)
- `adminathlyze @gmail.com` ← Wrong (has space)
- `ADMINATHLYZE@GMAIL.COM` ← This is OK (case doesn't matter for email)

#### ❌ Password Mistakes:
- `Admin1` ← Wrong (capital A)
- `admin` ← Wrong (missing the 1)
- `admin 1` ← Wrong (has space)
- `admin01` ← Wrong (should be just "1" not "01")

#### ✅ Correct:
- Email: `adminathlyze@gmail.com` (all lowercase, no spaces, no dots in "adminathlyze")
- Password: `admin1` (lowercase, no spaces)

---

### Step 4: Clear Your Browser

If still not working:

**Chrome/Edge:**
1. Press `Ctrl + Shift + Delete` (Windows) or `Cmd + Shift + Delete` (Mac)
2. Select "All time"
3. Check "Cached images and files"
4. Click "Clear data"
5. Refresh the page with `F5` or `Cmd + R`

**Safari:**
1. Press `Cmd + Option + E`
2. Refresh with `Cmd + R`

---

### Step 5: Check Developer Console

1. Press `F12` (Windows) or `Cmd + Option + I` (Mac)
2. Click "Console" tab
3. Try logging in
4. Look for a message that says:
   - `✅ Admin login successful!` ← Good, admin login worked
   - Or check the debug info to see what's wrong

**What to look for in the console:**
```
Login attempt: {
  email: "adminathlyze@gmail.com",
  emailLower: "adminathlyze@gmail.com",
  passwordLength: 6,
  isAdminEmail: true,  ← Should be true
  isAdminPassword: true ← Should be true
}
```

If `isAdminEmail` or `isAdminPassword` is **false**, you have a typo!

---

### Step 6: Try Copy-Paste Method

**The Safest Way (No Typing Errors):**

1. Go to login screen
2. For the **email field**:
   - Copy this EXACTLY: `adminathlyze@gmail.com`
   - Click in the email box
   - Paste (Ctrl+V or Cmd+V)
3. For the **password field**:
   - Copy this EXACTLY: `admin1`
   - Click in the password box
   - Paste (Ctrl+V or Cmd+V)
4. Click "Log In"

---

### Step 7: Verify You're on the Right Page

**You should see:**
- "Welcome Back" as the title
- "Log in to continue your ACL injury prevention journey" as subtitle
- Email input field
- Password input field
- "Log In" button (teal/cyan gradient)
- "Back" button

**If you see "Who are you?" instead:**
- You're on the signup screen (wrong!)
- Click "Back" until you reach the landing page
- Then click "I Already Have an Account"

---

## 🎯 Quick Checklist

Before asking for help, verify:

- [ ] I'm on the LOGIN screen (not signup)
- [ ] Email is: `adminathlyze@gmail.com` (no typos)
- [ ] Password is: `admin1` (lowercase, with the number 1)
- [ ] I've tried copy-pasting the credentials
- [ ] I've cleared my browser cache
- [ ] I checked the developer console for errors

---

## 🆘 Still Not Working?

**Try these alternative methods:**

### Method 1: Try a Different Browser
- If using Chrome, try Firefox or Safari
- If using Safari, try Chrome
- Sometimes browser extensions block logins

### Method 2: Use Incognito/Private Mode
1. Open an Incognito/Private window
2. Navigate to the app
3. Click "I Already Have an Account"
4. Enter credentials

### Method 3: Check the URL
- Make sure you're on the correct app URL
- No extra `/` or paths in the URL
- Should be the base URL of the deployed app

---

## 📸 Screenshot Guide

**What the login screen should look like:**
1. Athlyze logo (icon) at top
2. "Welcome Back" heading
3. Two input fields (Email and Password)
4. Teal gradient "Log In" button
5. "Back" button below

**If your screen looks different, you're in the wrong place!**

---

## 💡 Test Other Accounts First

To verify the login system is working, try these test accounts:

**Test Coach Account:**
- Email: `luis.enrique@test.com`
- Password: `password123`
- Should take you to Coach Dashboard

**Test Athlete Account:**
- Email: `test@example.com`
- Password: `password123`
- Should take you to Athlete Dashboard

If these work but admin doesn't, check your admin credentials again!

---

## 🔐 The Credentials ONE MORE TIME

Copy from here (select and copy the text inside the boxes):

**EMAIL:**
```
adminathlyze@gmail.com
```

**PASSWORD:**
```
admin1
```

**Breakdown:**
- admin + athlyze + @gmail.com (no spaces, no dots)
- admin + 1 (lowercase 'a', lowercase 'd', then the number 1)

---

## ✅ Success Indicators

You'll know it worked when:
1. The screen changes to the Admin Dashboard
2. You see 4 tabs at the bottom: Dashboard, Users, Analytics, Settings
3. The top shows "System Overview" or admin-specific content
4. No error messages appear

---

**Need more help?** Share a screenshot of your login screen and any error messages in the group chat!

