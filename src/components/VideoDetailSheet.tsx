import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from "./ui/sheet";
import { Card, CardContent } from "./ui/card";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Progress } from "./ui/progress";
import {
  Play,
  AlertTriangle,
  Calendar,
  User,
  TrendingUp,
  Activity,
  MessageSquare,
} from "lucide-react";

interface VideoDetailSheetProps {
  isOpen: boolean;
  onClose: () => void;
  onSendFeedback?: () => void;
  videoData?: {
    athleteName: string;
    athleteInitials: string;
    date: string;
    time: string;
    exerciseType: string;
    riskLevel: "high" | "moderate" | "low";
    lessScore: number;
    slsScore: number;
    issues: string[];
  };
}

export function VideoDetailSheet({
  isOpen,
  onClose,
  onSendFeedback,
  videoData,
}: VideoDetailSheetProps) {
  if (!videoData) return null;

  const getRiskColor = (level: string) => {
    switch (level) {
      case "high":
        return "bg-red-600";
      case "moderate":
        return "bg-amber-600";
      default:
        return "bg-green-600";
    }
  };

  return (
    <Sheet open={isOpen} onOpenChange={onClose}>
      <SheetContent
        side="bottom"
        className="h-screen max-h-screen overflow-hidden flex flex-col p-0"
      >
        {/* Fixed Header */}
        <SheetHeader className="px-4 sm:px-6 pb-4 pt-6 border-b border-slate-200 bg-white flex-shrink-0">
          <SheetTitle className="flex items-center gap-2 text-lg sm:text-xl">
            <Play className="size-5 sm:size-6 text-teal-600" />
            Video Analysis
          </SheetTitle>
          <SheetDescription className="text-xs sm:text-sm">
            Detailed assessment of movement patterns and risk factors
          </SheetDescription>
        </SheetHeader>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-4 sm:space-y-6 py-6 max-w-4xl mx-auto">
            {/* Athlete Info */}
            <Card className="border-2 border-teal-200 bg-gradient-to-r from-teal-50 to-cyan-50">
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div
                      className={`w-12 h-12 ${getRiskColor(
                        videoData.riskLevel
                      )} rounded-full flex items-center justify-center text-white`}
                    >
                      {videoData.athleteInitials}
                    </div>
                    <div>
                      <p className="text-sm text-slate-900">{videoData.athleteName}</p>
                      <div className="flex items-center gap-2 text-xs text-slate-600 mt-0.5">
                        <Calendar className="size-3" />
                        <span>
                          {videoData.date} at {videoData.time}
                        </span>
                      </div>
                    </div>
                  </div>
                  <Badge
                    variant={videoData.riskLevel === "high" ? "destructive" : "default"}
                    className={getRiskColor(videoData.riskLevel)}
                  >
                    {videoData.riskLevel.charAt(0).toUpperCase() + videoData.riskLevel.slice(1)}{" "}
                    Risk
                  </Badge>
                </div>
              </CardContent>
            </Card>

            {/* Video Player */}
            <Card className="border-2 border-slate-200">
              <CardContent className="p-0">
                <div className="aspect-video bg-gradient-to-br from-slate-900 to-slate-700 rounded-t-lg overflow-hidden">
                  <video
                    className="w-full h-full object-contain"
                    controls
                    poster="/placeholder-video-poster.jpg"
                  >
                    <source src="/videos/binit-karki-warmup.mp4" type="video/mp4" />
                    <source src="/videos/binit-karki-warmup.webm" type="video/webm" />
                    {/* Fallback content */}
                    <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-slate-900 to-slate-700">
                      <div className="text-center text-white">
                        <Play className="size-16 mx-auto mb-3 opacity-60" />
                        <p className="text-sm opacity-80">Video Player</p>
                        <p className="text-xs opacity-60 mt-1">{videoData.exerciseType}</p>
                      </div>
                    </div>
                  </video>
                </div>
              </CardContent>
            </Card>

            {/* Assessment Scores */}
            <Card className="border-2 border-red-200">
              <CardContent className="p-4 space-y-4">
                <div className="flex items-center gap-2 mb-2">
                  <Activity className="size-5 text-red-600" />
                  <p className="text-sm text-slate-900">Assessment Scores</p>
                </div>

                {/* LESS Score */}
                <div className="bg-red-50 rounded-lg p-3 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-slate-700">LESS Score</span>
                    <span className="text-lg text-red-700">{videoData.lessScore}/5</span>
                  </div>
                  <Progress value={(videoData.lessScore / 5) * 100} className="h-2 bg-red-200" />
                  <p className="text-xs text-slate-600">
                    Landing Error Scoring System - Higher scores indicate increased risk
                  </p>
                </div>

                {/* SLS FPPA Score */}
                <div className="bg-red-50 rounded-lg p-3 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-slate-700">SLS FPPA Angle</span>
                    <span className="text-lg text-red-700">{videoData.slsScore}°</span>
                  </div>
                  <Progress
                    value={Math.min((videoData.slsScore / 30) * 100, 100)}
                    className="h-2 bg-red-200"
                  />
                  <p className="text-xs text-slate-600">
                    Single Leg Squat Frontal Plane Projection Angle - Target: {"<"}10°
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Issues Detected */}
            <Card className="border-2 border-red-200">
              <CardContent className="p-4">
                <div className="flex items-center gap-2 mb-3">
                  <AlertTriangle className="size-5 text-red-600" />
                  <p className="text-sm text-slate-900">Issues Detected</p>
                </div>
                <ul className="space-y-2">
                  {videoData.issues.map((issue, idx) => (
                    <li key={idx} className="flex items-start gap-2 bg-red-50 rounded-lg p-2.5">
                      <span className="text-red-500 mt-0.5">•</span>
                      <span className="text-sm text-red-700 flex-1">{issue}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            {/* Recommended Interventions */}
            <Card className="border-2 border-teal-200 bg-gradient-to-br from-teal-50 to-cyan-50">
              <CardContent className="p-4">
                <div className="flex items-center gap-2 mb-3">
                  <TrendingUp className="size-5 text-teal-600" />
                  <p className="text-sm text-slate-900">Recommended Focus Areas</p>
                </div>
                <ul className="space-y-2">
                  <li className="flex items-start gap-2">
                    <span className="text-teal-600 mt-0.5">→</span>
                    <span className="text-sm text-slate-700">
                      Strengthen hip abductors and external rotators
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-teal-600 mt-0.5">→</span>
                    <span className="text-sm text-slate-700">
                      Practice proper landing mechanics with verbal cues
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-teal-600 mt-0.5">→</span>
                    <span className="text-sm text-slate-700">
                      Increase awareness of knee alignment during movements
                    </span>
                  </li>
                </ul>
              </CardContent>
            </Card>

            {/* Action Buttons */}
            <div className="flex gap-3 pt-2 pb-8">
              <Button variant="outline" onClick={onClose} className="flex-1">
                Close
              </Button>
              <Button
                onClick={onSendFeedback}
                className="flex-1 bg-gradient-to-r from-teal-600 to-cyan-600 hover:from-teal-700 hover:to-cyan-700"
              >
                <MessageSquare className="size-4 mr-2" />
                Send Feedback
              </Button>
            </div>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
}
