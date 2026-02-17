import { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Badge } from "./ui/badge";
import { Progress } from "./ui/progress";
import { AthleteDetailSheet } from "./AthleteDetailSheet";
import { SendMessageSheet } from "./SendMessageSheet";
import {
  Users,
  Target,
  TrendingDown,
  Bell,
  Activity,
  AlertCircle,
  Trophy,
  MessageSquare,
  CheckCircle,
  ArrowRight,
  BarChart3,
  Flame,
  Calendar,
  Clock,
} from "lucide-react";
import { toast } from "sonner";
import { collection, query, where, onSnapshot, getDoc, doc } from "firebase/firestore";
import { db } from "../lib/firebase";
import { type FlaggedVideo } from "../lib/connections";

interface CoachDashboardProps {
  isFirstTime?: boolean;
  onInviteAthletes?: () => void;
  onReviewReports?: () => void;
  onViewIndividualReports?: () => void;
  coachId?: string;
  coachName?: string;
}

interface AthleteData {
  id: string;
  name: string;
  initials: string;
  riskScore: number;
  trend: "improving" | "stable" | "worsening";
  streak: number;
  totalVideos: number;
  flaggedVideos: number;
  color: string;
}

export function CoachDashboard({
  isFirstTime = false,
  onInviteAthletes,
  onReviewReports,
  onViewIndividualReports,
  coachId = "",
  coachName = "Coach",
}: CoachDashboardProps) {
  const [selectedAthlete, setSelectedAthlete] = useState<AthleteData | null>(null);
  const [isAthleteDetailOpen, setIsAthleteDetailOpen] = useState(false);
  const [isMessageSheetOpen, setIsMessageSheetOpen] = useState(false);
  const [messageSent, setMessageSent] = useState(false);
  const [flaggedVideos, setFlaggedVideos] = useState<FlaggedVideo[]>([]);
  const [recentFlaggedVideos, setRecentFlaggedVideos] = useState<FlaggedVideo[]>([]);

  // UI state for interactivity
  const [searchTerm, setSearchTerm] = useState("");
  const [viewFilter, setViewFilter] = useState<"all" | "flagged" | "activity" | "sessions">("all");

  // Real-time listener for flagged videos
  useEffect(() => {
    if (!coachId) return;

    const setupListener = async () => {
      try {
        // Get coach's connected athletes
        const coachDoc = await getDoc(doc(db, "users", coachId));
        const athleteIds = coachDoc.data()?.connectedAthletes || [];

        if (athleteIds.length === 0) {
          setFlaggedVideos([]);
          return;
        }

        // Listen for flagged videos in real-time
        const videosRef = collection(db, "flaggedVideos");
        const q = query(
          videosRef,
          where("athleteId", "in", athleteIds),
          where("status", "==", "pending_review")
        );

        const unsubscribe = onSnapshot(
          q,
          (snapshot) => {
            const videos: FlaggedVideo[] = [];
            snapshot.forEach((doc) => {
              videos.push(doc.data() as FlaggedVideo);
            });

            // Sort by most recent first
            videos.sort(
              (a, b) => new Date(b.uploadDate).getTime() - new Date(a.uploadDate).getTime()
            );
            setFlaggedVideos(videos);

            // Keep only the 3 most recent for the dashboard
            setRecentFlaggedVideos(videos.slice(0, 3));

            // Show toast notification for new videos
            if (
              videos.length > 0 &&
              snapshot.docChanges().some((change) => change.type === "added")
            ) {
              const newVideo = snapshot
                .docChanges()
                .find((change) => change.type === "added")
                ?.doc.data() as FlaggedVideo;
              if (newVideo) {
                toast.info(`${newVideo.athleteName} uploaded a flagged video`, {
                  description: `${newVideo.exerciseType} - ${newVideo.flaggedReason}`,
                  duration: 5000,
                });
              }
            }
          },
          (error) => {
            console.error("Error listening to flagged videos:", error);
          }
        );

        return unsubscribe;
      } catch (error) {
        console.error("Error setting up listener:", error);
      }
    };

    const unsubscribePromise = setupListener();

    return () => {
      unsubscribePromise.then((unsubscribe) => {
        if (unsubscribe) unsubscribe();
      });
    };
  }, [coachId]);

  // Sample athlete data for interactions
  const athletesMap: Record<string, AthleteData> = {
    BK: {
      id: "bk1",
      name: "Binit Karki",
      initials: "BK",
      riskScore: 72,
      trend: "stable",
      streak: 6,
      totalVideos: 18,
      flaggedVideos: 1,
      color: "amber",
    },
    NP: {
      id: "np1",
      name: "Nishu Patel",
      initials: "NP",
      riskScore: 52,
      trend: "improving",
      streak: 14,
      totalVideos: 32,
      flaggedVideos: 0,
      color: "green",
    },
    MJ: {
      id: "mj1",
      name: "Maria Jackson",
      initials: "MJ",
      riskScore: 45,
      trend: "improving",
      streak: 7,
      totalVideos: 24,
      flaggedVideos: 0,
      color: "green",
    },
    TC: {
      id: "tc1",
      name: "Tyler Chen",
      initials: "TC",
      riskScore: 68,
      trend: "stable",
      streak: 9,
      totalVideos: 15,
      flaggedVideos: 2,
      color: "amber",
    },
    JL: {
      id: "jl1",
      name: "Jordan Lee",
      initials: "JL",
      riskScore: 48,
      trend: "improving",
      streak: 10,
      totalVideos: 28,
      flaggedVideos: 0,
      color: "green",
    },
    SK: {
      id: "sk1",
      name: "Sarah Kim",
      initials: "SK",
      riskScore: 78,
      trend: "worsening",
      streak: 0,
      totalVideos: 15,
      flaggedVideos: 3,
      color: "red",
    },
    AR: {
      id: "ar1",
      name: "Alex Rodriguez",
      initials: "AR",
      riskScore: 52,
      trend: "improving",
      streak: 5,
      totalVideos: 22,
      flaggedVideos: 1,
      color: "green",
    },
  };

  // Sample data matching the design
  const stats = {
    totalAthletes: 7,
    averageRisk: 59,
    improvingCount: 4,
    averageImprovement: -6.2,
    weeklyConsistency: 82,
    activeStreaks: 5,
  };

  const notifications = [
    {
      type: "alert" as const,
      icon: AlertCircle,
      message: "Binit Karki uploaded a flagged squat video",
      time: "15h ago",
      priority: "high" as const,
      bgColor: "bg-red-50",
      iconBg: "bg-red-100",
      iconColor: "text-red-600",
      borderColor: "border-red-500",
      onClick: () => handleAthleteClick("BK"),
    },
    {
      type: "milestone" as const,
      icon: Trophy,
      message: "Jordan Lee achieved 10-day training streak!",
      time: "3 hours ago",
      priority: "low" as const,
      bgColor: "bg-teal-50",
      iconBg: "bg-teal-100",
      iconColor: "text-teal-600",
      borderColor: "border-teal-500",
      onClick: () => handleAthleteClick("JL"),
    },
    {
      type: "feedback" as const,
      icon: MessageSquare,
      message: "2 video feedbacks are due today",
      time: "4 hours ago",
      priority: "medium" as const,
      bgColor: "bg-amber-50",
      iconBg: "bg-amber-100",
      iconColor: "text-amber-600",
      borderColor: "border-amber-500",
      onClick: () => toast.info("Opening feedback queue..."),
    },
  ];

  const recentActivities = [
    {
      initials: "BK",
      athleteName: "Binit Karki",
      action: "uploaded squat video",
      time: "15h ago",
      status: "flagged" as const,
      bgColor: "bg-red-600",
    },
    {
      initials: "NP",
      athleteName: "Nishu Patel",
      action: "uploaded new squat video",
      time: "12 minutes ago",
      status: "cleared" as const,
      bgColor: "bg-teal-600",
    },
    {
      initials: "MJ",
      athleteName: "Maria Jackson",
      action: "uploaded landing assessment",
      time: "1 hour ago",
      status: "cleared" as const,
      bgColor: "bg-teal-600",
    },
    {
      initials: "TC",
      athleteName: "Tyler Chen",
      action: "uploaded jump mechanics video",
      time: "2 hours ago",
      status: "flagged" as const,
      bgColor: "bg-red-600",
    },
    {
      initials: "JL",
      athleteName: "Jordan Lee",
      action: "completed weekly check-in",
      time: "4 hours ago",
      status: "cleared" as const,
      bgColor: "bg-teal-600",
    },
    {
      initials: "SK",
      athleteName: "Sarah Kim",
      action: "uploaded movement screening",
      time: "5 hours ago",
      status: "flagged" as const,
      bgColor: "bg-red-600",
    },
  ];

  const flaggedAlerts = [
    {
      initials: "SK",
      athleteName: "Sarah Kim",
      movement: "Excessive knee valgus during landing",
      severity: "HIGH" as const,
      lessScore: 8,
      time: "5 hours ago",
      borderColor: "border-red-300",
      badgeVariant: "destructive" as const,
      bgColor: "bg-red-600",
    },
    {
      initials: "TC",
      athleteName: "Tyler Chen",
      movement: "Insufficient knee flexion on squat",
      severity: "MEDIUM" as const,
      lessScore: 6,
      time: "2 hours ago",
      borderColor: "border-amber-300",
      badgeVariant: "secondary" as const,
      bgColor: "bg-amber-600",
    },
    {
      initials: "AR",
      athleteName: "Alex Rodriguez",
      movement: "Lateral trunk lean detected",
      severity: "LOW" as const,
      lessScore: 5,
      time: "1 day ago",
      borderColor: "border-yellow-300",
      badgeVariant: "secondary" as const,
      bgColor: "bg-yellow-600",
    },
  ];

  const upcomingSessions = [
    {
      title: "Team Prevention Training",
      date: "Today, 3:00 PM - 4:30 PM",
      attendees: 18,
      location: "Main Gym",
      borderColor: "border-teal-500",
    },
    {
      title: "1-on-1 with Sarah Kim",
      date: "Tomorrow, 10:00 AM - 10:30 AM",
      attendees: 1,
      location: "Training Room A",
      borderColor: "border-purple-500",
    },
    {
      title: "Video Review Session",
      date: "Nov 12, 2:00 PM - 3:00 PM",
      attendees: 6,
      location: "Conference Room",
      borderColor: "border-amber-500",
    },
  ];

  const feedbackDue = [
    {
      initials: "BK",
      athleteName: "Binit Karki",
      videoTitle: "Squat Movement Analysis",
      dueDate: "Due: Today, 6:00 PM",
    },
    {
      initials: "TC",
      athleteName: "Tyler Chen",
      videoTitle: "Jump Mechanics Analysis",
      dueDate: "Due: Today, 5:00 PM",
    },
    {
      initials: "SK",
      athleteName: "Sarah Kim",
      videoTitle: "Movement Screening",
      dueDate: "Due: Tomorrow, 12:00 PM",
    },
  ];

  const weeklyActivity = [
    { day: "M", value: 65 },
    { day: "T", value: 82 },
    { day: "W", value: 78 },
    { day: "T", value: 88 },
    { day: "F", value: 92 },
    { day: "S", value: 85 },
    { day: "S", value: 82 },
  ];

  // Handler functions
  const handleAthleteClick = (initials: string) => {
    const athlete = athletesMap[initials];
    if (athlete) {
      setSelectedAthlete(athlete);
      setIsAthleteDetailOpen(true);
      setMessageSent(false);
    }
  };

  const handleActivityClick = (initials: string) => {
    handleAthleteClick(initials);
  };

  const handleReviewClick = (initials: string) => {
    const athlete = athletesMap[initials];
    if (athlete) {
      setSelectedAthlete(athlete);
      setIsAthleteDetailOpen(true);
      toast.info(`Reviewing flagged video for ${athlete.name}`);
    }
  };

  const handleSendMessage = () => {
    setIsAthleteDetailOpen(false);
    setIsMessageSheetOpen(true);
  };

  const handleMessageSent = () => {
    setIsMessageSheetOpen(false);
    setMessageSent(true);
    setIsAthleteDetailOpen(true);
    toast.success(`Message sent to ${selectedAthlete?.name}!`);
  };

  const handleQuickReviewFeedback = (initials: string) => {
    const athlete = athletesMap[initials];
    if (athlete) {
      setSelectedAthlete(athlete);
      setIsMessageSheetOpen(true);
    }
  };

  const handleSendFeedbackFromVideo = (video: any, event: React.MouseEvent) => {
    event.stopPropagation(); // Prevent card click from triggering
    const initials = video.athleteName
      .split(" ")
      .map((n: string) => n[0])
      .join("")
      .toUpperCase();
    const athlete = athletesMap[initials];
    if (athlete) {
      setSelectedAthlete(athlete);
      setIsMessageSheetOpen(true);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 p-4 space-y-4 pb-24">
      {/* Team Overview Stats */}
      <div className="grid grid-cols-3 gap-3">
        <Card
          className="bg-gradient-to-br from-teal-50 to-cyan-50 border-2 border-teal-200 shadow-sm cursor-pointer hover:shadow-md transition-shadow"
          onClick={() => toast.info("Viewing all athletes...")}
        >
          <CardContent className="pt-6 pb-5 text-center">
            <Users className="size-8 text-teal-600 mx-auto mb-2" />
            <p className="text-3xl font-bold text-teal-900 mb-1">{stats.totalAthletes}</p>
            <p className="text-sm text-slate-700">Athletes</p>
          </CardContent>
        </Card>
        <Card
          className="bg-gradient-to-br from-purple-50 to-pink-50 border-2 border-purple-200 shadow-sm cursor-pointer hover:shadow-md transition-shadow"
          onClick={() => toast.info("Viewing risk analysis...")}
        >
          <CardContent className="pt-6 pb-5 text-center">
            <Target className="size-8 text-purple-600 mx-auto mb-2" />
            <p className="text-3xl font-bold text-purple-900 mb-1">{stats.averageRisk}%</p>
            <p className="text-sm text-slate-700">Avg Risk</p>
          </CardContent>
        </Card>
        <Card
          className="bg-gradient-to-br from-green-50 to-emerald-50 border-2 border-green-200 shadow-sm cursor-pointer hover:shadow-md transition-shadow"
          onClick={() => toast.success("Great progress! 4 athletes improving")}
        >
          <CardContent className="pt-6 pb-5 text-center">
            <TrendingDown className="size-8 text-green-600 mx-auto mb-2" />
            <p className="text-3xl font-bold text-green-900 mb-1">{stats.improvingCount}</p>
            <p className="text-sm text-slate-700">Improving</p>
          </CardContent>
        </Card>
      </div>

      {/* Notifications Panel */}
      <Card className="border-2 border-purple-200 bg-gradient-to-br from-purple-50 to-pink-50 shadow-sm">
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Bell className="size-5 text-purple-600" />
              <CardTitle className="text-lg text-purple-900">Notifications</CardTitle>
            </div>
            <Badge className="bg-purple-600 text-white">2</Badge>
          </div>
        </CardHeader>
        <CardContent className="space-y-2.5 pt-0">
          {notifications.map((notification, index) => {
            const Icon = notification.icon;
            return (
              <div
                key={index}
                className={`bg-white rounded-lg p-3 flex items-start gap-3 border-l-4 ${notification.borderColor} cursor-pointer hover:shadow-md transition-shadow`}
                onClick={notification.onClick}
              >
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 ${notification.iconBg}`}
                >
                  <Icon className={`size-5 ${notification.iconColor}`} />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-slate-900">{notification.message}</p>
                  <p className="text-xs text-slate-500 mt-0.5">{notification.time}</p>
                </div>
              </div>
            );
          })}
          <Button variant="outline" className="w-full mt-2">
            View All Notifications
            <ArrowRight className="size-4 ml-2" />
          </Button>
        </CardContent>
      </Card>

      {/* Recent Athlete Activities */}
      <Card className="border-2 border-teal-200 bg-gradient-to-br from-teal-50 to-cyan-50 shadow-sm">
        <CardHeader className="pb-3">
          <div className="flex items-center gap-2">
            <Activity className="size-5 text-teal-600" />
            <CardTitle className="text-lg text-teal-900">Recent Athlete Activities</CardTitle>
          </div>
          <CardDescription className="text-sm text-slate-700">
            Latest uploads and check-ins from your team
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-2.5 pt-0">
          {recentActivities.map((activity, index) => (
            <div
              key={index}
              className={`bg-white rounded-lg p-3 flex items-center gap-3 border-l-4 ${
                activity.status === "flagged" ? "border-red-500" : "border-green-500"
              } cursor-pointer hover:shadow-md transition-shadow`}
              onClick={() => handleActivityClick(activity.initials)}
            >
              <div
                className={`w-10 h-10 rounded-full flex items-center justify-center text-white font-semibold flex-shrink-0 ${activity.bgColor}`}
              >
                {activity.initials}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm text-slate-900">
                  <span className="font-medium text-teal-700">{activity.athleteName}</span>{" "}
                  {activity.action}
                </p>
                <p className="text-xs text-slate-500">{activity.time}</p>
              </div>
              {activity.status === "flagged" ? (
                <AlertCircle className="size-5 text-red-600 flex-shrink-0" />
              ) : (
                <CheckCircle className="size-5 text-green-600 flex-shrink-0" />
              )}
            </div>
          ))}
          <Button variant="outline" className="w-full mt-2">
            View All Activity
            <ArrowRight className="size-4 ml-2" />
          </Button>
        </CardContent>
      </Card>

      {/* Flagged Movements & Risk Alerts */}
      <Card className="border-2 border-red-200 bg-gradient-to-br from-red-50 to-rose-50 shadow-sm">
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <AlertCircle className="size-5 text-red-600" />
              <CardTitle className="text-lg text-red-900">
                Flagged Movements & Risk Alerts
              </CardTitle>
            </div>
            <Badge className="bg-red-600 text-white">{recentFlaggedVideos.length}</Badge>
          </div>
          <CardDescription className="text-sm text-slate-700">
            AI-detected improper movements requiring attention
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-2.5 pt-0">
          {recentFlaggedVideos.length === 0 ? (
            <div className="bg-white rounded-lg p-6 text-center border-2 border-green-100">
              <CheckCircle className="size-12 text-green-600 mx-auto mb-2" />
              <p className="text-sm text-slate-900">No flagged videos at the moment</p>
              <p className="text-xs text-slate-500 mt-1">All athletes are performing well!</p>
            </div>
          ) : (
            recentFlaggedVideos.map((video, index) => {
              const initials = video.athleteName
                .split(" ")
                .map((n) => n[0])
                .join("")
                .toUpperCase();

              const timeAgo = new Date().getTime() - new Date(video.uploadDate).getTime();
              const hoursAgo = Math.floor(timeAgo / (1000 * 60 * 60));
              const timeDisplay =
                hoursAgo < 1
                  ? "Just now"
                  : hoursAgo < 24
                  ? `${hoursAgo}h ago`
                  : `${Math.floor(hoursAgo / 24)}d ago`;

              return (
                <div
                  key={video.id}
                  className="bg-white rounded-lg p-3 border-l-4 border-red-500 hover:shadow-md transition-shadow"
                >
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-full flex items-center justify-center text-white font-semibold flex-shrink-0 bg-red-600">
                      {initials}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm text-slate-900">
                        <span className="font-medium text-red-700">{video.athleteName}</span> -{" "}
                        {video.exerciseType}
                      </p>
                      <p className="text-xs text-red-600 font-medium mt-0.5">
                        {video.flaggedReason}
                      </p>
                      <p className="text-xs text-slate-500 mt-0.5">{timeDisplay}</p>
                      <div className="flex gap-2 mt-2">
                        <Button
                          size="sm"
                          variant="outline"
                          className="text-xs h-7"
                          onClick={(e) => {
                            e.stopPropagation();
                            onReviewReports?.();
                          }}
                        >
                          View Video
                        </Button>
                        <Button
                          size="sm"
                          className="text-xs h-7 bg-gradient-to-r from-teal-600 to-cyan-600 hover:from-teal-700 hover:to-cyan-700"
                          onClick={(e) => handleSendFeedbackFromVideo(video, e)}
                        >
                          <MessageSquare className="size-3 mr-1" />
                          Send Feedback
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })
          )}
          <Button onClick={onReviewReports} variant="outline" className="w-full mt-2">
            Review All Flagged Videos
            <ArrowRight className="size-4 ml-2" />
          </Button>
        </CardContent>
      </Card>

      {/* Performance Summary */}
      <Card className="border-2 border-teal-200 bg-gradient-to-br from-teal-50 to-cyan-50 shadow-sm">
        <CardHeader className="pb-3">
          <div className="flex items-center gap-2">
            <BarChart3 className="size-5 text-teal-600" />
            <CardTitle className="text-lg text-teal-900">Performance Summary</CardTitle>
          </div>
          <CardDescription className="text-sm text-slate-700">
            Team progress and training metrics
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-2.5 pt-0">
          {/* Average Improvement Rate */}
          <div
            className="bg-white rounded-lg p-3 border-l-4 border-green-500 cursor-pointer hover:shadow-md transition-shadow"
            onClick={() => toast.success("Team is improving!")}
          >
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <div className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 bg-green-50">
                  <TrendingDown className="size-5 text-green-600" />
                </div>
                <span className="text-sm font-medium text-slate-900">Average Improvement Rate</span>
              </div>
              <span className="text-2xl font-bold text-green-700">{stats.averageImprovement}%</span>
            </div>
            <p className="text-xs text-slate-600">
              Risk scores decreased by {Math.abs(stats.averageImprovement)}% on average this month
            </p>
          </div>

          {/* Training Consistency */}
          <div className="bg-white rounded-lg p-3 border-l-4 border-orange-500">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <div className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 bg-orange-50">
                  <Flame className="size-5 text-orange-600" />
                </div>
                <span className="text-sm font-medium text-slate-900">Training Consistency</span>
              </div>
              <span className="text-2xl font-bold text-orange-700">{stats.weeklyConsistency}%</span>
            </div>
            <div className="space-y-3">
              <div>
                <div className="flex items-center justify-between text-xs text-slate-600 mb-1.5">
                  <span>Weekly adherence</span>
                  <span>{stats.weeklyConsistency}%</span>
                </div>
                <Progress value={stats.weeklyConsistency} className="h-3 bg-slate-200" />
              </div>
              <div className="flex items-center justify-between text-xs">
                <span className="text-slate-600">Athletes with active streaks</span>
                <span className="font-semibold text-orange-700">
                  {stats.activeStreaks} of {stats.totalAthletes}
                </span>
              </div>
            </div>
          </div>

          {/* Weekly Activity Trend */}
          <div className="bg-white rounded-lg p-3 border-l-4 border-teal-500">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 bg-teal-50">
                <Activity className="size-5 text-teal-600" />
              </div>
              <p className="text-sm font-medium text-slate-900">Weekly Activity Trend</p>
            </div>
            <div className="flex items-end justify-between gap-2 h-32 mb-3">
              {weeklyActivity.map((item, index) => (
                <div key={index} className="flex-1 flex flex-col items-center gap-2">
                  <div
                    className="w-full bg-gradient-to-t from-teal-600 to-cyan-500 rounded-t transition-all hover:opacity-80 cursor-pointer"
                    style={{ height: `${item.value}%` }}
                    onClick={() => toast.info(`${item.day}: ${item.value}% participation`)}
                  ></div>
                  <span className="text-xs font-medium text-slate-600">{item.day}</span>
                </div>
              ))}
            </div>
            <p className="text-xs text-slate-600 text-center">
              Daily participation rate over the last 7 days
            </p>
          </div>

          <Button variant="outline" className="w-full" onClick={onViewIndividualReports}>
            View Detailed Analytics
            <ArrowRight className="size-4 ml-2" />
          </Button>
        </CardContent>
      </Card>

      {/* Upcoming Sessions & Feedback Due */}
      <Card className="border-2 border-amber-200 bg-gradient-to-br from-amber-50 to-orange-50 shadow-sm">
        <CardHeader className="pb-3">
          <div className="flex items-center gap-2">
            <Calendar className="size-5 text-amber-600" />
            <CardTitle className="text-lg text-amber-900">
              Upcoming Sessions & Feedback Due
            </CardTitle>
          </div>
        </CardHeader>
        <CardContent className="space-y-4 pt-0">
          {/* Scheduled Sessions */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <Calendar className="size-4 text-teal-600" />
              <p className="text-sm font-medium text-slate-700">Scheduled Sessions</p>
            </div>
            <div className="space-y-2.5">
              {upcomingSessions.map((session, index) => (
                <div
                  key={index}
                  className={`bg-white rounded-lg p-3 border-l-4 ${session.borderColor} cursor-pointer hover:shadow-md transition-shadow`}
                  onClick={() => toast.info(`Opening ${session.title}...`)}
                >
                  <p className="text-sm font-semibold text-slate-900 mb-1">{session.title}</p>
                  <p className="text-sm text-slate-700 mb-2">{session.date}</p>
                  <div className="flex items-center gap-3 text-xs text-slate-600">
                    <span className="flex items-center gap-1">
                      <Users className="size-3" />
                      {session.attendees} {session.attendees === 1 ? "athlete" : "athletes"}
                    </span>
                    <span>•</span>
                    <span>{session.location}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Feedback Due */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <Clock className="size-4 text-red-600" />
              <p className="text-sm font-medium text-slate-700">Feedback Due</p>
            </div>
            <div className="space-y-2.5">
              {feedbackDue.map((feedback, index) => (
                <div
                  key={index}
                  className="bg-white rounded-lg p-3 border-l-4 border-red-500 flex items-center gap-3"
                >
                  <div
                    className="w-10 h-10 bg-red-600 rounded-full flex items-center justify-center text-white font-semibold flex-shrink-0 cursor-pointer hover:opacity-80 transition-opacity"
                    onClick={() => handleAthleteClick(feedback.initials)}
                  >
                    {feedback.initials}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold text-slate-900">{feedback.athleteName}</p>
                    <p className="text-xs text-slate-600">{feedback.videoTitle}</p>
                    <p className="text-xs text-red-600 font-medium mt-0.5">{feedback.dueDate}</p>
                  </div>
                  <Button
                    size="sm"
                    className="bg-gradient-to-r from-teal-600 to-cyan-600 hover:from-teal-700 hover:to-cyan-700 flex-shrink-0"
                    onClick={() => handleQuickReviewFeedback(feedback.initials)}
                  >
                    Review
                  </Button>
                </div>
              ))}
            </div>
          </div>

          <Button
            variant="outline"
            className="w-full mt-2"
            onClick={() => toast.info("Opening calendar...")}
          >
            View Calendar
            <ArrowRight className="size-4 ml-2" />
          </Button>
        </CardContent>
      </Card>

      {/* Athlete Detail Sheet */}
      {selectedAthlete && (
        <AthleteDetailSheet
          isOpen={isAthleteDetailOpen}
          onClose={() => {
            setIsAthleteDetailOpen(false);
            setMessageSent(false);
          }}
          onSendMessage={handleSendMessage}
          feedbackSent={messageSent}
          athleteData={selectedAthlete}
        />
      )}

      {/* Send Message Sheet */}
      {selectedAthlete && (
        <SendMessageSheet
          isOpen={isMessageSheetOpen}
          onClose={() => setIsMessageSheetOpen(false)}
          onMessageSent={handleMessageSent}
          coachId={coachId}
          coachName={coachName}
          athleteId={selectedAthlete.id}
          athleteName={selectedAthlete.name}
          athleteInitials={selectedAthlete.initials}
        />
      )}
    </div>
  );
}
