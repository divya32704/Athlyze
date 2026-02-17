import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetClose,
} from "./ui/sheet";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { AlertCircle, CheckCircle2, Info, TrendingUp, ArrowLeft } from "lucide-react";
import { Progress } from "./ui/progress";

interface MetricItem {
  name: string;
  value: string | number;
  status: "pass" | "fail" | "warning";
  description?: string;
}

interface AssessmentMetrics {
  type: "LESS" | "TJA" | "SLS" | "COD";
  score: number;
  threshold: number;
  status: "cleared" | "flagged";
  items: MetricItem[];
  coachingCues?: string[];
}

interface CoachFeedbackData {
  coachName: string;
  coachInitials: string;
  feedbackDate: string;
  feedbackTime: string;
  comments: string;
  recommendations: string[];
  status: "pending" | "reviewed";
}

interface CoachMessageData {
  coachName: string;
  coachInitials: string;
  messageDate: string;
  messageTime: string;
  message: string;
  status: "pending" | "sent";
}

interface AnalysisData {
  assessments: AssessmentMetrics[];
  overallStatus: "cleared" | "flagged";
  summary: string;
  coachFeedback?: CoachFeedbackData;
  coachMessage?: CoachMessageData;
}

interface VideoAnalysisDetailProps {
  isOpen: boolean;
  onClose: () => void;
  uploadId: string;
  analysisData: AnalysisData;
}

