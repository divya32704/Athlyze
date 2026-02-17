# Invite System Setup Guide

This guide explains how to implement and deploy the new secure invite code system with analytics.

## What's Been Implemented

### 1. **Enhanced Firestore Functions** (`src/lib/firestore.ts`)
- `generateInviteCode()` - Creates invite codes with custom expiration and usage limits
- `validateAndUseInviteCode()` - Validates codes before use and returns coach info
- `linkAthleteToCoach()` - Links athlete to coach after confirmation
- `getCoachInviteCodes()` - Retrieves all active codes for a coach
- `logAnalyticsEvent()` - Logs all invite-related events
- `getCoachAnalytics()` - Retrieves analytics for a coach

### 2. **New Components**

#### InviteCodeManager (`src/components/InviteCodeManager.tsx`)
- Generate invite codes with custom settings
- Set max uses (1-∞)
- Set expiration (1-365 days)
- View all active codes
- Copy codes to clipboard
- See usage stats per code

#### ConfirmAthleteCoachLink (`src/components/ConfirmAthleteCoachLink.tsx`)
- Confirmation dialog before linking athlete to coach
- Shows coach name for transparency
- Prevents accidental connections

#### AnalyticsDashboard (`src/components/AnalyticsDashboard.tsx`)
- Overview stats (invites generated, used, athletes linked, expired)
- Recent activity feed
- Usage rate calculations

### 3. **Updated Components**

#### ConnectCoachSheet (`src/components/ConnectCoachSheet.tsx`)
- Now validates invite codes before connecting
- Shows confirmation modal with coach name
- Uses new `validateAndUseInviteCode()` function
- Requires `athleteId` prop

#### InviteAthletesSheet (`src/components/InviteAthletesSheet.tsx`)
- Integrated InviteCodeManager component
- Shows both legacy permanent codes and new advanced codes

### 4. **Firestore Security Rules** (`firestore.rules`)
- Only coaches/admins can create invite codes
- Only authenticated users can read codes (for validation)
- Only code creators can mark codes as used
- Analytics events are protected
- User updates restricted to owners or coaches/admins

## Deployment Steps

### Step 1: Deploy Firestore Security Rules

```bash
# Install Firebase CLI if you haven't already
npm install -g firebase-tools

# Login to Firebase
firebase login

# Initialize Firebase in your project (if not already done)
firebase init firestore

# Deploy the rules
firebase deploy --only firestore:rules
```

### Step 2: Create Firestore Indexes

You'll need to create composite indexes for the queries. Run your app and Firebase will provide links to create these indexes automatically, or create them manually:

**Index 1: inviteCodes collection**
- Collection: `inviteCodes`
- Fields:
  - `createdBy` (Ascending)
  - `isActive` (Ascending)
  - `createdAt` (Descending)

**Index 2: analyticsEvents collection**
- Collection: `analyticsEvents`
- Fields:
  - `userId` (Ascending)
  - `timestamp` (Descending)

### Step 3: Update User Type Field

Ensure your user documents have a `userType` field that matches one of these values:
- `"coach"`
- `"admin"`
- `"male_athlete"`
- `"female_athlete"`
- `"physical_therapist"`

The security rules rely on this field.

### Step 4: Integrate Components

#### For Coach Dashboard

Add the InviteCodeManager to your coach view:

```tsx
import { InviteCodeManager } from '@/components/InviteCodeManager';

// In your coach dashboard or settings
<InviteCodeManager coachId={user.uid} />
```

#### For Athlete Connection Flow

Update ConnectCoachSheet usage to include athleteId:

```tsx
import { ConnectCoachSheet } from '@/components/ConnectCoachSheet';

<ConnectCoachSheet
  isOpen={isOpen}
  onClose={onClose}
  onConnect={handleConnect}
  athleteId={user.uid} // Add this prop
  connectedCoaches={connectedCoaches}
/>
```

#### For Analytics

Add the analytics dashboard to your coach view:

```tsx
import { AnalyticsDashboard } from '@/components/AnalyticsDashboard';

// In your coach dashboard or analytics page
<AnalyticsDashboard coachId={user.uid} />
```

## Usage Guide

### For Coaches

#### Creating Invite Codes

1. Go to the "Invite Athletes" section
2. Scroll to "Advanced Invite Codes"
3. Set max uses (e.g., 1 for single use, 10 for team invite)
4. Set expiration days (e.g., 7 days)
5. Click "Generate Code"
6. Copy the code and share with athletes

#### Viewing Analytics

1. Access the Analytics Dashboard
2. View stats:
   - Total invites generated
   - Invites used (with usage rate)
   - Athletes successfully linked
   - Expired codes
3. Review recent activity feed

### For Athletes

#### Connecting to a Coach

1. Open the "Connect with Coach" dialog
2. Enter the invite code from your coach
3. Choose your data sharing permissions
4. Click "Connect with Coach"
5. Review the confirmation dialog showing coach name
6. Click "Confirm Link" to complete connection

## Security Features

✅ **Server-side validation** - Codes validated before use
✅ **Expiration enforcement** - Expired codes automatically rejected
✅ **Usage limits** - Codes can't exceed max uses
✅ **Confirmation required** - Athletes must confirm before linking
✅ **Analytics logging** - All actions tracked for audit
✅ **Role-based access** - Only coaches/admins can create codes
✅ **Firestore rules** - Database-level security enforcement

## Event Types

The system logs these analytics events:

- `invite_generated` - When a coach creates a new code
- `invite_used` - When an athlete validates a code
- `athlete_linked` - When an athlete confirms connection
- `invite_expired` - When someone tries to use an expired code

## Troubleshooting

### "Permission denied" errors
- Check that user has correct `userType` field in Firestore
- Verify security rules are deployed
- Ensure user is authenticated

### "Missing indexes" errors
- Click the link in the error message to create indexes
- Or create them manually in Firebase Console

### Codes not appearing
- Check that `coachId` prop is passed correctly
- Verify the coach is authenticated
- Check browser console for errors

## Migration from Old System

The new system coexists with the old permanent coach codes. You can:

1. Keep using permanent codes in `coach_invites` collection
2. Use new advanced codes in `inviteCodes` collection
3. Gradually migrate to new system

Both systems will work simultaneously.

## Next Steps

1. Deploy Firestore rules
2. Create required indexes
3. Test invite code generation
4. Test athlete connection flow
5. Verify analytics are logging correctly
6. Train coaches on new system

## Support

If you encounter issues:
1. Check browser console for errors
2. Verify Firestore rules are deployed
3. Check indexes are created
4. Ensure user roles are correct
