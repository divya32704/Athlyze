import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { CheckCircle2, AlertCircle, Loader2, Clock, ChevronRight, UserCheck } from "lucide-react";
import { useState } from "react";
import { VideoAnalysisDetail } from "./VideoAnalysisDetail";

interface Upload {
  id: string;
  date: string;
  status: "analyzing" | "cleared" | "flagged";
  timestamp: string;
  flaggedReason?: string;
  analysisData?: any;
  exerciseType?: string;
}

interface RecentUploadsProps {
  uploads: Upload[];
}

export function RecentUploads({ uploads }: RecentUploadsProps) {
  const [selectedUpload, setSelectedUpload] = useState<Upload | null>(null);

  // Sample data for first-time users
  const sampleUploads: Upload[] = [
    {
      id: "sample-1",
      date: "2024-11-01",
      status: "cleared",
      timestamp: "09:15 AM",
      exerciseType: "warm-up",
      analysisData: {
        overallStatus: "cleared",
        summary: "All movement patterns within acceptable ranges. Good technique demonstrated.",
        assessments: [
          {
            type: "LESS",
            score: 1,
            threshold: 5,
            status: "cleared",
            items: [
              {
                name: "Left Knee FPPA (peak)",
                value: "12.3°",
                status: "pass",
                description: "Frontal plane projection angle - measures knee valgus (inward collapse)",
              },
              {
                name: "Right Knee FPPA (peak)",
                value: "11.8°",
                status: "pass",
                description: "Frontal plane projection angle - measures knee valgus (inward collapse)",
              },
              {
                name: "Left Knee Flexion (peak)",
                value: "58°",
                status: "pass",
                description: "Maximum knee bend angle during movement",
              },
              {
                name: "Right Knee Flexion (peak)",
                value: "56°",
                status: "pass",
                description: "Maximum knee bend angle during movement",
              },
              {
                name: "KASR (Knee-Ankle Separation Ratio)",
                value: "0.92",
                status: "pass",
                description: "Stance width ratio - values < 0.80 indicate narrow stance",
              },
            ],
            coachingCues: [],
          },
        ],
      },
    },
    {
      id: "sample-2",
      date: "2024-11-01",
      status: "flagged",
      timestamp: "10:30 AM",
      exerciseType: "squats",
      flaggedReason: "Left FPPA > 18° for 45% of frames",
      analysisData: {
        overallStatus: "flagged",
        summary:
          "Multiple movement patterns detected that increase ACL injury risk. Coach review recommended.",
        assessments: [
          {
            type: "LESS",
            score: 3,
            threshold: 5,
            status: "flagged",
            items: [
              {
                name: "Left Knee FPPA (peak)",
                value: "24.5°",
                status: "fail",
                description: "Frontal plane projection angle - measures knee valgus (inward collapse)",
              },
              {
                name: "Right Knee FPPA (peak)",
                value: "22.1°",
                status: "warning",
                description: "Frontal plane projection angle - measures knee valgus (inward collapse)",
              },
              {
                name: "Left Knee Flexion (peak)",
                value: "52°",
                status: "pass",
                description: "Maximum knee bend angle during movement",
              },
              {
                name: "Right Knee Flexion (peak)",
                value: "49°",
                status: "pass",
                description: "Maximum knee bend angle during movement",
              },
              {
                name: "KASR (Knee-Ankle Separation Ratio)",
                value: "0.87",
                status: "pass",
                description: "Stance width ratio - values < 0.85 indicate narrow stance",
              },
            ],
            coachingCues: [
              "Focus on keeping knees aligned over toes during movement",
              "Engage hip abductors to prevent knee valgus collapse",
            ],
          },
        ],
        coachFeedback: {
          coachName: "Coach Sarah Martinez",
          coachInitials: "SM",
          feedbackDate: "2024-11-01",
          feedbackTime: "10:45 AM",
          status: "completed",
          comments: "Good effort on the squats. Let's work on knee alignment during the descent phase. Focus on pushing your knees outward.",
          recommendations: [],
        },
      },
    },
    {
      id: "sample-3",
      date: "2024-11-01",
      status: "cleared",
      timestamp: "02:45 PM",
      exerciseType: "planks",
      analysisData: {
        overallStatus: "cleared",
        summary: "All movement patterns within acceptable ranges. Good technique demonstrated.",
        assessments: [
          {
            type: "LESS",
            score: 0,
            threshold: 5,
            status: "cleared",
            items: [
              {
                name: "Left Knee FPPA (peak)",
                value: "9.2°",
                status: "pass",
                description: "Frontal plane projection angle - measures knee valgus (inward collapse)",
              },
              {
                name: "Right Knee FPPA (peak)",
                value: "8.7°",
                status: "pass",
                description: "Frontal plane projection angle - measures knee valgus (inward collapse)",
              },
              {
                name: "KASR (Knee-Ankle Separation Ratio)",
                value: "0.94",
                status: "pass",
                description: "Stance width ratio - values < 0.80 indicate narrow stance",
              },
            ],
            coachingCues: [],
          },
        ],
      },
    },
  ];

  const getStatusConfig = (status: Upload["status"]) => {
    switch (status) {
      case "cleared":
        return {
          icon: CheckCircle2,
          label: "Cleared",
          variant: "default" as const,
          color: "text-green-600",
          bgColor: "bg-green-50",
        };
      case "flagged":
        return {
          icon: AlertCircle,
          label: "Flagged",
          variant: "destructive" as const,
          color: "text-red-600",
          bgColor: "bg-red-50",
        };
      case "analyzing":
        return {
          icon: Loader2,
          label: "Analyzing",
          variant: "secondary" as const,
          color: "text-blue-600",
          bgColor: "bg-blue-50",
        };
    }
  };

  const getExerciseLabel = (exerciseType?: string) => {
    if (!exerciseType) return "Warm-up Session";

    const exerciseMap: Record<string, string> = {
      "warm-up": "Warm-up Routine",
      "quad-sets": "Quad Sets",
      "straight-leg-raises": "Straight Leg Raises",
      "backward-leg-raises": "Backward Leg Raises",
      "hip-abduction": "Hip Abduction",
      squats: "Squats",
      "wall-sits": "Wall Sits",
      "reverse-lunges": "Reverse Lunges",
      "bridges-short": "Bridges (Short Leg)",
      "bridges-long": "Bridges (Long Leg)",
      planks: "Planks",
      "side-planks": "Side Planks",
    };

    return exerciseMap[exerciseType] || exerciseType;
  };

  const handleUploadClick = (upload: Upload) => {
    if (upload.status !== "analyzing" && upload.analysisData) {
      setSelectedUpload(upload);
    }
  };

  // Use sample data if no real uploads exist
  const displayUploads = uploads.length === 0 ? sampleUploads : uploads;

  return (
    <>
      <div>
        <h2 className="text-slate-900 mb-4">Recent Uploads</h2>

        <div className="space-y-3">
          {displayUploads.slice(0, 3).map((upload) => {
            const statusConfig = getStatusConfig(upload.status);
            const StatusIcon = statusConfig.icon;
            const isFlagged = upload.status === "flagged";

            return (
              <Card
                key={upload.id}
                onClick={() => handleUploadClick(upload)}
                className={`bg-white ${
                  isFlagged ? "border-2 border-teal-400" : "border border-slate-200"
                } ${
                  upload.status !== "analyzing" && upload.analysisData
                    ? "cursor-pointer hover:shadow-md transition-all"
                    : ""
                }`}
              >
                <CardContent className="p-4">
                  <div className="flex items-start gap-3">
                    {/* Icon */}
                    <div className={`flex-shrink-0 mt-0.5`}>
                      <StatusIcon
                        className={`size-5 ${
                          upload.status === "cleared"
                            ? "text-green-600"
                            : upload.status === "flagged"
                              ? "text-red-600"
                              : "text-blue-600"
                        } ${upload.status === "analyzing" ? "animate-spin" : ""}`}
                      />
                    </div>

                    {/* Content */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2 mb-1">
                        <p className="text-slate-900">{getExerciseLabel(upload.exerciseType)}</p>
                        <Badge
                          className={`flex-shrink-0 border-0 ${
                            upload.status === "cleared"
                              ? "bg-black hover:bg-black text-white"
                              : upload.status === "flagged"
                                ? "bg-red-600 hover:bg-red-700 text-white"
                                : "bg-slate-600 hover:bg-slate-700 text-white"
                          }`}
                        >
                          {statusConfig.label}
                        </Badge>
                      </div>

                      <div className="flex items-center gap-1 mb-2">
                        <Clock className="size-3 text-slate-400" />
                        <p className="text-xs text-slate-500">
                          {upload.date} • {upload.timestamp}
                        </p>
                      </div>

                      {/* Analysis Summary */}
                      {upload.analysisData && (
                        <div className="mb-2">
                          <div className={`p-3 rounded-lg flex items-center justify-between ${
                            isFlagged ? "bg-red-50" : "bg-green-50"
                          }`}>
                            <div className="flex-1">
                              {isFlagged && upload.flaggedReason && (
                                <p className="text-xs text-red-900 font-medium mb-1">{upload.flaggedReason}</p>
                              )}
                              <p className={`text-xs font-medium ${isFlagged ? "text-red-700" : "text-green-700"}`}>
                                {upload.analysisData.summary ||
                                  (isFlagged
                                    ? "Movement patterns flagged - tap to view detailed analysis"
                                    : "All movement patterns cleared - tap to view details")}
                              </p>
                            </div>
                            <ChevronRight className={`size-4 flex-shrink-0 ml-2 ${
                              isFlagged ? "text-red-600" : "text-green-600"
                            }`} />
                          </div>
                        </div>
                      )}

                      {/* Coach Feedback */}
                      {upload.analysisData?.coachFeedback && (
                        <div className="flex items-center gap-2 text-xs text-purple-600">
                          <UserCheck className="size-4" />
                          <span>Coach feedback available</span>
                        </div>
                      )}

                      {/* Coach Message */}
                      {upload.analysisData?.coachMessage && (
                        <div className="flex items-center gap-2 text-xs text-teal-600">
                          <UserCheck className="size-4" />
                          <span>Coach message available</span>
                        </div>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>

      {selectedUpload && selectedUpload.analysisData && (
        <VideoAnalysisDetail
          isOpen={!!selectedUpload}
          onClose={() => setSelectedUpload(null)}
          uploadId={selectedUpload.id}
          analysisData={selectedUpload.analysisData}
        />
      )}
    </>
  );
}
