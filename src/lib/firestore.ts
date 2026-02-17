import {
  collection,
  doc,
  getDoc,
  getDocFromCache,
  setDoc,
  updateDoc,
  query,
  where,
  getDocs,
  runTransaction,
  Timestamp,
  addDoc,
  orderBy,
} from "firebase/firestore";
import { db } from "./firebase";

export interface UserData {
  uid: string;
  email: string;
  name: string;
  userType: "male_athlete" | "female_athlete" | "coach" | "physical_therapist" | "admin";
  gender?: "male" | "female" | "prefer_not_to_say";
  lastPeriodDate?: string;
  // Athlete fields
  hasACLInjury?: string;
  aclInjuryDate?: string;
  aclRecoveryPhase?: string;
  age?: string;
  weight?: string;
  height?: string;
  experience?: string;
  sports?: string;
  injuries?: string;
  institution?: string;
  location?: string;
  // Coach fields
  teamName?: string;
  coachingLevel?: string;
  // PT fields
  specialties?: string;
  clinicName?: string;
  certifications?: string;
  createdAt: Timestamp;
  updatedAt: Timestamp;
}

// Create or update user document
export const createUserDocument = async (
  uid: string,
  userData: Omit<UserData, "uid" | "createdAt" | "updatedAt">
): Promise<void> => {
  const userRef = doc(db, "users", uid);
  const timestamp = Timestamp.now();

  await setDoc(userRef, {
    uid,
    ...userData,
    createdAt: timestamp,
    updatedAt: timestamp,
  });
};

// Get user document
export const getUserDocument = async (uid: string): Promise<UserData | null> => {
  const userRef = doc(db, "users", uid);
  try {
    // Try server (default behavior)
    const userSnap = await getDoc(userRef);
    if (userSnap.exists()) {
      return userSnap.data() as UserData;
    }
    return null;
  } catch (err: any) {
    // If reading from server fails (e.g., client offline), try cache
    try {
      const cachedSnap = await getDocFromCache(userRef);
      if (cachedSnap.exists()) {
        return cachedSnap.data() as UserData;
      }
      return null;
    } catch (cacheErr) {
      // Re-throw original error for upstream handling if cache also fails
      throw err;
    }
  }
};

// Update user document
export const updateUserDocument = async (
  uid: string,
  updates: Partial<Omit<UserData, "uid" | "createdAt">>
): Promise<void> => {
  const userRef = doc(db, "users", uid);
  await updateDoc(userRef, {
    ...updates,
    updatedAt: Timestamp.now(),
  });
};

// Get user by email
export const getUserByEmail = async (email: string): Promise<UserData | null> => {
  const usersRef = collection(db, "users");
  const q = query(usersRef, where("email", "==", email));
  const querySnapshot = await getDocs(q);

  if (!querySnapshot.empty) {
    return querySnapshot.docs[0].data() as UserData;
  }
  return null;
};

export interface CoachInvite {
  coachId: string;
  teamId?: string;
  coachName?: string;
  createdAt: Timestamp;
  expiresAt?: Timestamp;
  used?: boolean;
  usedBy?: string;
  usedAt?: Timestamp;
}

export interface InviteCode {
  id?: string;
  code: string;
  createdBy: string;
  maxUses: number;
  usedCount: number;
  expiresAt: number;
  createdAt: number;
  isActive: boolean;
}

export interface AnalyticsEvent {
  id?: string;
  eventType: 'invite_generated' | 'invite_used' | 'athlete_linked' | 'invite_expired';
  userId: string;
  metadata: Record<string, any>;
  timestamp: number;
}

// Analytics Event Logging
export async function logAnalyticsEvent(
  eventType: AnalyticsEvent['eventType'],
  userId: string,
  metadata: Record<string, any> = {}
): Promise<void> {
  try {
    await addDoc(collection(db, 'analyticsEvents'), {
      eventType,
      userId,
      metadata,
      timestamp: Date.now(),
    });
  } catch (error) {
    console.error('Error logging analytics event:', error);
  }
}

// Generate a new invite code
export async function generateInviteCode(
  coachId: string,
  maxUses: number = 1,
  expirationDays: number = 7
): Promise<string> {
  const code = Math.random().toString(36).substring(2, 10).toUpperCase();
  const expiresAt = Date.now() + (expirationDays * 24 * 60 * 60 * 1000);

  await addDoc(collection(db, 'inviteCodes'), {
    code,
    createdBy: coachId,
    maxUses,
    usedCount: 0,
    expiresAt,
    createdAt: Date.now(),
    isActive: true,
  });

  // Log analytics event
  await logAnalyticsEvent('invite_generated', coachId, {
    code,
    maxUses,
    expirationDays,
  });

  return code;
}

