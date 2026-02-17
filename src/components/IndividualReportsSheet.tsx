import { useState } from "react";
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from "./ui/sheet";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Progress } from "./ui/progress";
import { AthleteDetailSheet } from "./AthleteDetailSheet";
import { SendFeedbackSheet } from "./SendFeedbackSheet";
import {
  TrendingDown,
  TrendingUp,
  Activity,
  Calendar,
  Flame,
  AlertTriangle,
  CheckCircle,
  ChevronRight,
} from "lucide-react";

interface IndividualReportsSheetProps {
  isOpen: boolean;
  onClose: () => void;
}

export function IndividualReportsSheet({ isOpen, onClose }: IndividualReportsSheetProps) {
  const [isAthleteDetailOpen, setIsAthleteDetailOpen] = useState(false);
  const [isFeedbackSheetOpen, setIsFeedbackSheetOpen] = useState(false);
  const [selectedAthlete, setSelectedAthlete] = useState<any>(null);
  const [feedbackSentAthletes, setFeedbackSentAthletes] = useState<Set<string>>(new Set());

  const athletes = [
    {
      id: "1",
      name: "Maria Jackson",
      initials: "MJ",
      riskScore: 45,
      trend: "improving" as const,
      streak: 7,
      lastUpload: "Today, 8:30 AM",
      totalVideos: 24,
      flaggedVideos: 0,
      status: "cleared" as const,
      color: "green",
    },
    {
      id: "2",
      name: "Tyler Chen",
      initials: "TC",
      riskScore: 68,
      trend: "stable" as const,
      streak: 3,
      lastUpload: "Yesterday, 2:30 PM",
      totalVideos: 18,
      flaggedVideos: 2,
      status: "flagged" as const,
      color: "amber",
    },
    {
      id: "3",
      name: "Sarah Kim",
      initials: "SK",
      riskScore: 78,
      trend: "worsening" as const,
      streak: 0,
      lastUpload: "2 days ago",
      totalVideos: 15,
      flaggedVideos: 4,
      status: "flagged" as const,
      color: "red",
    },
    {
      id: "4",
      name: "Emma Rodriguez",
      initials: "ER",
      riskScore: 52,
      trend: "improving" as const,
      streak: 5,
      lastUpload: "Today, 9:15 AM",
      totalVideos: 21,
      flaggedVideos: 1,
      status: "cleared" as const,
      color: "green",
    },
    {
      id: "5",
      name: "Jordan Lee",
      initials: "JL",
      riskScore: 61,
      trend: "stable" as const,
      streak: 2,
      lastUpload: "Today, 7:45 AM",
      totalVideos: 16,
      flaggedVideos: 1,
      status: "cleared" as const,
      color: "amber",
    },
    {
      id: "6",
      name: "Marcus Wilson",
      initials: "MW",
      riskScore: 48,
      trend: "improving" as const,
      streak: 8,
      lastUpload: "Yesterday, 3:00 PM",
      totalVideos: 28,
      flaggedVideos: 0,
      status: "cleared" as const,
      color: "green",
    },
  ];

  const getStatusIcon = (status: string) => {
    if (status === "cleared") {
      return <CheckCircle className="size-4 text-green-600" />;
    }
    return <AlertTriangle className="size-4 text-red-600" />;
  };

  const getTrendIcon = (trend: string) => {
    if (trend === "improving") {
      return <TrendingDown className="size-4 text-green-600" />;
    }
    if (trend === "worsening") {
      return <TrendingUp className="size-4 text-red-600" />;
    }
    return <Activity className="size-4 text-slate-600" />;
  };

  const handleViewFullReport = (athlete: any) => {
    setSelectedAthlete(athlete);
    setIsAthleteDetailOpen(true);
  };

  const handleSendMessageFromAthlete = () => {
    setIsAthleteDetailOpen(false);
    setIsFeedbackSheetOpen(true);
  };

  const handleFeedbackSent = (athleteId: string) => {
    setFeedbackSentAthletes((prev) => new Set(prev).add(athleteId));
  };

  const getColorClasses = (color: string) => {
    switch (color) {
      case "green":
        return {
          bg: "bg-green-600",
          gradientBg: "bg-gradient-to-r from-green-50 to-emerald-50",
          border: "border-green-200",
        };
      case "amber":
        return {
          bg: "bg-amber-600",
          gradientBg: "bg-gradient-to-r from-amber-50 to-yellow-50",
          border: "border-amber-200",
        };
      case "red":
        return {
          bg: "bg-red-600",
          gradientBg: "bg-gradient-to-r from-red-50 to-rose-50",
          border: "border-red-200",
        };
      default:
        return {
          bg: "bg-slate-600",
          gradientBg: "bg-slate-50",
          border: "border-slate-200",
        };
    }
  };

  return (
    <Sheet open={isOpen} onOpenChange={onClose}>
      <SheetContent side="bottom" className="h-[90vh] overflow-y-auto px-6">
        <SheetHeader className="px-0 pb-4">
          <SheetTitle className="flex items-center gap-2">
            <Activity className="size-5 text-teal-600" />
            Individual Athlete Reports
          </SheetTitle>
          <SheetDescription>
            View detailed progress and risk assessment for each athlete
          </SheetDescription>
        </SheetHeader>

        <div className="space-y-3 pb-8">
          {athletes.map((athlete) => {
            const colors = getColorClasses(athlete.color);
            return (
              <Card key={athlete.id} className={`border-2 ${colors.border}`}>
                <CardContent className="p-4">
                  <div className="space-y-3">
                    {/* Header */}
                    <div className="flex items-start justify-between">
                      <div className="flex items-center gap-3">
                        <div
                          className={`w-11 h-11 ${colors.bg} rounded-full flex items-center justify-center text-white`}
                        >
                          {athlete.initials}
                        </div>
                        <div>
                          <p className="text-sm text-slate-900">{athlete.name}</p>
                          <div className="flex items-center gap-1.5 text-xs text-slate-500 mt-0.5">
                            <Calendar className="size-3" />
                            <span>{athlete.lastUpload}</span>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        {getStatusIcon(athlete.status)}
                        {getTrendIcon(athlete.trend)}
                      </div>
                    </div>

                    {/* Risk Score */}
                    <div className={`${colors.gradientBg} rounded-lg p-3 space-y-2`}>
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-slate-700">ACL Risk Score</span>
                        <span
                          className={`${
                            athlete.riskScore < 50
                              ? "text-green-700"
                              : athlete.riskScore < 70
                                ? "text-amber-700"
                                : "text-red-700"
                          }`}
                        >
                          {athlete.riskScore}%
                        </span>
                      </div>
                      <Progress value={athlete.riskScore} className="h-2" />
                    </div>

                    {/* Stats Grid */}
                    <div className="grid grid-cols-3 gap-2">
                      <div className="bg-slate-50 rounded-lg p-2 text-center">
                        <div className="flex items-center justify-center gap-1 mb-1">
                          <Flame className="size-3 text-orange-500" />
                        </div>
                        <p className="text-xs text-slate-600">Streak</p>
                        <p className="text-sm text-slate-900">{athlete.streak} days</p>
                      </div>
                      <div className="bg-slate-50 rounded-lg p-2 text-center">
                        <p className="text-xs text-slate-600">Videos</p>
                        <p className="text-sm text-slate-900">{athlete.totalVideos}</p>
                      </div>
                      <div className="bg-slate-50 rounded-lg p-2 text-center">
                        <p className="text-xs text-slate-600">Flagged</p>
                        <p
                          className={`text-sm ${
                            athlete.flaggedVideos > 0 ? "text-red-600" : "text-green-600"
                          }`}
                        >
                          {athlete.flaggedVideos}
                        </p>
                      </div>
                    </div>

                    {/* Status Badge */}
                    {athlete.flaggedVideos > 0 && (
                      <div className="bg-red-50 border border-red-200 rounded-lg p-2 flex items-center gap-2">
                        <AlertTriangle className="size-4 text-red-600 flex-shrink-0" />
                        <p className="text-xs text-red-700">
                          {athlete.flaggedVideos} video{athlete.flaggedVideos > 1 ? "s" : ""} need
                          {athlete.flaggedVideos === 1 ? "s" : ""} review
                        </p>
                      </div>
                    )}

                    {/* View Details Button */}
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleViewFullReport(athlete)}
                      className="w-full"
                    >
                      View Full Report
                      <ChevronRight className="size-4 ml-2" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </SheetContent>

      {/* Athlete Detail Sheet */}
      <AthleteDetailSheet
        isOpen={isAthleteDetailOpen}
        onClose={() => setIsAthleteDetailOpen(false)}
        onSendMessage={handleSendMessageFromAthlete}
        feedbackSent={selectedAthlete ? feedbackSentAthletes.has(selectedAthlete.id) : false}
        athleteData={selectedAthlete}
      />

      {/* Send Message/Feedback Sheet */}
      <SendFeedbackSheet
        isOpen={isFeedbackSheetOpen}
        onClose={() => setIsFeedbackSheetOpen(false)}
        onFeedbackSent={handleFeedbackSent}
        itemId={selectedAthlete?.id}
        athleteName={selectedAthlete?.name || ""}
        athleteInitials={selectedAthlete?.initials || ""}
        context="fatigue"
        fatigueDetails={{
          level: "moderate",
          notes: "Following up on progress",
        }}
      />
    </Sheet>
  );
}
