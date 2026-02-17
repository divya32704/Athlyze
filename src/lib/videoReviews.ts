import { db } from "./firebase";
import { collection, query, where, onSnapshot, addDoc, updateDoc, doc } from "firebase/firestore";

export interface VideoReview {
  id: string;
  athleteId: string;
  coachId: string;
  videoId: string;
  exercise: string;
  status: "flagged" | "under_review" | "cleared";
  lessScore: number;
  slsScore: number;
  date: string;
  time: string;
  reviewNotes?: string;
  reviewedAt?: string;
}

export const listenToAthleteVideos = (
  athleteId: string,
  callback: (videos: VideoReview[]) => void
) => {
  const q = query(collection(db, "videoReviews"), where("athleteId", "==", athleteId));

  return onSnapshot(q, (snapshot) => {
    const videos = snapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    })) as VideoReview[];
    callback(videos);
  });
};

export const listenToPendingCoachReviews = (
  coachId: string,
  callback: (videos: VideoReview[]) => void
) => {
  const q = query(
    collection(db, "videoReviews"),
    where("coachId", "==", coachId),
    where("status", "==", "flagged")
  );

  return onSnapshot(q, (snapshot) => {
    const videos = snapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    })) as VideoReview[];
    callback(videos);
  });
};

export const submitVideoReview = async (videoId: string, reviewNotes: string) => {
  const videoRef = doc(db, "videoReviews", videoId);
  await updateDoc(videoRef, {
    status: "under_review",
    reviewNotes,
    reviewedAt: new Date().toISOString(),
  });
};

export const clearVideo = async (videoId: string) => {
  const videoRef = doc(db, "videoReviews", videoId);
  await updateDoc(videoRef, {
    status: "cleared",
    reviewedAt: new Date().toISOString(),
  });
};
