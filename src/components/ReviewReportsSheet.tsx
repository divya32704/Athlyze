import { useState } from "react";
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from "./ui/sheet";
import { Card, CardContent } from "./ui/card";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { VideoDetailSheet } from "./VideoDetailSheet";
import { CoachMessaging } from "./CoachMessaging";
import { AthleteDetailSheet } from "./AthleteDetailSheet";
import { toast } from "sonner";
import {
  AlertCircle,
  Play,
  TrendingUp,
  Calendar,
  User,
  MessageSquare,
  CheckCircle,
} from "lucide-react";

interface ReviewReportsSheetProps {
  isOpen: boolean;
  onClose: () => void;
}

export function ReviewReportsSheet({ isOpen, onClose }: ReviewReportsSheetProps) {
  const [isVideoDetailOpen, setIsVideoDetailOpen] = useState(false);
  const [isMessagingOpen, setIsMessagingOpen] = useState(false);
  const [isAthleteDetailOpen, setIsAthleteDetailOpen] = useState(false);
  const [selectedVideo, setSelectedVideo] = useState<any>(null);
  const [selectedFatigueReport, setSelectedFatigueReport] = useState<any>(null);
  const [selectedAthlete, setSelectedAthlete] = useState<any>(null);
  const [feedbackSentItems, setFeedbackSentItems] = useState<Set<string>>(new Set());

  const flaggedVideos = [
    {
      id: "1",
      athleteName: "Binit Karki",
      athleteInitials: "BK",
      date: "2025-11-12",
      time: "10:00 PM",
      exerciseType: "Squat",
      riskLevel: "medium" as const,
      lessScore: 6,
      slsScore: 16,
      issues: ["Movement analysis: Review recommended", "Form needs attention"],
      status: "pending" as const,
    },
  ];

  const fatigueReports = [
    {
      id: "1",
      athleteName: "Emma Rodriguez",
      athleteInitials: "ER",
      date: "2025-10-31",
      time: "8:00 AM",
      level: "moderate" as const,
      notes: "Feeling tired after yesterday's practice. Legs feel heavy.",
      training: "Team practice - 2 hours",
    },
    {
      id: "2",
      athleteName: "Jordan Lee",
      athleteInitials: "JL",
      date: "2025-10-30",
      time: "7:30 PM",
      level: "mild" as const,
      notes: "Slight muscle soreness in quads",
      training: "Strength training - 1 hour",
    },
    {
      id: "3",
      athleteName: "Marcus Wilson",
      athleteInitials: "MW",
      date: "2025-10-29",
      time: "9:00 AM",
      level: "severe" as const,
      notes: "Very fatigued, had trouble sleeping. Concerned about overtraining.",
      training: "Full practice + conditioning",
    },
  ];

  const getRiskColor = (level: string) => {
    switch (level) {
      case "high":
      case "severe":
        return "bg-red-600";
      case "moderate":
        return "bg-amber-600";
      case "mild":
        return "bg-yellow-600";
      default:
        return "bg-slate-600";
    }
  };

  const handleViewVideo = (video: any) => {
    setSelectedVideo(video);
    setIsVideoDetailOpen(true);
  };

  const handleSendVideoFeedback = (video: any) => {
    // Mark feedback as sent
    setFeedbackSentItems((prev) => new Set(prev).add(video.id));

    // Show success notification
    toast.success(`Feedback sent to ${video.athleteName}!`, {
      description: "Movement analysis and recommendations have been delivered.",
      duration: 4000,
    });
  };

  const handleViewAthlete = (report: any) => {
    setSelectedFatigueReport(report);
    // Create athlete data from fatigue report
    setSelectedAthlete({
      id: parseInt(report.id),
      name: report.athleteName,
      initials: report.athleteInitials,
      riskScore: report.level === "severe" ? 78 : report.level === "moderate" ? 65 : 55,
      trend: report.level === "severe" ? "worsening" : "stable",
      streak: 0,
      totalVideos: 15,
      flaggedVideos: report.level === "severe" ? 3 : 1,
      color: report.level === "severe" ? "bg-red-600" : "bg-amber-600",
    });
    setIsAthleteDetailOpen(true);
  };

  const handleSendMessage = (report: any) => {
    // Create athlete data from fatigue report
    setSelectedAthlete({
      id: parseInt(report.id),
      name: report.athleteName,
      initials: report.athleteInitials,
      riskScore: report.level === "severe" ? 78 : report.level === "moderate" ? 65 : 55,
      trend: report.level === "severe" ? "worsening" : "stable",
      streak: 8,
      color: report.level === "severe" ? "bg-red-600" : "bg-amber-600",
    });
    setIsMessagingOpen(true);
  };

  const handleSendFeedbackFromVideo = () => {
    setIsVideoDetailOpen(false);
    // Create athlete data from selected video
    if (selectedVideo) {
      setSelectedAthlete({
        id: parseInt(selectedVideo.id),
        name: selectedVideo.athleteName,
        initials: selectedVideo.athleteInitials,
        riskScore: selectedVideo.riskLevel === "high" ? 78 : 55,
        trend: "worsening",
        streak: 12,
        color: "bg-red-600",
      });
      setIsMessagingOpen(true);
    }
  };

  const handleSendMessageFromAthlete = () => {
    setIsAthleteDetailOpen(false);
    setIsMessagingOpen(true);
  };

  const handleFeedbackSent = (itemId: string) => {
    setFeedbackSentItems((prev) => new Set(prev).add(itemId));
  };

  const isFeedbackSent = (itemId: string) => {
    return feedbackSentItems.has(itemId);
  };

  return (
    <Sheet open={isOpen} onOpenChange={onClose}>
      <SheetContent side="bottom" className="h-[90vh] overflow-y-auto px-6">
        <SheetHeader className="px-0">
          <SheetTitle className="flex items-center gap-2">
            <AlertCircle className="size-5 text-amber-600" />
            Review Reports
          </SheetTitle>
          <SheetDescription>
            Review flagged videos and athlete check-ins requiring attention
          </SheetDescription>
        </SheetHeader>

        <Tabs defaultValue="videos" className="mt-6">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="videos">Flagged Videos ({flaggedVideos.length})</TabsTrigger>
            <TabsTrigger value="fatigue">Fatigue Reports ({fatigueReports.length})</TabsTrigger>
          </TabsList>

          {/* Flagged Videos Tab */}
          <TabsContent value="videos" className="space-y-3 mt-4">
            {flaggedVideos.map((video) => (
              <Card
                key={video.id}
                className="border-2 border-red-200 bg-gradient-to-br from-red-50 to-rose-50"
              >
                <CardContent className="p-4 space-y-3">
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-3">
                      <div
                        className={`w-10 h-10 ${getRiskColor(
                          video.riskLevel
                        )} rounded-full flex items-center justify-center text-white`}
                      >
                        {video.athleteInitials}
                      </div>
                      <div>
                        <p className="text-sm text-slate-900">{video.athleteName}</p>
                        <div className="flex items-center gap-2 text-xs text-slate-600 mt-0.5">
                          <Calendar className="size-3" />
                          <span>
                            {video.date} at {video.time}
                          </span>
                        </div>
                      </div>
                    </div>
                    <Badge variant="destructive" className="bg-red-600">
                      High Risk
                    </Badge>
                  </div>

                  <div className="bg-white/60 rounded-lg p-3 space-y-2">
                    <div className="flex items-center gap-2">
                      <Play className="size-4 text-slate-600" />
                      <p className="text-sm text-slate-900">{video.exerciseType}</p>
                    </div>
                    <div className="grid grid-cols-2 gap-2 text-xs">
                      <div className="flex items-center gap-1">
                        <span className="text-slate-600">LESS Score:</span>
                        <span className="text-red-700">{video.lessScore}/5</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <span className="text-slate-600">SLS FPPA:</span>
                        <span className="text-red-700">{video.slsScore}°</span>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <p className="text-xs text-slate-600">Issues Detected:</p>
                    <ul className="space-y-1">
                      {video.issues.map((issue, idx) => (
                        <li key={idx} className="text-xs text-red-700 flex items-start gap-1.5">
                          <span className="text-red-500 mt-0.5">•</span>
                          <span>{issue}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex gap-2 pt-2">
                    <Button
                      size="sm"
                      onClick={() => handleViewVideo(video)}
                      className="flex-1 bg-gradient-to-r from-teal-600 to-cyan-600 hover:from-teal-700 hover:to-cyan-700"
                    >
                      <Play className="size-3 mr-1.5" />
                      View Video
                    </Button>
                    {isFeedbackSent(video.id) ? (
                      <Button
                        size="sm"
                        variant="outline"
                        disabled
                        className="flex-1 bg-green-50 border-green-300 text-green-700 cursor-not-allowed"
                      >
                        <CheckCircle className="size-3 mr-1.5" />
                        Feedback Sent
                      </Button>
                    ) : (
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => handleSendVideoFeedback(video)}
                        className="flex-1"
                      >
                        <MessageSquare className="size-3 mr-1.5" />
                        Send Feedback
                      </Button>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))}
          </TabsContent>

          {/* Fatigue Reports Tab */}
          <TabsContent value="fatigue" className="space-y-3 mt-4">
            {fatigueReports.map((report) => (
              <Card
                key={report.id}
                className={`border-2 ${
                  report.level === "severe"
                    ? "border-red-200 bg-gradient-to-br from-red-50 to-rose-50"
                    : report.level === "moderate"
                    ? "border-amber-200 bg-gradient-to-br from-amber-50 to-yellow-50"
                    : "border-yellow-200 bg-gradient-to-br from-yellow-50 to-amber-50"
                }`}
              >
                <CardContent className="p-4 space-y-3">
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-3">
                      <div
                        className={`w-10 h-10 ${getRiskColor(
                          report.level
                        )} rounded-full flex items-center justify-center text-white`}
                      >
                        {report.athleteInitials}
                      </div>
                      <div>
                        <p className="text-sm text-slate-900">{report.athleteName}</p>
                        <div className="flex items-center gap-2 text-xs text-slate-600 mt-0.5">
                          <Calendar className="size-3" />
                          <span>
                            {report.date} at {report.time}
                          </span>
                        </div>
                      </div>
                    </div>
                    <Badge
                      variant={report.level === "severe" ? "destructive" : "default"}
                      className={
                        report.level === "severe"
                          ? "bg-red-600"
                          : report.level === "moderate"
                          ? "bg-amber-600"
                          : "bg-yellow-600"
                      }
                    >
                      {report.level.charAt(0).toUpperCase() + report.level.slice(1)}
                    </Badge>
                  </div>

                  <div className="bg-white/60 rounded-lg p-3 space-y-2">
                    <div className="flex items-center gap-2">
                      <TrendingUp className="size-4 text-slate-600" />
                      <p className="text-xs text-slate-700">{report.training}</p>
                    </div>
                    <div className="flex items-start gap-2 mt-2">
                      <MessageSquare className="size-4 text-slate-600 flex-shrink-0 mt-0.5" />
                      <p className="text-sm text-slate-700">{report.notes}</p>
                    </div>
                  </div>

                  <div className="flex gap-2 pt-2">
                    <Button
                      size="sm"
                      onClick={() => handleViewAthlete(report)}
                      className="flex-1 bg-gradient-to-r from-teal-600 to-cyan-600 hover:from-teal-700 hover:to-cyan-700"
                    >
                      <User className="size-3 mr-1.5" />
                      View Athlete
                    </Button>
                    {isFeedbackSent(report.id) ? (
                      <Button
                        size="sm"
                        variant="outline"
                        disabled
                        className="flex-1 bg-green-50 border-green-300 text-green-700 cursor-not-allowed"
                      >
                        <CheckCircle className="size-3 mr-1.5" />
                        Message Sent
                      </Button>
                    ) : (
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => handleSendMessage(report)}
                        className="flex-1"
                      >
                        <MessageSquare className="size-3 mr-1.5" />
                        Send Message
                      </Button>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))}
          </TabsContent>
        </Tabs>
      </SheetContent>

      {/* Messaging View */}
      {isMessagingOpen && selectedAthlete ? (
        <div className="fixed inset-0 bg-slate-50 z-[100] overflow-y-auto">
          <CoachMessaging athleteData={selectedAthlete} onBack={() => setIsMessagingOpen(false)} />
        </div>
      ) : (
        <>
          {/* Video Detail Sheet */}
          <VideoDetailSheet
            isOpen={isVideoDetailOpen}
            onClose={() => setIsVideoDetailOpen(false)}
            onSendFeedback={handleSendFeedbackFromVideo}
            videoData={
              selectedVideo
                ? {
                    athleteName: selectedVideo.athleteName,
                    athleteInitials: selectedVideo.athleteInitials,
                    date: selectedVideo.date,
                    time: selectedVideo.time,
                    exerciseType: selectedVideo.exerciseType,
                    riskLevel: selectedVideo.riskLevel,
                    lessScore: selectedVideo.lessScore,
                    slsScore: selectedVideo.slsScore,
                    issues: selectedVideo.issues,
                  }
                : undefined
            }
          />

          {/* Athlete Detail Sheet */}
          <AthleteDetailSheet
            isOpen={isAthleteDetailOpen}
            onClose={() => setIsAthleteDetailOpen(false)}
            onSendMessage={handleSendMessageFromAthlete}
            feedbackSent={false}
            athleteData={selectedAthlete}
          />
        </>
      )}
    </Sheet>
  );
}
