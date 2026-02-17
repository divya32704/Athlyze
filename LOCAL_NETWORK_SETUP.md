# 📱 Local Network Setup Guide

Access Athlyze on both your computer and phone on the same WiFi network!

## Quick Start

### 1. Start the Development Server
```bash
npm run dev
```

### 2. Access on Your Devices

#### 💻 On Your Computer (Mac):
- **Localhost**: http://localhost:3000
- **Network**: http://10.0.0.33:3000

#### 📱 On Your Phone:
1. Make sure your phone is connected to the **same WiFi network** as your computer
2. Open your phone's browser (Safari, Chrome, etc.)
3. Go to: **http://10.0.0.33:3000**

## Troubleshooting

### Phone Can't Connect?
- ✅ Check both devices are on the same WiFi
- ✅ Check your Mac's firewall isn't blocking connections:
  - Go to System Settings → Network → Firewall
  - Make sure Node/Terminal is allowed
- ✅ Try restarting the dev server

### Need to Find Your IP Again?
```bash
ipconfig getifaddr en0
```

### Port Already in Use?
The app will automatically try the next available port (3001, 3002, etc.)

## Features That Work on Phone
✅ All dashboard features
✅ Video upload and analysis
✅ Real-time coach notifications
✅ Chat assistant
✅ Resources and training programs
✅ Movement tracking

## Making it Look Better on Phone

The app is already responsive and works great on mobile! The UI automatically adapts to your phone's screen size.

### For Best Mobile Experience:
1. **Add to Home Screen** (iPhone):
   - Tap the Share button in Safari
   - Scroll down and tap "Add to Home Screen"
   - Now it launches like a native app!

2. **Add to Home Screen** (Android):
   - Tap the menu button (⋮)
   - Tap "Add to Home Screen"

## Network URLs

- **Your Computer IP**: `10.0.0.33`
- **Dev Server Port**: `3000`
- **Full Network URL**: `http://10.0.0.33:3000`

---

**Note**: Your IP address may change if you reconnect to WiFi or restart your router. If the connection stops working, run `ipconfig getifaddr en0` again to get your new IP.
