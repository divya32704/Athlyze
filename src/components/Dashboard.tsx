import { useState } from "react";
import { ParameterChart } from "./ParameterChart";
import { RecentUploads } from "./RecentUploads";
import { VideoUploadSheet } from "./VideoUploadSheet";
import { AnalysisResultsModal } from "./AnalysisResultsModal";
import { WomensDashboardFeatures } from "./WomensDashboardFeatures";
import { CoachMessagesSection } from "./CoachMessagesSection";
import { Upload, TrendingDown, Video, LineChart, Activity, Sparkles, Heart } from "lucide-react";
import { Button } from "./ui/button";
import { Card, CardContent } from "./ui/card";
import { Badge } from "./ui/badge";
import { saveFlaggedVideo } from "../lib/connections";
import { toast } from "sonner";

interface Upload {
  id: string;
  date: string;
  status: "analyzing" | "cleared" | "flagged";
  timestamp: string;
  flaggedReason?: string;
  analysisData?: any;
  exerciseType?: string;
}

interface DashboardProps {
  uploads: Upload[];
  gender?: "male" | "female" | "prefer_not_to_say";
  lastPeriodDate?: string;
  userId?: string;
  userName?: string;
  connectedCoaches?: Array<{
    id: string;
    name: string;
    email: string;
  }>;
}

