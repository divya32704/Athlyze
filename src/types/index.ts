// Central type definitions for the application

export type UserType =
  | "male_athlete"
  | "female_athlete"
  | "coach"
  | "physical_therapist"
  | "admin";

export type Gender = "male" | "female" | "prefer_not_to_say";

export interface UserData {
  email: string;
  name: string;
  gender?: Gender;
  lastPeriodDate?: string;
}

export type UploadStatus = "cleared" | "flagged" | "pending";

export type AssessmentType = "LESS" | "TJA" | "SLS";

export type AssessmentStatus = "cleared" | "flagged" | "warning";

export type ItemStatus = "pass" | "fail" | "warning";

export interface AssessmentItem {
  name: string;
  value: string;
  status: ItemStatus;
  description?: string;
}

export interface Assessment {
  type: AssessmentType;
  score: number;
  threshold: number;
  status: AssessmentStatus;
  items: AssessmentItem[];
  coachingCues: string[];
}

export interface CoachFeedback {
  coachName: string;
  coachInitials: string;
  feedbackDate: string;
  feedbackTime: string;
  status: "reviewed" | "pending";
  comments: string;
  recommendations: string[];
}

export interface AnalysisData {
  overallStatus: "cleared" | "flagged" | "warning";
  summary: string;
  assessments: Assessment[];
  coachFeedback?: CoachFeedback;
}

export interface VideoUpload {
  id: string;
  date: string;
  status: UploadStatus;
  timestamp: string;
  exerciseType: string;
  analysisData?: AnalysisData;
}

export type ViewType =
  | "dashboard"
  | "resources"
  | "stories"
  | "leaderboard"
  | "findcoach"
  | "athletes"
  | "patients"
  | "assessments"
  | "users"
  | "analytics"
  | "auditlog"
  | "settings";
