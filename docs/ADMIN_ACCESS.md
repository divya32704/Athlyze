# Admin Dashboard Access Guide

## 🔐 How to Access the Admin Dashboard

The admin dashboard is accessible through a **hidden login system** that doesn't appear in the signup flow.

---

## Admin Credentials

To access the admin dashboard, you must use these **exact credentials**:

- **Email:** `adminathlyze@gmail.com`
- **Password:** `admin1`

---

## Login Process

1. On the landing page, click **"I Already Have an Account"**
2. Enter the admin email: `adminathlyze@gmail.com`
3. Enter the password: `admin1`
4. Click **"Log In"**
5. ✅ You will be automatically redirected to the Admin Dashboard

---

## ⚠️ Important Security Notes

- 🚫 **Admin is NOT shown in the "Who are you?" signup page**
- 🔒 **Both email AND password must match exactly**
  - Email: Case-insensitive (`adminathlyze@gmail.com` = `ADMINATHLYZE@GMAIL.COM`)
  - Password: Case-sensitive (`admin1` ≠ `Admin1`)
- 🔐 **No other credentials will grant admin access**
- ✅ **Only users who know the exact credentials can access the admin dashboard**
- 🎯 **The system automatically detects these specific credentials during login**

---

## How It Works

When you log in with ANY credentials, the system:

1. ✓ Checks if the email is **exactly** `adminathlyze@gmail.com` (case-insensitive)
2. ✓ Checks if the password is **exactly** `admin1` (case-sensitive)
3. ✓ If **BOTH match** → Routes to **Admin Dashboard** 🎉
4. ✗ If not → Routes based on email pattern:
   - Emails with "luis" + "enrique" → Coach Dashboard
   - Emails with "pt" or "therapist" → PT Dashboard
   - All other emails → Athlete Dashboard

---

## Admin Dashboard Features

Once logged in, you'll have access to **4 navigation tabs**:

### 🏠 Dashboard
- Platform overview with key metrics
- Total users, videos analyzed, system health
- Recent user registrations
- System alerts and notifications
- Quick action buttons

### 👥 Users
- **User Management:**
  - View all users (Athletes, Coaches, PTs)
  - Search and filter by name, email, role
  - View detailed user profiles
  - Suspend, activate, or delete users
- **User Analytics:**
  - Track athlete risk scores
  - Monitor coach performance
  - View compliance rates
  - Access permissions management

### 📊 Analytics
- **System Management & Security:**
  - User Access Control
  - AI Risk Score Algorithm Weightings
  - Comprehensive Audit Log
- **High-Level Operational Analytics:**
  - Louisiana Map (geographic distribution)
  - System-Wide Rehab Compliance Rate
  - ACL Incident Count
  - Top Risk Trends Chart (biomechanical factors)
- **Data Visualization:**
  - User growth charts
  - Video analysis trends
  - Risk distribution
  - Export reports functionality

### ⚙️ Settings
- **Platform Configuration:**
  - Notification settings
  - Security configuration
  - Maintenance mode toggle
  - Registration controls
- **System Settings:**
  - Email/SMTP configuration
  - AI analysis parameters
  - Database backup management
  - Risk factor weightings

---

## Troubleshooting

### ❌ Can't Access Admin Dashboard?

**Check these common issues:**

1. ✓ **Email must be exactly:** `adminathlyze@gmail.com`
   - No spaces before or after
   - Spelling matters: "admin**athlyze**" (no dots, no dashes)

2. ✓ **Password must be exactly:** `admin1`
   - Case-sensitive: lowercase 'a', lowercase 'd'
   - No spaces
   - Must be "admin" + "1" (not "admin01" or "admin001")

3. ✓ **Use "I Already Have an Account" button**
   - DO NOT use "Get Started" (signup flow)
   - Admin option is intentionally hidden from signup

4. ✓ **Clear browser cache if stuck**
   - Hard refresh: `Ctrl+Shift+R` (Windows) or `Cmd+Shift+R` (Mac)

### 💡 Testing Other User Types

**Coach Access:**
- Email: Any email containing both "luis" and "enrique"
- Example: `luis.enrique@example.com`
- Password: Any 6+ characters

**Physical Therapist Access:**
- Email: Any email containing "pt" or "therapist"
- Examples: `pt@example.com` or `physicaltherapist@clinic.com`
- Password: Any 6+ characters

**Athlete Access:**
- Email: Any other email address
- Example: `athlete@example.com`
- Password: Any 6+ characters

---

## 🎯 Quick Reference

| Credential | Value |
|-----------|-------|
| **Admin Email** | `adminathlyze@gmail.com` |
| **Admin Password** | `admin1` |
| **Case Sensitivity** | Email: No / Password: Yes |
| **Shown in Signup?** | ❌ No (hidden) |
| **Access Method** | Login screen only |

---

## Security Best Practices

For production deployment:
- 🔒 Change the hardcoded credentials to environment variables
- 🔐 Implement proper authentication (JWT tokens, OAuth)
- 🛡️ Add rate limiting to prevent brute force attacks
- 📝 Log all admin access attempts
- 🔑 Use strong password hashing (bcrypt, argon2)
- 🚨 Enable 2FA (Two-Factor Authentication) for admin accounts

---

## Notes

- Admin users don't appear in athlete leaderboards
- Admin interface is optimized for iPhone 16 Pro Max (430px width)
- All admin actions show toast notifications
- Mock data is currently displayed for demonstration
- The admin option was intentionally removed from the "Who are you?" page for security
