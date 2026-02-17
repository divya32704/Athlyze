import { db, storage } from "./firebase";
import { ref, uploadBytes, getDownloadURL } from "firebase/storage";
import {
  collection,
  doc,
  setDoc,
  getDoc,
  getDocs,
  query,
  where,
  updateDoc,
  arrayUnion,
  arrayRemove,
} from "firebase/firestore";

// Generate a unique invite code
export const generateInviteCode = (
  userType: "coach" | "physical_therapist",
  userName: string
): string => {
  // Extract first name and format it (remove spaces, special chars, capitalize)
  const firstName = userName.split(" ")[0]
    .replace(/[^a-zA-Z]/g, "")
    .toUpperCase();

  // Generate 4 random digits
  const randomDigits = Math.floor(1000 + Math.random() * 9000).toString();

  return `${firstName}${randomDigits}`;
};

// Create or update invite code for coach/PT
export const setInviteCode = async (
  userId: string,
  userType: "coach" | "physical_therapist",
  userName: string
): Promise<string> => {
  const inviteCode = generateInviteCode(userType, userName);

  await setDoc(
    doc(db, "inviteCodes", inviteCode),
    {
      userId,
      userType,
      createdAt: new Date().toISOString(),
    },
    { merge: true }
  );

  // Also store in user document
  await updateDoc(doc(db, "users", userId), {
    inviteCode,
  });

  return inviteCode;
};

// Get invite code for a user
export const getInviteCode = async (userId: string): Promise<string | null> => {
  const userDoc = await getDoc(doc(db, "users", userId));
  return userDoc.data()?.inviteCode || null;
};

// Connect athlete to coach/PT using invite code with permissions
export const connectWithInviteCode = async (
  athleteId: string,
  inviteCode: string,
  permissions?: {
    streakData: boolean;
    flaggedVideos: boolean;
    riskScore: boolean;
    cycleData: boolean;
    activityHistory: boolean;
  }
): Promise<{ success: boolean; coachData?: any; error?: string }> => {
  try {
    console.log("🔗 Attempting to connect with code:", inviteCode);
    console.log("👤 Athlete ID:", athleteId);

    // Check current user authentication
    const currentUser = await import("./firebase").then(m => m.auth.currentUser);
    if (!currentUser) {
      console.error("❌ No authenticated user");
      return { success: false, error: "You must be logged in to connect" };
    }
    console.log("✅ Authenticated as:", currentUser.uid);

    // Check athlete's user document
    try {
      const athleteDoc = await getDoc(doc(db, "users", athleteId));
      if (athleteDoc.exists()) {
        const athleteData = athleteDoc.data();
        console.log("👤 Athlete data:", {
          name: athleteData.name,
          userType: athleteData.userType,
          email: athleteData.email
        });
      } else {
        console.warn("⚠️ Athlete user document doesn't exist");
      }
    } catch (err: any) {
      console.error("❌ Failed to read athlete document:", err.message);
    }

    // Validate and get coach/PT info from invite code
    console.log("📝 Reading invite code from Firestore...");
    const codeDoc = await getDoc(doc(db, "inviteCodes", inviteCode));

    if (!codeDoc.exists()) {
      console.error("❌ Invite code not found:", inviteCode);
      return { success: false, error: "Invalid invite code" };
    }

    console.log("✅ Invite code found:", codeDoc.data());

    const { userId: coachId, userType } = codeDoc.data();

    // Get coach/PT details
    const coachDoc = await getDoc(doc(db, "users", coachId));
    if (!coachDoc.exists()) {
      return { success: false, error: "Coach not found" };
    }

    const coachData = coachDoc.data();

    // Default permissions if not provided
    const defaultPermissions = {
      streakData: true,
      flaggedVideos: true,
      riskScore: true,
      cycleData: false,
      activityHistory: true,
    };

    const finalPermissions = permissions || defaultPermissions;

    // Create connection in both directions
    // Add athlete to coach's athletes list
    console.log("📝 Adding athlete to coach's list...");
    const coachDocRef = doc(db, "users", coachId);
    const coachDocSnapshot = await getDoc(coachDocRef);

    if (coachDocSnapshot.exists()) {
      await updateDoc(coachDocRef, {
        connectedAthletes: arrayUnion(athleteId),
      });
      console.log("✅ Updated coach document");
    } else {
      // If coach document doesn't have connectedAthletes field, set it
      await setDoc(coachDocRef, {
        connectedAthletes: [athleteId],
      }, { merge: true });
      console.log("✅ Created coach document with athlete");
    }

    // Add coach to athlete's coaches list
    console.log("📝 Adding coach to athlete's list...");
    const athleteDocRef = doc(db, "users", athleteId);
    const athleteDocSnapshot = await getDoc(athleteDocRef);

    if (athleteDocSnapshot.exists()) {
      await updateDoc(athleteDocRef, {
        connectedCoaches: arrayUnion(coachId),
      });
      console.log("✅ Updated athlete document");
    } else {
      // If athlete document doesn't have connectedCoaches field, set it
      await setDoc(athleteDocRef, {
        connectedCoaches: [coachId],
      }, { merge: true });
      console.log("✅ Created athlete document with coach");
    }

    // Create a connection document with permissions
    console.log("📝 Creating connection document...");
    const connectionId = `${coachId}_${athleteId}`;
    await setDoc(doc(db, "connections", connectionId), {
      coachId,
      athleteId,
      connectedAt: new Date().toISOString(),
      status: "active",
      permissions: finalPermissions,
    });
    console.log("✅ Connection document created:", connectionId);

    console.log("✅ Connection created successfully!");
    console.log("📊 Coach:", coachData.name);
    console.log("🎯 Permissions:", finalPermissions);

    return {
      success: true,
      coachData: {
        id: coachId,
        name: coachData.name,
        email: coachData.email,
        userType: coachData.userType,
      },
    };
  } catch (error: any) {
    console.error("❌ Error connecting with invite code:", error);
    const errorMessage = error?.message || "Failed to connect. Please try again.";
    console.error("❌ Error details:", errorMessage);
    return { success: false, error: errorMessage };
  }
};