export function Dashboard({
  uploads: initialUploads,
  gender,
  lastPeriodDate,
  userId,
  userName,
  connectedCoaches = [],
}: DashboardProps) {
  const [uploads, setUploads] = useState(initialUploads);
  const [isUploadOpen, setIsUploadOpen] = useState(false);
  const [isAnalysisModalOpen, setIsAnalysisModalOpen] = useState(false);
  const [currentUpload, setCurrentUpload] = useState<{ file: File; exerciseType: string } | null>(
    null
  );

  // Check if this is a first-time user with no data
  const isFirstTimeUser = uploads.length === 0;

  // Check if user is female for showing women-specific features
  const isFemaleAthlete = gender === "female";

  // Debug logging
  console.log(
    "Dashboard - Gender:",
    gender,
    "| Is Female:",
    isFemaleAthlete,
    "| Last Period:",
    lastPeriodDate
  );

  const handleVideoUpload = (file: File, exerciseType: string) => {
    // Store upload info and open analysis modal immediately
    setCurrentUpload({ file, exerciseType });
    setIsUploadOpen(false);
    setIsAnalysisModalOpen(true);
  };

  const handleAnalysisComplete = async (analysisData: any) => {
    if (!currentUpload) return;

    // Add upload to history with analysis results
    const newUpload = {
      id: Date.now().toString(),
      date: new Date().toISOString().split("T")[0],
      status: analysisData.overallStatus === "flagged" ? "flagged" : ("cleared" as const),
      timestamp: new Date().toLocaleTimeString("en-US", {
        hour: "2-digit",
        minute: "2-digit",
      }),
      exerciseType: currentUpload.exerciseType,
      flaggedReason:
        analysisData.overallStatus === "flagged"
          ? `${
              analysisData.assessments.find((a: any) => a.status === "flagged")?.name ||
              "Movement analysis"
            }: Review recommended`
          : undefined,
      analysisData: analysisData,
    };

    setUploads([newUpload, ...uploads]);

    // If video is flagged and user is connected to a coach, save it to Firestore
    if (analysisData.overallStatus === "flagged" && userId && userName) {
      try {
        await saveFlaggedVideo(userId, userName, {
          exerciseType: currentUpload.exerciseType,
          flaggedReason: newUpload.flaggedReason || "Form issue detected",
          analysisData: analysisData,
          videoFile: currentUpload.file, // Pass the actual file for upload to Storage
        });
        console.log("Flagged video saved for coach review");

        // Show success message to athlete
        if (connectedCoaches && connectedCoaches.length > 0) {
          const coachNames = connectedCoaches.map((c) => c.name).join(", ");
          toast.success(
            `Video flagged and sent to ${
              connectedCoaches.length > 1 ? "coaches" : "coach"
            } ${coachNames} for review`,
            {
              description: "Your coach will review the video and provide personalized feedback",
              duration: 5000,
            }
          );
        }
      } catch (error) {
        console.error("Failed to save flagged video:", error);
        toast.error("Failed to send video to coach for review");
      }
    }
  };

  const handleAnalysisModalClose = () => {
    setIsAnalysisModalOpen(false);
    setCurrentUpload(null);
  };

  // Render empty state for first-time users
  if (isFirstTimeUser) {
    return (
      <div className="pb-6">
        {/* Female-Specific Features for First-Time Users */}
        {isFemaleAthlete && (
          <div className="px-4 sm:px-6 lg:px-8 pt-6 pb-4">
            <WomensDashboardFeatures lastPeriodDate={lastPeriodDate} />
          </div>
        )}

        {/* Upload CTA */}
        <div className="px-4 sm:px-6 lg:px-8 pt-6 pb-6">
          <Button
            onClick={() => setIsUploadOpen(true)}
            className="w-full max-w-md mx-auto bg-gradient-to-r from-teal-600 to-cyan-600 hover:from-teal-700 hover:to-cyan-700 h-14 text-white shadow-md"
          >
            <Upload className="size-5 mr-2" />
            Upload Your First Video
          </Button>
        </div>

        {/* Risk Parameters Graph - Shows Empty/Initial State */}
        <div className="px-4 sm:px-6 lg:px-8 pb-6">
          <ParameterChart />
        </div>

        {/* Recent Uploads - Empty State */}
        <div className="px-4 sm:px-6 lg:px-8 pb-6">
          <RecentUploads uploads={[]} />
        </div>

        {/* Getting Started Tips */}
        <div className="px-4 sm:px-6 lg:px-8">
          <div className="bg-teal-50 rounded-xl p-4 sm:p-6 border border-teal-100 max-w-2xl mx-auto">
            <p className="text-teal-900 mb-2 font-semibold">💡 Getting Started Tips</p>
            <ul className="space-y-2 text-sm sm:text-base text-teal-700">
              <li className="flex items-start gap-2">
                <span className="text-teal-500 mt-0.5">•</span>
                <span>Film your exercises in good lighting from the front or side view</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-teal-500 mt-0.5">•</span>
                <span>Make sure your full body is visible in the frame</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-teal-500 mt-0.5">•</span>
                <span>Upload warm-up, squat, or jump exercises for best analysis</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Upload Sheet */}
        <VideoUploadSheet
          isOpen={isUploadOpen}
          onClose={() => setIsUploadOpen(false)}
          onUpload={handleVideoUpload}
        />

        {/* Analysis Results Modal */}
        {currentUpload && (
          <AnalysisResultsModal
            isOpen={isAnalysisModalOpen}
            onClose={handleAnalysisModalClose}
            exerciseType={currentUpload.exerciseType}
            fileName={currentUpload.file.name}
            onComplete={handleAnalysisComplete}
          />
        )}
      </div>
    );
  }

  // Regular dashboard for existing users
  return (
    <div className="pb-6">
      <div className="max-w-4xl mx-auto">
        {/* Risk Score Card */}
        <div className="px-4 sm:px-6 lg:px-8 pt-6 pb-4">
          <div className="bg-gradient-to-br from-teal-500 via-cyan-500 to-blue-600 rounded-2xl p-6 sm:p-8 text-white shadow-lg">
            <div className="flex items-start justify-between mb-4">
              <div>
                <p className="text-cyan-100 text-sm sm:text-base">Current Risk Score</p>
                <div className="flex items-baseline gap-2 mt-2">
                  <p className="text-white text-5xl sm:text-6xl lg:text-7xl font-bold leading-none">
                    23
                  </p>
                  <div className="flex items-center gap-1">
                    <TrendingDown className="size-4 sm:size-5" />
                    <span className="text-sm sm:text-base">12%</span>
                  </div>
                </div>
              </div>
              <div className="px-3 py-1 bg-white/20 rounded-full backdrop-blur-sm">
                <span className="text-sm sm:text-base">Low Risk</span>
              </div>
            </div>
            <p className="text-cyan-100 text-sm sm:text-base">
              Great progress this week! Keep it up.
            </p>
          </div>
        </div>

        {/* Female-Specific Features */}
        {isFemaleAthlete && (
          <div className="px-4 sm:px-6 lg:px-8 pb-4">
            <WomensDashboardFeatures lastPeriodDate={lastPeriodDate} />
          </div>
        )}

        {/* Upload Exercise Video - Featured Section */}
        <div className="px-4 sm:px-6 lg:px-8 pb-6">
          <Card className="bg-gradient-to-br from-teal-50 via-cyan-50 to-blue-50 border-2 border-teal-200 shadow-xl">
            <CardContent className="p-6 sm:p-8">
              <div className="text-center space-y-4">
                <div className="flex justify-center">
                  <div className="p-4 bg-gradient-to-br from-teal-600 to-cyan-600 rounded-2xl shadow-lg">
                    <Upload className="size-8 sm:size-10 text-white" />
                  </div>
                </div>

                <div className="space-y-2">
                  <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">
                    Upload Exercise Video
                  </h2>
                  <p className="text-base sm:text-lg text-slate-600 max-w-2xl mx-auto">
                    Get instant AI-powered analysis of your exercise form and technique
                  </p>
                </div>

                <div className="flex flex-wrap justify-center gap-2 sm:gap-3 pt-2">
                  <Badge className="bg-teal-100 text-teal-700 hover:bg-teal-200 px-3 py-1 text-xs sm:text-sm">
                    <Sparkles className="size-3 mr-1" />
                    Real-time Analysis
                  </Badge>
                  <Badge className="bg-cyan-100 text-cyan-700 hover:bg-cyan-200 px-3 py-1 text-xs sm:text-sm">
                    <Video className="size-3 mr-1" />
                    Form Assessment
                  </Badge>
                  <Badge className="bg-blue-100 text-blue-700 hover:bg-blue-200 px-3 py-1 text-xs sm:text-sm">
                    <Heart className="size-3 mr-1" />
                    Injury Prevention
                  </Badge>
                </div>

                <Button
                  onClick={() => setIsUploadOpen(true)}
                  size="lg"
                  className="mt-4 w-full sm:w-auto bg-gradient-to-r from-teal-600 to-cyan-600 hover:from-teal-700 hover:to-cyan-700 text-white px-8 py-5 sm:py-6 text-base sm:text-lg font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all"
                >
                  <Upload className="size-5 sm:size-6 mr-2" />
                  Upload Your Video Now
                </Button>

                <p className="text-xs sm:text-sm text-slate-500 pt-2">
                  Upload videos of your exercises to receive personalized feedback and track your
                  progress
                </p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Coach Messages Section */}
        {userId && connectedCoaches.length > 0 && (
          <div className="px-4 sm:px-6 lg:px-8 pb-6">
            <CoachMessagesSection athleteId={userId} connectedCoaches={connectedCoaches} />
          </div>
        )}

        {/* Chart */}
        <div className="px-4 sm:px-6 lg:px-8 pb-6">
          <ParameterChart />
        </div>

        {/* Recent Uploads */}
        <div className="px-4 sm:px-6 lg:px-8">
          <RecentUploads uploads={uploads} />
        </div>
      </div>

      {/* Upload Sheet */}
      <VideoUploadSheet
        isOpen={isUploadOpen}
        onClose={() => setIsUploadOpen(false)}
        onUpload={handleVideoUpload}
      />

      {/* Analysis Results Modal */}
      {currentUpload && (
        <AnalysisResultsModal
          isOpen={isAnalysisModalOpen}
          onClose={handleAnalysisModalClose}
          exerciseType={currentUpload.exerciseType}
          fileName={currentUpload.file.name}
          onComplete={handleAnalysisComplete}
        />
      )}
    </div>
  );
}