// Get all invite codes for a coach
export async function getCoachInviteCodes(coachId: string): Promise<InviteCode[]> {
  // Simple query without orderBy to avoid needing a composite index
  const q = query(
    collection(db, 'inviteCodes'),
    where('createdBy', '==', coachId)
  );

  const snapshot = await getDocs(q);
  const codes = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as InviteCode));

  // Filter and sort in JavaScript
  return codes
    .filter(code => code.isActive)
    .sort((a, b) => b.createdAt - a.createdAt); // Sort by createdAt descending
}

// Validate and use an invite code
export async function validateAndUseInviteCode(
  code: string,
  athleteId: string
): Promise<{ coachId: string; coachName?: string }> {
  const q = query(
    collection(db, 'inviteCodes'),
    where('code', '==', code.toUpperCase()),
    where('isActive', '==', true)
  );

  const snapshot = await getDocs(q);

  if (snapshot.empty) {
    throw new Error('Invalid invite code');
  }

  const inviteDoc = snapshot.docs[0];
  const inviteData = inviteDoc.data() as InviteCode;

  // Check expiration
  if (inviteData.expiresAt < Date.now()) {
    await logAnalyticsEvent('invite_expired', inviteData.createdBy, { code });
    throw new Error('Invite code has expired');
  }

  // Check max uses
  if (inviteData.usedCount >= inviteData.maxUses) {
    throw new Error('Invite code has reached maximum uses');
  }

  // Increment usage count
  await updateDoc(doc(db, 'inviteCodes', inviteDoc.id), {
    usedCount: inviteData.usedCount + 1,
  });

  // Get coach information
  const coachDoc = await getDoc(doc(db, 'users', inviteData.createdBy));
  const coachData = coachDoc.data() as UserData;

  // Log analytics
  await logAnalyticsEvent('invite_used', inviteData.createdBy, {
    code,
    athleteId,
    usedCount: inviteData.usedCount + 1,
  });

  return {
    coachId: inviteData.createdBy,
    coachName: coachData?.name,
  };
}

// Link athlete to coach
export async function linkAthleteToCoach(
  athleteId: string,
  coachId: string
): Promise<void> {
  await updateDoc(doc(db, 'users', athleteId), {
    coachId,
    updatedAt: Timestamp.now(),
  });

  // Log analytics
  await logAnalyticsEvent('athlete_linked', coachId, {
    athleteId,
  });
}

// Get analytics events for a coach
export async function getCoachAnalytics(coachId: string): Promise<AnalyticsEvent[]> {
  const q = query(
    collection(db, 'analyticsEvents'),
    where('userId', '==', coachId),
    orderBy('timestamp', 'desc')
  );

  const snapshot = await getDocs(q);
  return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as AnalyticsEvent));
}

/**
 * Join a coach/team using an invite code. Runs transactionally to prevent double-use.
 * Assumes invites are stored in `coach_invites` with docId = code.
 */
export const joinCoachByCode = async (uid: string, code: string): Promise<CoachInvite> => {
  const inviteRef = doc(db, "coach_invites", code);
  const userRef = doc(db, "users", uid);

  return await runTransaction(db, async (transaction) => {
    const inviteSnap = await transaction.get(inviteRef);
    if (!inviteSnap.exists()) {
      throw new Error("Invite code not found");
    }

    const inviteData = inviteSnap.data() as CoachInvite;

    if (inviteData.used) {
      throw new Error("Invite code has already been used");
    }

    if (inviteData.expiresAt && inviteData.expiresAt.toMillis() < Timestamp.now().toMillis()) {
      throw new Error("Invite code has expired");
    }

    const now = Timestamp.now();
    const userSnap = await transaction.get(userRef);
    if (!userSnap.exists()) {
      transaction.set(userRef, {
        uid,
        coachId: inviteData.coachId,
        teamId: inviteData.teamId || null,
        createdAt: now,
        updatedAt: now,
      });
    } else {
      transaction.update(userRef, {
        coachId: inviteData.coachId,
        teamId: inviteData.teamId || null,
        updatedAt: now,
      });
    }

    transaction.update(inviteRef, {
      used: true,
      usedBy: uid,
      usedAt: now,
    });

    return inviteData;
  });
};