// Get connected athletes for a coach/PT
export const getConnectedAthletes = async (coachId: string): Promise<any[]> => {
  try {
    const coachDoc = await getDoc(doc(db, "users", coachId));
    const athleteIds = coachDoc.data()?.connectedAthletes || [];

    if (athleteIds.length === 0) return [];

    // Fetch all athlete details
    const athletes = await Promise.all(
      athleteIds.map(async (athleteId: string) => {
        const athleteDoc = await getDoc(doc(db, "users", athleteId));
        if (athleteDoc.exists()) {
          const data = athleteDoc.data();
          return {
            id: athleteId,
            name: data.name,
            email: data.email,
            lastActive: data.lastActive || "Never",
          };
        }
        return null;
      })
    );

    return athletes.filter((a) => a !== null);
  } catch (error) {
    console.error("Error getting connected athletes:", error);
    return [];
  }
};

// Get connected coaches for an athlete
export const getConnectedCoaches = async (athleteId: string): Promise<any[]> => {
  try {
    const athleteDoc = await getDoc(doc(db, "users", athleteId));
    const coachIds = athleteDoc.data()?.connectedCoaches || [];

    if (coachIds.length === 0) return [];

    // Fetch all coach details
    const coaches = await Promise.all(
      coachIds.map(async (coachId: string) => {
        const coachDoc = await getDoc(doc(db, "users", coachId));
        if (coachDoc.exists()) {
          const data = coachDoc.data();
          return {
            id: coachId,
            name: data.name,
            email: data.email,
            userType: data.userType,
            lastActive: data.lastActive || "Never",
          };
        }
        return null;
      })
    );

    return coaches.filter((c) => c !== null);
  } catch (error) {
    console.error("Error getting connected coaches:", error);
    return [];
  }
};

// Disconnect athlete from coach
export const disconnectAthlete = async (coachId: string, athleteId: string): Promise<boolean> => {
  try {
    // Remove athlete from coach's list
    await updateDoc(doc(db, "users", coachId), {
      connectedAthletes: arrayRemove(athleteId),
    });

    // Remove coach from athlete's list
    await updateDoc(doc(db, "users", athleteId), {
      connectedCoaches: arrayRemove(coachId),
    });

    // Update connection status
    await updateDoc(doc(db, "connections", `${coachId}_${athleteId}`), {
      status: "disconnected",
      disconnectedAt: new Date().toISOString(),
    });

    return true;
  } catch (error) {
    console.error("Error disconnecting athlete:", error);
    return false;
  }
};

// ============== MESSAGING SYSTEM ==============

export interface CoachMessage {
  id: string;
  coachId: string;
  athleteId: string;
  message: string;
  type: "general" | "video_review" | "encouragement" | "alert";
  videoId?: string; // Optional reference to a specific video
  createdAt: string;
  read: boolean;
}