export function VideoAnalysisDetail({
  isOpen,
  onClose,
  uploadId,
  analysisData,
}: VideoAnalysisDetailProps) {
  const getAssessmentColor = (type: string) => {
    switch (type) {
      case "LESS":
        return "bg-teal-100 text-teal-700 border-teal-200";
      case "TJA":
        return "bg-cyan-100 text-cyan-700 border-cyan-200";
      case "SLS":
        return "bg-blue-100 text-blue-700 border-blue-200";
      case "COD":
        return "bg-purple-100 text-purple-700 border-purple-200";
      default:
        return "bg-slate-100 text-slate-700 border-slate-200";
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "pass":
        return <CheckCircle2 className="size-4 text-green-600" />;
      case "fail":
        return <AlertCircle className="size-4 text-red-600" />;
      case "warning":
        return <Info className="size-4 text-amber-600" />;
    }
  };

  const getAssessmentDescription = (type: string) => {
    switch (type) {
      case "LESS":
        return "Landing Error Scoring System (Drop Vertical Jump)";
      case "TJA":
        return "Tuck Jump Assessment";
      case "SLS":
        return "Single-Leg Squat Assessment";
      case "COD":
        return "Cutting / Change-of-Direction";
    }
  };

  return (
    <Sheet open={isOpen} onOpenChange={onClose}>
      <SheetContent
        side="bottom"
        className="h-screen max-h-screen overflow-hidden flex flex-col p-0"
        hideCloseButton
      >
        {/* Fixed Header */}
        <SheetHeader className="relative pt-4 pb-3 px-4 sm:px-6 border-b border-slate-200 bg-white flex-shrink-0">
          <SheetClose className="absolute left-4 top-4 p-2 hover:bg-slate-100 rounded-lg transition-colors z-10">
            <ArrowLeft className="size-5 sm:size-6 text-slate-600" />
          </SheetClose>
          <SheetTitle className="text-center pt-1 text-lg sm:text-xl">
            Video Analysis Details
          </SheetTitle>
          <SheetDescription className="text-center text-xs sm:text-sm">
            Detailed breakdown of movement assessment
          </SheetDescription>
        </SheetHeader>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto px-4 sm:px-6 lg:px-8">
          <div className="mt-6 space-y-4 sm:space-y-6 pb-6 max-w-4xl mx-auto">
            {/* Overall Summary */}
            <Card
              className={
                analysisData.overallStatus === "flagged"
                  ? "border-2 border-red-200 bg-red-50"
                  : "border-2 border-green-200 bg-green-50"
              }
            >
              <CardContent className="pt-6">
                <div className="flex items-start gap-3">
                  <div
                    className={`p-2 rounded-lg ${
                      analysisData.overallStatus === "flagged" ? "bg-red-100" : "bg-green-100"
                    }`}
                  >
                    {analysisData.overallStatus === "flagged" ? (
                      <AlertCircle className="size-6 text-red-600" />
                    ) : (
                      <CheckCircle2 className="size-6 text-green-600" />
                    )}
                  </div>
                  <div className="flex-1">
                    <p
                      className={
                        analysisData.overallStatus === "flagged" ? "text-red-900" : "text-green-900"
                      }
                    >
                      {analysisData.overallStatus === "flagged"
                        ? "Movement Patterns Flagged"
                        : "Movement Patterns Cleared"}
                    </p>
                    <p
                      className={`text-sm mt-1 ${
                        analysisData.overallStatus === "flagged" ? "text-red-700" : "text-green-700"
                      }`}
                    >
                      {analysisData.summary ||
                        (analysisData.overallStatus === "flagged"
                          ? "Movement patterns detected that may increase injury risk."
                          : "All movement patterns within acceptable ranges.")}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Assessments */}
            {analysisData.assessments.map((assessment, index) => (
              <Card key={index}>
                <CardHeader className="pb-3">
                  <div className="flex items-start justify-between">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <Badge className={`${getAssessmentColor(assessment.type)} border`}>
                          {assessment.type}
                        </Badge>
                        {assessment.status === "flagged" && (
                          <Badge variant="destructive" className="text-xs">
                            Flagged
                          </Badge>
                        )}
                        {assessment.status === "cleared" && (
                          <Badge
                            variant="default"
                            className="text-xs bg-green-100 text-green-700 border-green-200"
                          >
                            Cleared
                          </Badge>
                        )}
                      </div>
                      <CardTitle className="text-sm">
                        {getAssessmentDescription(assessment.type)}
                      </CardTitle>
                    </div>
                    <div className="text-right">
                      <p
                        className={`text-2xl ${
                          assessment.status === "flagged" ? "text-red-600" : "text-green-600"
                        }`}
                      >
                        {assessment.score}
                      </p>
                      <p className="text-xs text-slate-500">/ {assessment.threshold} threshold</p>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-3">
                  {/* Progress Bar */}
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs text-slate-600">Score</span>
                      <span className="text-xs text-slate-600">
                        {assessment.score} / {assessment.threshold}
                      </span>
                    </div>
                    <Progress
                      value={(assessment.score / assessment.threshold) * 100}
                      className={
                        assessment.status === "flagged"
                          ? "[&>div]:bg-red-500"
                          : "[&>div]:bg-green-500"
                      }
                    />
                  </div>

                  {/* Metric Items */}
                  {assessment.items && assessment.items.length > 0 ? (
                    <div className="space-y-2 mt-4">
                      <p className="text-sm text-slate-700">Detailed Metrics:</p>
                      {assessment.items.map((item, itemIndex) => (
                        <div
                          key={itemIndex}
                          className="flex items-start gap-2 p-2 bg-slate-50 rounded-lg"
                        >
                          {getStatusIcon(item.status)}
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center justify-between">
                              <p className="text-sm text-slate-900">{item.name}</p>
                              <span className="text-sm text-slate-600">{item.value}</span>
                            </div>
                            {item.description && (
                              <p className="text-xs text-slate-500 mt-1">{item.description}</p>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="mt-4 p-3 bg-slate-50 rounded-lg text-center">
                      <p className="text-sm text-slate-600">
                        No detailed metrics available for this analysis.
                      </p>
                    </div>
                  )}

                  {/* Coaching Cues */}
                  {assessment.coachingCues && assessment.coachingCues.length > 0 && (
                    <div className="mt-4 p-3 bg-gradient-to-br from-teal-50 to-cyan-50 rounded-lg border border-teal-100">
                      <div className="flex items-start gap-2">
                        <TrendingUp className="size-4 text-teal-600 mt-0.5 flex-shrink-0" />
                        <div>
                          <p className="text-sm text-teal-900">Coaching Cues:</p>
                          <ul className="text-sm text-teal-800 mt-2 space-y-1">
                            {assessment.coachingCues.map((cue, cueIndex) => (
                              <li key={cueIndex} className="flex items-start gap-2">
                                <span className="text-teal-600 mt-0.5">•</span>
                                <span>{cue}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
}
