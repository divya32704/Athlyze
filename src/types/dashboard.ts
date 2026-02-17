export interface AthleteData {
  id: string;
  name: string;
  initials: string;
  sport: string;
  grade: string;
  riskScore: number;
  lessScore: number;
  tjaScore: number;
  slsScore: number;
  trendChange: number;
  trend: "improving" | "stable" | "worsening";
  streak: number;
  totalVideos: number;
  flaggedVideos: number;
  color: string;
  status: string;
}

export interface Activity {
  athleteName: string;
  initials: string;
  action: string;
  time: string;
  status: "cleared" | "flagged";
  type: "upload" | "checkin" | "feedback";
}

export interface FlaggedAlert {
  athleteName: string;
  initials: string;
  movement: string;
  severity: "high" | "medium" | "low";
  lessScore: number;
  time: string;
  videoId: string;
}

export interface UpcomingSession {
  title: string;
  type: "team" | "individual" | "review";
  date: string;
  time: string;
  attendees: number;
  location: string;
}

export interface FeedbackDue {
  athleteName: string;
  initials: string;
  videoTitle: string;
  uploadedDate: string;
  dueDate: string;
}

export interface Notification {
  type: "alert" | "milestone" | "feedback" | "system";
  message: string;
  time: string;
  priority: "high" | "medium" | "low";
}

export interface TeamStats {
  totalAthletes: number;
  averageRisk: number;
  improvingCount: number;
  averageImprovement: number;
  weeklyConsistency: number;
  activeStreakCount: number;
}

export interface CoachDashboardProps {
  isFirstTime?: boolean;
  onInviteAthletes?: () => void;
  onReviewReports?: () => void;
  onViewIndividualReports?: () => void;
}