// Send message from coach to athlete
export const sendCoachMessage = async (
  coachId: string,
  athleteId: string,
  message: string,
  type: "general" | "video_review" | "encouragement" | "alert" = "general",
  videoId?: string
): Promise<boolean> => {
  try {
    // Validate required parameters
    if (!coachId || !athleteId) {
      console.error("❌ Cannot send message: missing coachId or athleteId", {
        coachId,
        athleteId,
      });
      return false;
    }

    if (!message || !message.trim()) {
      console.error("❌ Cannot send message: message is empty");
      return false;
    }

    const messageId = `${coachId}_${athleteId}_${Date.now()}`;

    const messageData: any = {
      id: messageId,
      coachId,
      athleteId,
      message,
      type,
      createdAt: new Date().toISOString(),
      read: false,
    };

    // Only add videoId if it's provided (Firestore doesn't accept undefined)
    if (videoId) {
      messageData.videoId = videoId;
    }

    console.log("📧 Sending coach message:", {
      messageId,
      coachId,
      athleteId,
      type,
    });

    await setDoc(doc(db, "messages", messageId), messageData);

    console.log("✅ Message sent successfully");
    return true;
  } catch (error) {
    console.error("❌ Error sending coach message:", error);
    return false;
  }
};

// Get messages for an athlete from their coaches
export const getAthleteMessages = async (athleteId: string): Promise<CoachMessage[]> => {
  try {
    const messagesRef = collection(db, "messages");
    const q = query(messagesRef, where("athleteId", "==", athleteId));
    const snapshot = await getDocs(q);

    const messages: CoachMessage[] = [];
    snapshot.forEach((doc) => {
      messages.push(doc.data() as CoachMessage);
    });

    // Sort by most recent first
    return messages.sort(
      (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );
  } catch (error) {
    console.error("Error getting athlete messages:", error);
    return [];
  }
};

// Mark message as read
export const markMessageAsRead = async (messageId: string): Promise<boolean> => {
  try {
    await updateDoc(doc(db, "messages", messageId), {
      read: true,
    });
    return true;
  } catch (error) {
    console.error("Error marking message as read:", error);
    return false;
  }
};

// ============== VIDEO FLAGGING & REVIEW SYSTEM ==============

export interface FlaggedVideo {
  id: string;
  athleteId: string;
  athleteName: string;
  uploadDate: string;
  exerciseType: string;
  flaggedReason: string;
  analysisData: any;
  videoUrl?: string | null;
  videoFileName?: string;
  status: "pending_review" | "reviewed" | "cleared";
  coachReview?: {
    coachId: string;
    coachName: string;
    comments: string;
    reviewedAt: string;
  };
}

// Upload video file to Firebase Storage
export const uploadVideoToStorage = async (
  file: File,
  athleteId: string,
  videoId: string
): Promise<string> => {
  try {
    // Create a storage reference
    const storageRef = ref(storage, `flagged-videos/${athleteId}/${videoId}/${file.name}`);

    console.log("📤 Uploading video to Firebase Storage...");

    // Upload the file
    const snapshot = await uploadBytes(storageRef, file);

    console.log("✅ Video uploaded successfully");

    // Get the download URL
    const downloadURL = await getDownloadURL(snapshot.ref);

    console.log("🔗 Download URL obtained:", downloadURL);

    return downloadURL;
  } catch (error) {
    console.error("❌ Error uploading video:", error);
    throw error;
  }
};

// Save flagged video to Firestore
export const saveFlaggedVideo = async (
  athleteId: string,
  athleteName: string,
  videoData: {
    exerciseType: string;
    flaggedReason: string;
    analysisData: any;
    videoFile?: File;
    videoUrl?: string | null;
    videoFileName?: string;
  }
): Promise<string> => {
  try {
    const videoId = `video_${athleteId}_${Date.now()}`;

    console.log("🎥 Saving flagged video:", {
      videoId,
      athleteId,
      athleteName,
      exerciseType: videoData.exerciseType,
      flaggedReason: videoData.flaggedReason,
    });

    // Upload video file to Storage if provided
    let downloadURL: string | null = null;
    if (videoData.videoFile) {
      try {
        downloadURL = await uploadVideoToStorage(videoData.videoFile, athleteId, videoId);
      } catch (uploadError) {
        console.error("❌ Failed to upload video, continuing without video URL:", uploadError);
        // Continue saving the flagged video data even if upload fails
      }
    }

    // Extract only serializable data from analysisData
    // Avoid saving video blobs, canvas elements, or other non-serializable objects
    const extractSerializableData = (data: any): any => {
      if (!data || typeof data !== 'object') return {};

      const serializable: any = {};

      // Only include primitive types, plain objects, and arrays
      for (const key in data) {
        const value = data[key];

        // Skip functions, video elements, and other non-serializable types
        if (value === null || value === undefined) continue;
        if (typeof value === 'function') continue;
        if (value instanceof HTMLElement) continue;
        if (value instanceof Blob) continue;
        if (typeof value === 'number' && !isFinite(value)) continue;

        // Handle nested objects and arrays
        if (typeof value === 'object') {
          if (Array.isArray(value)) {
            serializable[key] = value.filter(v =>
              typeof v !== 'function' &&
              !(v instanceof HTMLElement) &&
              !(v instanceof Blob)
            );
          } else {
            // For nested objects, only copy primitive values
            try {
              serializable[key] = JSON.parse(JSON.stringify(value));
            } catch (e) {
              console.warn(`Could not serialize field ${key}:`, e);
              continue;
            }
          }
        } else {
          serializable[key] = value;
        }
      }

      return serializable;
    };

    const sanitizedAnalysisData = extractSerializableData(videoData.analysisData);

    const flaggedVideoData: any = {
      id: videoId,
      athleteId,
      athleteName,
      uploadDate: new Date().toISOString(),
      exerciseType: videoData.exerciseType,
      flaggedReason: videoData.flaggedReason,
      analysisData: sanitizedAnalysisData,
      status: "pending_review" as const,
    };

    // Add video URL from Storage upload (priority) or from provided URL
    if (downloadURL) {
      flaggedVideoData.videoUrl = downloadURL;
      flaggedVideoData.videoFileName = videoData.videoFile?.name || 'video.mp4';
    } else if (videoData.videoUrl) {
      flaggedVideoData.videoUrl = videoData.videoUrl;
      flaggedVideoData.videoFileName = videoData.videoFileName || 'video.mp4';
    }

    console.log("📝 Video data to save:", flaggedVideoData);

    try {
      await setDoc(doc(db, "flaggedVideos", videoId), flaggedVideoData);
      console.log("✅ Flagged video saved to Firestore");
    } catch (saveError: any) {
      console.error("❌ Error saving flagged video to Firestore:", saveError);
      console.error("❌ Error code:", saveError.code);
      console.error("❌ Error message:", saveError.message);
      console.error("❌ Attempted data:", JSON.stringify(flaggedVideoData, null, 2));
      throw saveError;
    }

    // Note: Coaches will receive this video in real-time through the VideoReviewSheet listener
    // No need to send separate notification messages
    console.log("✅ Flagged video saved - coaches will see it via real-time listener");
    return videoId;
  } catch (error) {
    console.error("❌ Error saving flagged video:", error);
    throw error;
  }
};

// Get flagged videos for a coach's athletes
export const getCoachFlaggedVideos = async (coachId: string): Promise<FlaggedVideo[]> => {
  try {
    // Get all connected athletes
    const coachDoc = await getDoc(doc(db, "users", coachId));
    const athleteIds = coachDoc.data()?.connectedAthletes || [];

    if (athleteIds.length === 0) return [];

    // Get flagged videos for these athletes
    const videosRef = collection(db, "flaggedVideos");
    const q = query(videosRef, where("athleteId", "in", athleteIds));
    const snapshot = await getDocs(q);

    const videos: FlaggedVideo[] = [];
    snapshot.forEach((doc) => {
      videos.push(doc.data() as FlaggedVideo);
    });

    // Sort by most recent first
    return videos.sort(
      (a, b) => new Date(b.uploadDate).getTime() - new Date(a.uploadDate).getTime()
    );
  } catch (error) {
    console.error("Error getting coach flagged videos:", error);
    return [];
  }
};

// Submit coach review for flagged video
export const submitCoachReview = async (
  videoId: string,
  coachId: string,
  coachName: string,
  athleteId: string,
  comments: string
): Promise<boolean> => {
  try {
    // Update the flagged video with coach review
    await updateDoc(doc(db, "flaggedVideos", videoId), {
      status: "reviewed",
      coachReview: {
        coachId,
        coachName,
        comments,
        reviewedAt: new Date().toISOString(),
      },
    });

    // Send message to athlete about the review
    await sendCoachMessage(
      coachId,
      athleteId,
      comments,
      "video_review",
      videoId
    );

    return true;
  } catch (error) {
    console.error("Error submitting coach review:", error);
    return false;
  }
};

// Get athlete's reviewed videos with coach comments
export const getAthleteReviewedVideos = async (athleteId: string): Promise<FlaggedVideo[]> => {
  try {
    const videosRef = collection(db, "flaggedVideos");
    const q = query(
      videosRef,
      where("athleteId", "==", athleteId),
      where("status", "==", "reviewed")
    );
    const snapshot = await getDocs(q);

    const videos: FlaggedVideo[] = [];
    snapshot.forEach((doc) => {
      videos.push(doc.data() as FlaggedVideo);
    });

    // Sort by most recent first
    return videos.sort(
      (a, b) => new Date(b.uploadDate).getTime() - new Date(a.uploadDate).getTime()
    );
  } catch (error) {
    console.error("Error getting athlete reviewed videos:", error);
    return [];
  }
};
