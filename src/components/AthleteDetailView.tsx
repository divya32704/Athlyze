import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Textarea } from "./ui/textarea";
import { Badge } from "./ui/badge";
import { Progress } from "./ui/progress";
import { Alert, AlertDescription } from "./ui/alert";
import {
  ArrowLeft,
  TrendingUp,
  TrendingDown,
  Play,
  AlertTriangle,
  CheckCircle,
  ThumbsUp,
  Flag,
  Settings,
  Send
} from "lucide-react";
import { toast } from "sonner";
import { sendCoachMessage } from "../lib/connections";
import { useAuth } from "../lib/auth";

interface AthleteDetailViewProps {
  athleteData: {
    id: string;
    name: string;
    initials: string;
    email?: string;
    sport: string;
    grade: string;
    riskScore: number;
    lessScore: number;
    tjaScore: number;
    slsScore: number;
    trendChange: number;
    trend?: "improving" | "declining" | "stable";
    streak?: number;
    totalVideos?: number;
    flaggedVideos?: number;
    color: string;
    status?: string;
  };
  onBack: () => void;
}

export function AthleteDetailView({ athleteData, onBack }: AthleteDetailViewProps) {
  const { user } = useAuth();
  const [feedback, setFeedback] = useState("");
  const [submittedFeedback, setSubmittedFeedback] = useState<{text: string, timestamp: string} | null>(null);
  const [isSending, setIsSending] = useState(false);

  // Sample video data - in production this would come from Firestore
  const videos = [
    {
      id: 1,
      title: "Jump Landing Analysis",
      time: "Today, 9:45 AM",
      status: "flagged" as const,
      message: "High knee valgus",
      lessScore: athleteData.lessScore,
      tjaScore: athleteData.tjaScore,
      slsScore: athleteData.slsScore
    },
    {
      id: 2,
      title: "Warm-up Routine",
      time: "Yesterday, 2:30 PM",
      status: "normal" as const,
      message: "Good form maintained",
      lessScore: 52,
      tjaScore: 48,
      slsScore: 45
    },
    {
      id: 3,
      title: "Plyometric Drills",
      time: "3 days ago, 4:15 PM",
      status: "warning" as const,
      message: "Slight fatigue",
      lessScore: 65,
      tjaScore: 62,
      slsScore: 48
    }
  ];

  const quickActions = [
    {
      icon: ThumbsUp,
      label: "Praise",
      text: `Great work on your recent training! I can see real improvement in your technique and movement patterns. Keep up the excellent effort!`
    },
    {
      icon: Flag,
      label: "Needs Attention",
      text: `I've noticed some concerning patterns in your recent videos. Let's schedule time to review your form and make some adjustments to your training.`
    },
    {
      icon: Settings,
      label: "Modify Training",
      text: `Based on your recent performance, I'm recommending some modifications to your training plan. Let's focus on strengthening exercises and proper landing mechanics.`
    }
  ];

  const handleQuickAction = (text: string) => {
    setFeedback(text);
  };

  const handleSendFeedback = async () => {
    if (!feedback.trim()) {
      toast.error("Please enter feedback before sending");
      return;
    }

    if (!user?.uid) {
      toast.error("You must be logged in to send feedback");
      return;
    }

    setIsSending(true);

    try {
      const success = await sendCoachMessage(
        user.uid,
        athleteData.id,
        feedback,
        "general"
      );

      if (success) {
        setSubmittedFeedback({
          text: feedback,
          timestamp: "Just now"
        });
        toast.success(`Feedback sent to ${athleteData.name}!`);
        setFeedback("");
      } else {
        toast.error("Failed to send feedback. Please try again.");
      }
    } catch (error) {
      console.error("Error sending feedback:", error);
      toast.error("An error occurred while sending feedback");
    } finally {
      setIsSending(false);
    }
  };

  const getRiskColor = (score: number) => {
    if (score <= 50) return "text-green-700";
    if (score <= 70) return "text-amber-700";
    return "text-red-700";
  };

  const getRiskBg = (score: number) => {
    if (score <= 50) return "from-green-50 to-emerald-50 border-green-200";
    if (score <= 70) return "from-amber-50 to-yellow-50 border-amber-200";
    return "from-red-50 to-rose-50 border-red-200";
  };

  const getScoreColor = (score: number, threshold: number = 60) => {
    if (score <= threshold) return "text-green-700";
    if (score <= threshold + 20) return "text-amber-700";
    return "text-red-700";
  };

  const getAvatarColor = () => {
    const colorMap: Record<string, string> = {
      "green": "bg-green-600",
      "amber": "bg-amber-600",
      "yellow": "bg-yellow-600",
      "red": "bg-red-600",
      "blue": "bg-blue-600",
      "purple": "bg-purple-600",
      "pink": "bg-pink-600",
      "teal": "bg-teal-600"
    };
    return colorMap[athleteData.color] || "bg-slate-600";
  };

  return (
    <div className="min-h-screen bg-slate-50 pb-24">
      {/* Header */}
      <div className="bg-white border-b border-slate-200 sticky top-0 z-10">
        <div className="max-w-2xl mx-auto px-6 py-4">
          <div className="flex items-center gap-4">
            <Button
              variant="ghost"
              size="icon"
              onClick={onBack}
              className="shrink-0"
            >
              <ArrowLeft className="size-5" />
            </Button>
            <div className="flex items-center gap-3">
              <div className={`size-12 ${getAvatarColor()} rounded-full flex items-center justify-center text-white font-semibold`}>
                {athleteData.initials}
              </div>
              <div>
                <h1 className="text-lg font-semibold text-slate-900">{athleteData.name}</h1>
                <p className="text-sm text-slate-600">{athleteData.sport} • {athleteData.grade}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-2xl mx-auto px-6 py-6 space-y-4">
        {/* Current Risk Status */}
        <Card className={`border-2 bg-gradient-to-r ${getRiskBg(athleteData.riskScore)}`}>
          <CardHeader className="pb-3">
            <CardTitle className="text-base">Current Risk Status</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {/* Main Score */}
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-600 mb-1">ACL Injury Risk</p>
                <div className="flex items-center gap-3">
                  <span className={`text-5xl font-bold ${getRiskColor(athleteData.riskScore)}`}>
                    {athleteData.riskScore}
                  </span>
                  <span className="text-2xl text-slate-400">/ 100</span>
                </div>
              </div>
              <div className="flex items-center gap-2">
                {athleteData.trendChange > 0 ? (
                  <TrendingUp className="size-5 text-red-600" />
                ) : (
                  <TrendingDown className="size-5 text-green-600" />
                )}
                <span className={`text-sm ${athleteData.trendChange > 0 ? "text-red-700" : "text-green-700"}`}>
                  {Math.abs(athleteData.trendChange)} from last week
                </span>
              </div>
            </div>

            {/* Sub-scores */}
            <div className="space-y-3 bg-white/60 rounded-lg p-4">
              <div className="space-y-1.5">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-slate-700">LESS Score</span>
                  <span className={`font-semibold ${getScoreColor(athleteData.lessScore, 50)}`}>
                    {athleteData.lessScore}
                  </span>
                </div>
                <Progress value={athleteData.lessScore} className="h-2" />
              </div>

              <div className="space-y-1.5">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-slate-700">TJA Score</span>
                  <span className={`font-semibold ${getScoreColor(athleteData.tjaScore, 50)}`}>
                    {athleteData.tjaScore}
                  </span>
                </div>
                <Progress value={athleteData.tjaScore} className="h-2" />
              </div>

              <div className="space-y-1.5">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-slate-700">SLS Score</span>
                  <span className={`font-semibold ${getScoreColor(athleteData.slsScore, 50)}`}>
                    {athleteData.slsScore}
                  </span>
                </div>
                <Progress value={athleteData.slsScore} className="h-2" />
              </div>
            </div>

            {/* Alert Box */}
            {athleteData.riskScore > 70 && (
              <Alert className="bg-white border-2 border-red-300">
                <AlertTriangle className="size-4 text-red-600" />
                <AlertDescription className="text-sm text-red-900">
                  High risk detected: Knee valgus angle exceeds safe threshold during landing. Recommend immediate intervention.
                </AlertDescription>
              </Alert>
            )}
          </CardContent>
        </Card>

        {/* Recent Video Uploads */}
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-base">Recent Video Uploads</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {videos.map((video) => {
              const statusConfig = {
                flagged: { bg: "bg-red-50 border-red-200", icon: AlertTriangle, iconColor: "text-red-600", label: "Flagged" },
                warning: { bg: "bg-amber-50 border-amber-200", icon: AlertTriangle, iconColor: "text-amber-600", label: "Monitor" },
                normal: { bg: "bg-white border-slate-200", icon: CheckCircle, iconColor: "text-green-600", label: "Good" }
              };
              const config = statusConfig[video.status];
              const Icon = config.icon;

              return (
                <div key={video.id} className={`border-2 rounded-lg p-3 ${config.bg}`}>
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <Play className="size-4 text-slate-600" />
                      <div>
                        <p className="text-sm font-medium text-slate-900">{video.title}</p>
                        <p className="text-xs text-slate-600">{video.time}</p>
                      </div>
                    </div>
                    <Badge variant="outline" className={`${config.iconColor} border-current`}>
                      <Icon className="size-3 mr-1" />
                      {config.label}
                    </Badge>
                  </div>
                  <p className="text-xs text-slate-700 mb-2">
                    {video.status === "flagged" && "⚠️ "}{video.message}
                  </p>
                  <div className="flex gap-2 text-xs">
                    <Badge variant="secondary" className={getScoreColor(video.lessScore, 60)}>
                      LESS: {video.lessScore}
                    </Badge>
                    <Badge variant="secondary" className={getScoreColor(video.tjaScore, 60)}>
                      TJA: {video.tjaScore}
                    </Badge>
                    <Badge variant="secondary" className={getScoreColor(video.slsScore, 60)}>
                      SLS: {video.slsScore}
                    </Badge>
                  </div>
                </div>
              );
            })}
          </CardContent>
        </Card>

        {/* 30-Day Progress Trends */}
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-base">30-Day Progress Trends</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-3">
              <div className="bg-gradient-to-br from-teal-50 to-cyan-50 border-2 border-teal-200 rounded-lg p-4 text-center">
                <p className="text-2xl font-bold text-teal-900">{athleteData.totalVideos || 18}</p>
                <p className="text-xs text-teal-700 mt-1">Training Sessions</p>
                <p className="text-xs text-teal-600 mt-1">Last 30 days</p>
              </div>
              <div className="bg-gradient-to-br from-purple-50 to-pink-50 border-2 border-purple-200 rounded-lg p-4 text-center">
                <p className="text-2xl font-bold text-purple-900">{athleteData.totalVideos || 12}</p>
                <p className="text-xs text-purple-700 mt-1">Video Uploads</p>
                <p className="text-xs text-purple-600 mt-1">67% compliance</p>
              </div>
            </div>

            {athleteData.streak && athleteData.streak > 0 && (
              <div className="bg-gradient-to-br from-green-50 to-emerald-50 border-2 border-green-200 rounded-lg p-3 text-center">
                <p className="text-sm text-green-900">
                  <span className="text-2xl font-bold">🔥 {athleteData.streak}</span> day streak
                </p>
                <p className="text-xs text-green-700 mt-1">Consistent training!</p>
              </div>
            )}

            <div className="bg-amber-50 border-2 border-amber-200 rounded-lg p-3">
              <p className="text-xs font-semibold text-amber-900 mb-1">Recent Notes:</p>
              <p className="text-sm text-amber-800">
                "Reported knee discomfort after Thursday's practice. Monitoring closely for any changes in movement patterns."
              </p>
              <p className="text-xs text-amber-600 mt-2">- Coach Taylor, 2 days ago</p>
            </div>
          </CardContent>
        </Card>

        {/* Provide Feedback */}
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-base">Provide Feedback</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {/* Quick Action Buttons */}
            <div className="grid grid-cols-3 gap-2">
              {quickActions.map((action, idx) => (
                <Button
                  key={idx}
                  variant="outline"
                  size="sm"
                  onClick={() => handleQuickAction(action.text)}
                  className="flex flex-col items-center gap-1 h-auto py-2 text-xs"
                  disabled={isSending}
                >
                  <action.icon className="size-4" />
                  {action.label}
                </Button>
              ))}
            </div>

            {/* Feedback Textarea */}
            <div className="space-y-2">
              <Textarea
                placeholder="Type your feedback here..."
                value={feedback}
                onChange={(e) => setFeedback(e.target.value)}
                rows={4}
                className="resize-none"
                disabled={isSending}
              />
            </div>

            {/* Send Button */}
            <Button
              onClick={handleSendFeedback}
              disabled={!feedback.trim() || isSending}
              className="w-full bg-gradient-to-r from-teal-600 to-cyan-600 hover:from-teal-700 hover:to-cyan-700 disabled:opacity-50"
            >
              <Send className="size-4 mr-2" />
              {isSending ? "Sending..." : "Send Feedback"}
            </Button>

            {/* Submitted Feedback Display */}
            {submittedFeedback && (
              <div className="bg-teal-50 border-2 border-teal-200 rounded-lg p-4">
                <p className="text-xs font-semibold text-teal-900 mb-2">Recent Feedback Sent:</p>
                <div className="bg-white rounded-lg p-3">
                  <p className="text-sm text-slate-900">{submittedFeedback.text}</p>
                  <p className="text-xs text-slate-600 mt-2">{submittedFeedback.timestamp}</p>
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
