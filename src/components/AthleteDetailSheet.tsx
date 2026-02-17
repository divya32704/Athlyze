import { useState } from "react";
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from "./ui/sheet";
import { Input } from "./ui/input";
import { toast } from "sonner";
import { joinCoachByCode } from "../lib/firestore";
import { auth } from "../lib/firebase";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Progress } from "./ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import {
  User,
  TrendingDown,
  TrendingUp,
  Activity,
  Flame,
  Play,
  AlertTriangle,
  CheckCircle,
  MessageSquare,
  Target,
  Award,
} from "lucide-react";

interface AthleteDetailSheetProps {
  isOpen: boolean;
  onClose: () => void;
  onSendMessage?: () => void;
  feedbackSent?: boolean;
  athleteData?: {
    name: string;
    initials: string;
    riskScore: number;
    trend: "improving" | "stable" | "worsening";
    streak: number;
    totalVideos: number;
    flaggedVideos: number;
    color: string;
  };
}

export function AthleteDetailSheet({
  isOpen,
  onClose,
  onSendMessage,
  feedbackSent = false,
  athleteData,
}: AthleteDetailSheetProps) {
  if (!athleteData) return null;

  // Connect to coach state
  const [coachCode, setCoachCode] = useState("");
  const [isConnecting, setIsConnecting] = useState(false);
  const [connectedCoach, setConnectedCoach] = useState<string | null>(null);

  const recentVideos = [
    {
      id: "1",
      date: "Nov 1",
      time: "8:30 AM",
      exercise: "Squats",
      lessScore: 3,
      slsScore: 12,
      status: "cleared" as const,
    },
    {
      id: "2",
      date: "Oct 30",
      time: "2:30 PM",
      exercise: "Jump Landing",
      lessScore: 7,
      slsScore: 18,
      status: "flagged" as const,
    },
    {
      id: "3",
      date: "Oct 29",
      time: "9:00 AM",
      exercise: "Single Leg Squat",
      lessScore: 4,
      slsScore: 14,
      status: "cleared" as const,
    },
  ];

  const progressMetrics = [
    { month: "Aug", score: 72 },
    { month: "Sep", score: 68 },
    { month: "Oct", score: 58 },
    { month: "Nov", score: athleteData.riskScore },
  ];

  const getTrendConfig = (trend: string) => {
    if (trend === "improving") {
      return {
        icon: <TrendingDown className="size-5 text-green-600" />,
        badge: "Improving",
        badgeClass: "bg-green-100 text-green-700 border-green-200",
        text: "Risk decreasing",
        textClass: "text-green-700",
      };
    }
    if (trend === "worsening") {
      return {
        icon: <TrendingUp className="size-5 text-red-600" />,
        badge: "Needs Attention",
        badgeClass: "bg-red-100 text-red-700 border-red-200",
        text: "Risk increasing",
        textClass: "text-red-700",
      };
    }
    return {
      icon: <Activity className="size-5 text-slate-600" />,
      badge: "Stable",
      badgeClass: "bg-slate-100 text-slate-700 border-slate-200",
      text: "Risk stable",
      textClass: "text-slate-700",
    };
  };

  const getColorClasses = (color: string) => {
    switch (color) {
      case "green":
        return "bg-gradient-to-br from-green-500 to-emerald-600";
      case "amber":
        return "bg-gradient-to-br from-amber-500 to-orange-600";
      case "red":
        return "bg-gradient-to-br from-red-500 to-rose-600";
      default:
        return "bg-gradient-to-br from-slate-500 to-slate-600";
    }
  };

  const getRiskScoreConfig = (score: number) => {
    if (score < 50) {
      return {
        color: "text-green-600",
        bgColor: "bg-green-50",
        label: "Low Risk",
        labelColor: "text-green-700",
      };
    }
    if (score < 70) {
      return {
        color: "text-amber-600",
        bgColor: "bg-amber-50",
        label: "Moderate Risk",
        labelColor: "text-amber-700",
      };
    }
    return {
      color: "text-red-600",
      bgColor: "bg-red-50",
      label: "High Risk",
      labelColor: "text-red-700",
    };
  };

  const trendConfig = getTrendConfig(athleteData.trend);
  const riskConfig = getRiskScoreConfig(athleteData.riskScore);

  return (
    <Sheet open={isOpen} onOpenChange={onClose}>
      <SheetContent side="bottom" className="h-[92vh] overflow-hidden">
        <div className="h-full flex flex-col max-w-2xl mx-auto px-4 sm:px-6">
          {/* Header */}
          <SheetHeader className="pb-6 pt-2 flex-shrink-0">
            <div className="flex items-center justify-between">
              <div>
                <SheetTitle className="text-xl flex items-center gap-2">
                  <User className="size-6 text-teal-600" />
                  Athlete Profile
                </SheetTitle>
                <SheetDescription className="text-sm mt-1">
                  Performance insights and training progress
                </SheetDescription>
              </div>
              <Badge variant="outline" className={trendConfig.badgeClass}>
                {trendConfig.badge}
              </Badge>
            </div>
          </SheetHeader>

          {/* Scrollable Content */}
          <div className="flex-1 overflow-y-auto -mx-4 px-4 pb-4">
            <div className="space-y-5">
              {/* Athlete Header Card */}
              <Card className="border-2 border-teal-200 bg-gradient-to-br from-teal-50 via-cyan-50 to-blue-50 shadow-sm">
                <CardContent className="p-5">
                  <div className="flex items-center gap-4 mb-5">
                    <div
                      className={`w-16 h-16 ${getColorClasses(
                        athleteData.color
                      )} rounded-full flex items-center justify-center text-white text-xl font-semibold shadow-lg`}
                    >
                      {athleteData.initials}
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-semibold text-slate-900">{athleteData.name}</h3>
                      <p className="text-sm text-slate-600 flex items-center gap-1.5 mt-0.5">
                        <Award className="size-3.5 text-teal-600" />
                        Training Member
                      </p>
                    </div>
                  </div>

                  {/* Quick Stats Grid */}
                  <div className="grid grid-cols-3 gap-3">
                    <div className="bg-white/80 backdrop-blur-sm rounded-xl p-3.5 text-center shadow-sm">
                      <Flame className="size-5 text-orange-500 mx-auto mb-1.5" />
                      <p className="text-2xl font-bold text-slate-900">{athleteData.streak}</p>
                      <p className="text-xs text-slate-600 mt-0.5">Day Streak</p>
                    </div>
                    <div className="bg-white/80 backdrop-blur-sm rounded-xl p-3.5 text-center shadow-sm">
                      <Play className="size-5 text-teal-600 mx-auto mb-1.5" />
                      <p className="text-2xl font-bold text-slate-900">{athleteData.totalVideos}</p>
                      <p className="text-xs text-slate-600 mt-0.5">Videos</p>
                    </div>
                    <div className="bg-white/80 backdrop-blur-sm rounded-xl p-3.5 text-center shadow-sm">
                      <AlertTriangle className="size-5 text-amber-600 mx-auto mb-1.5" />
                      <p
                        className={`text-2xl font-bold ${
                          athleteData.flaggedVideos > 0 ? "text-red-600" : "text-green-600"
                        }`}
                      >
                        {athleteData.flaggedVideos}
                      </p>
                      <p className="text-xs text-slate-600 mt-0.5">Flagged</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Connect to Coach Card */}
              <Card className="shadow-md border-2 border-purple-200 bg-gradient-to-br from-purple-50 to-pink-50">
                <CardHeader className="pb-3">
                  <CardTitle className="flex items-center gap-2 text-lg text-purple-900">
                    <MessageSquare className="size-5 text-purple-600" />
                    Connect to Coach
                  </CardTitle>
                  <SheetDescription className="text-sm text-purple-700">
                    Join your coach's team to receive personalized feedback
                  </SheetDescription>
                </CardHeader>
                <CardContent>
                  {connectedCoach ? (
                    <div className="bg-white/80 backdrop-blur-sm rounded-xl p-4 border border-purple-200 shadow-sm">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center text-white font-semibold shadow-md">
                            {connectedCoach.charAt(0).toUpperCase()}
                          </div>
                          <div>
                            <p className="text-xs font-medium text-purple-600">Connected to</p>
                            <p className="text-base font-semibold text-slate-900">{connectedCoach}</p>
                          </div>
                        </div>
                        <Button
                          variant="outline"
                          size="sm"
                          className="text-red-600 border-red-200 hover:bg-red-50 hover:text-red-700"
                          onClick={() => {
                            setConnectedCoach(null);
                            toast.success("Disconnected from coach");
                          }}
                        >
                          Disconnect
                        </Button>
                      </div>
                    </div>
                  ) : (
                    <div className="space-y-3">
                      <div className="bg-white/80 backdrop-blur-sm rounded-xl p-4 border border-purple-200 shadow-sm">
                        <Input
                          placeholder="Enter coach invite code (e.g., JOHN1234)"
                          value={coachCode}
                          onChange={(e) => setCoachCode(e.target.value.toUpperCase())}
                          className="border-purple-200 focus:border-purple-400 focus:ring-purple-400 text-center text-lg font-mono tracking-wider"
                          maxLength={12}
                        />
                      </div>
                      <Button
                        onClick={async () => {
                          const code = coachCode.trim();
                          if (!code) {
                            toast.error("Please enter a coach code");
                            return;
                          }

                          const currentUid = auth.currentUser?.uid;
                          if (!currentUid) {
                            toast.error("You must be signed in to connect to a coach");
                            return;
                          }

                          setIsConnecting(true);
                          try {
                            const invite = await joinCoachByCode(currentUid, code);
                            setConnectedCoach(invite.coachName || invite.coachId);
                            toast.success(`Connected to ${invite.coachName || 'coach'} successfully!`);
                            setCoachCode("");
                          } catch (err: any) {
                            console.error("Join coach error:", err);
                            toast.error(err.message || "Failed to connect. Check your code and try again.");
                          } finally {
                            setIsConnecting(false);
                          }
                        }}
                        disabled={isConnecting || !coachCode.trim()}
                        className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white shadow-md h-11"
                      >
                        {isConnecting ? (
                          <>
                            <div className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent mr-2" />
                            Connecting...
                          </>
                        ) : (
                          <>
                            <MessageSquare className="size-4 mr-2" />
                            Connect to Coach
                          </>
                        )}
                      </Button>
                    </div>
                  )}
                </CardContent>
              </Card>

              {/* Risk Score Card */}
              <Card className="shadow-sm">
                <CardHeader className="pb-4">
                  <CardTitle className="flex items-center gap-2 text-lg">
                    <Target className="size-5 text-slate-700" />
                    ACL Injury Risk Score
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {/* Large Score Display */}
                  <div className={`${riskConfig.bgColor} rounded-2xl p-5 text-center`}>
                    <p className="text-sm font-medium text-slate-600 mb-2">Current Risk Level</p>
                    <p className={`text-5xl font-bold ${riskConfig.color} mb-1`}>
                      {athleteData.riskScore}
                      <span className="text-2xl">%</span>
                    </p>
                    <Badge variant="outline" className={`${riskConfig.labelColor} mt-2`}>
                      {riskConfig.label}
                    </Badge>
                  </div>

                  {/* Progress Bar */}
                  <div>
                    <Progress value={athleteData.riskScore} className="h-2.5" />
                  </div>

                  {/* Trend Info */}
                  <div className="flex items-center justify-between bg-slate-50 rounded-xl p-4">
                    <div className="flex items-center gap-2.5">
                      {trendConfig.icon}
                      <div>
                        <p className="text-xs font-medium text-slate-600">Trend</p>
                        <p className={`text-sm font-semibold ${trendConfig.textClass}`}>
                          {trendConfig.text}
                        </p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Tabs Section */}
              <Tabs defaultValue="videos" className="w-full">
                <TabsList className="grid w-full grid-cols-2 h-11">
                  <TabsTrigger value="videos" className="text-sm">
                    Recent Videos
                  </TabsTrigger>
                  <TabsTrigger value="progress" className="text-sm">
                    Progress Chart
                  </TabsTrigger>
                </TabsList>

                {/* Videos Tab */}
                <TabsContent value="videos" className="space-y-3 mt-4">
                  {recentVideos.map((video) => (
                    <Card
                      key={video.id}
                      className={`transition-all hover:shadow-md ${
                        video.status === "flagged"
                          ? "border-red-200 bg-red-50/50"
                          : "border-green-200 bg-green-50/50"
                      }`}
                    >
                      <CardContent className="p-4">
                        <div className="flex items-start justify-between mb-3">
                          <div>
                            <p className="font-medium text-slate-900">{video.exercise}</p>
                            <p className="text-xs text-slate-500 mt-0.5">
                              {video.date} • {video.time}
                            </p>
                          </div>
                          {video.status === "flagged" ? (
                            <Badge
                              variant="outline"
                              className="bg-red-100 text-red-700 border-red-200"
                            >
                              <AlertTriangle className="size-3 mr-1" />
                              Flagged
                            </Badge>
                          ) : (
                            <Badge
                              variant="outline"
                              className="bg-green-100 text-green-700 border-green-200"
                            >
                              <CheckCircle className="size-3 mr-1" />
                              Cleared
                            </Badge>
                          )}
                        </div>
                        <div className="grid grid-cols-2 gap-2.5">
                          <div className="bg-white rounded-lg p-2.5 border border-slate-200">
                            <p className="text-xs text-slate-600 mb-0.5">LESS Score</p>
                            <p
                              className={`text-lg font-bold ${
                                video.lessScore > 5 ? "text-red-600" : "text-green-600"
                              }`}
                            >
                              {video.lessScore}
                              <span className="text-sm text-slate-500">/5</span>
                            </p>
                          </div>
                          <div className="bg-white rounded-lg p-2.5 border border-slate-200">
                            <p className="text-xs text-slate-600 mb-0.5">SLS FPPA</p>
                            <p
                              className={`text-lg font-bold ${
                                video.slsScore > 15 ? "text-red-600" : "text-green-600"
                              }`}
                            >
                              {video.slsScore}
                              <span className="text-sm text-slate-500">°</span>
                            </p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </TabsContent>

                {/* Progress Tab */}
                <TabsContent value="progress" className="mt-4">
                  <Card className="shadow-sm">
                    <CardContent className="p-5">
                      <h4 className="font-semibold text-slate-900 mb-4">Risk Score Trend</h4>
                      <div className="space-y-4">
                        {progressMetrics.map((metric, idx) => (
                          <div key={idx} className="space-y-2">
                            <div className="flex items-center justify-between">
                              <span className="text-sm font-medium text-slate-700">
                                {metric.month} 2025
                              </span>
                              <span
                                className={`text-lg font-bold ${
                                  metric.score < 50
                                    ? "text-green-600"
                                    : metric.score < 70
                                    ? "text-amber-600"
                                    : "text-red-600"
                                }`}
                              >
                                {metric.score}%
                              </span>
                            </div>
                            <Progress value={metric.score} className="h-2.5" />
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>
              </Tabs>
            </div>
          </div>

          {/* Fixed Footer Button */}
          <div className="flex-shrink-0 pt-4 border-t border-slate-200 bg-white">
            {feedbackSent ? (
              <Button
                disabled
                className="w-full h-12 bg-green-50 border-2 border-green-300 text-green-700 hover:bg-green-50"
              >
                <CheckCircle className="size-5 mr-2" />
                Message Sent to {athleteData.name}
              </Button>
            ) : (
              <Button
                onClick={onSendMessage}
                className="w-full h-12 bg-gradient-to-r from-teal-600 to-cyan-600 hover:from-teal-700 hover:to-cyan-700 shadow-lg text-base font-medium"
              >
                <MessageSquare className="size-5 mr-2" />
                Send Message to {athleteData.name}
              </Button>
            )}
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
}