import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Label } from "./ui/label";
import { RadioGroup, RadioGroupItem } from "./ui/radio-group";
import { ArrowLeft, CheckCircle2, Circle, Video, Upload, X } from "lucide-react";
import { toast } from "sonner";

interface MilestoneAssessmentProps {
  onBack?: () => void;
  phaseNumber?: number;
  phaseTitle?: string;
}

interface AssessmentAnswers {
  painLevel: string;
  swelling: string;
  confidence: string;
  stability: string;
  dailyActivities: string;
}

export function MilestoneAssessment({
  onBack,
  phaseNumber = 2,
  phaseTitle = "Strength & Mobility Building",
}: MilestoneAssessmentProps) {
  const [currentStep, setCurrentStep] = useState<1 | 2>(1);
  const [answers, setAnswers] = useState<AssessmentAnswers>({
    painLevel: "",
    swelling: "",
    confidence: "",
    stability: "",
    dailyActivities: "",
  });
  const [uploadedVideo, setUploadedVideo] = useState<File | null>(null);

  const questions = [
    {
      id: "painLevel",
      question: "How would you rate your current pain level during exercises?",
      options: [
        { value: "none", label: "No pain (0/10)" },
        { value: "mild", label: "Mild pain (1-3/10)" },
        { value: "moderate", label: "Moderate pain (4-6/10)" },
        { value: "severe", label: "Severe pain (7-10/10)" },
      ],
    },
    {
      id: "swelling",
      question: "Do you experience any swelling after exercises?",
      options: [
        { value: "none", label: "No swelling" },
        { value: "minimal", label: "Minimal swelling" },
        { value: "moderate", label: "Moderate swelling" },
        { value: "significant", label: "Significant swelling" },
      ],
    },
    {
      id: "confidence",
      question: "How confident do you feel performing movements on your injured leg?",
      options: [
        { value: "very", label: "Very confident" },
        { value: "somewhat", label: "Somewhat confident" },
        { value: "notVery", label: "Not very confident" },
        { value: "notAtAll", label: "Not confident at all" },
      ],
    },
    {
      id: "stability",
      question: "How stable does your knee feel during activities?",
      options: [
        { value: "veryStable", label: "Very stable" },
        { value: "mostlyStable", label: "Mostly stable" },
        { value: "somewhatUnstable", label: "Somewhat unstable" },
        { value: "veryUnstable", label: "Very unstable" },
      ],
    },
    {
      id: "dailyActivities",
      question: "Can you perform daily activities without limitations?",
      options: [
        { value: "yes", label: "Yes, no limitations" },
        { value: "minor", label: "Minor limitations" },
        { value: "moderate", label: "Moderate limitations" },
        { value: "significant", label: "Significant limitations" },
      ],
    },
  ];

  const allQuestionsAnswered = Object.values(answers).every((answer) => answer !== "");

  const handleContinueToVideo = () => {
    if (!allQuestionsAnswered) {
      toast.error("Please answer all questions before continuing");
      return;
    }
    setCurrentStep(2);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      // Check file size (e.g., max 100MB)
      if (file.size > 100 * 1024 * 1024) {
        toast.error("File size must be less than 100MB");
        return;
      }
      // Check file type
      if (!file.type.startsWith("video/")) {
        toast.error("Please upload a video file");
        return;
      }
      setUploadedVideo(file);
      toast.success("Video uploaded successfully!");
    }
  };

  const handleSubmitAssessment = () => {
    if (!uploadedVideo) {
      toast.error("Please upload a movement test video");
      return;
    }
    toast.success("Assessment submitted! Your PT will review it soon.");
    setTimeout(() => {
      if (onBack) onBack();
    }, 1500);
  };

  return (
    <div className="p-4 space-y-4 max-w-3xl mx-auto">
      {/* Header */}
      <div>
        <Button variant="ghost" size="sm" className="mb-2 -ml-2" onClick={onBack}>
          <ArrowLeft className="size-4 mr-1" />
          Back to Dashboard
        </Button>
        <div className="flex items-center gap-2 mb-1">
          <Badge variant="secondary">Phase {phaseNumber}</Badge>
          <h1 className="text-2xl font-bold text-slate-900">Phase Progression Assessment</h1>
        </div>
        <p className="text-slate-600 text-sm">{phaseTitle}</p>
      </div>

      {/* Progress Indicator */}
      <Card>
        <CardContent className="pt-4 pb-4">
          <div className="flex items-center justify-center gap-4">
            <div className="flex items-center gap-2">
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center ${
                  currentStep === 1 ? "bg-teal-600 text-white" : "bg-green-100 text-green-700"
                }`}
              >
                {currentStep === 2 ? (
                  <CheckCircle2 className="size-5" />
                ) : (
                  <span className="text-sm font-semibold">1</span>
                )}
              </div>
              <span
                className={`text-sm font-medium ${
                  currentStep === 1 ? "text-slate-900" : "text-slate-600"
                }`}
              >
                Questions
              </span>
            </div>
            <div className="h-0.5 w-16 bg-slate-200"></div>
            <div className="flex items-center gap-2">
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center ${
                  currentStep === 2 ? "bg-teal-600 text-white" : "bg-slate-200 text-slate-500"
                }`}
              >
                <span className="text-sm font-semibold">2</span>
              </div>
              <span
                className={`text-sm font-medium ${
                  currentStep === 2 ? "text-slate-900" : "text-slate-500"
                }`}
              >
                Video Upload
              </span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Step 1: Questionnaire */}
      {currentStep === 1 && (
        <div className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Assessment Questions</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              {questions.map((q, idx) => (
                <div key={q.id} className="space-y-3">
                  <Label className="text-sm font-semibold text-slate-900">
                    {idx + 1}. {q.question}
                  </Label>
                  <RadioGroup
                    value={answers[q.id as keyof AssessmentAnswers]}
                    onValueChange={(value: string) => setAnswers({ ...answers, [q.id]: value })}
                  >
                    {q.options.map((option) => (
                      <div key={option.value} className="flex items-center space-x-2">
                        <RadioGroupItem value={option.value} id={`${q.id}-${option.value}`} />
                        <Label
                          htmlFor={`${q.id}-${option.value}`}
                          className="text-sm text-slate-700 font-normal cursor-pointer"
                        >
                          {option.label}
                        </Label>
                      </div>
                    ))}
                  </RadioGroup>
                  {idx < questions.length - 1 && (
                    <div className="border-b border-slate-200 pt-2"></div>
                  )}
                </div>
              ))}
            </CardContent>
          </Card>

          <Button
            className="w-full bg-gradient-to-r from-teal-600 to-cyan-600 hover:from-teal-700 hover:to-cyan-700"
            onClick={handleContinueToVideo}
          >
            Continue to Video Upload
          </Button>
        </div>
      )}

      {/* Step 2: Video Upload */}
      {currentStep === 2 && (
        <div className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Movement Test Video</CardTitle>
            </CardHeader>
            <CardContent>
              {!uploadedVideo ? (
                <div className="border-2 border-dashed border-slate-300 rounded-lg p-8 text-center hover:border-teal-400 transition-colors">
                  <label htmlFor="video-upload" className="cursor-pointer block">
                    <div className="w-16 h-16 bg-teal-100 rounded-full flex items-center justify-center mx-auto mb-3">
                      <Video className="size-8 text-teal-600" />
                    </div>
                    <p className="text-sm font-medium text-slate-900 mb-1">
                      Upload a movement test video
                    </p>
                    <p className="text-xs text-slate-600 mb-3">
                      Your PT will analyze your form and technique
                    </p>
                    <div className="inline-flex items-center gap-2 px-4 py-2 bg-teal-600 text-white rounded-lg text-sm font-medium hover:bg-teal-700">
                      <Upload className="size-4" />
                      Choose Video
                    </div>
                    <p className="text-xs text-slate-500 mt-3">
                      Supported formats: MP4, MOV, AVI (Max 100MB)
                    </p>
                    <input
                      id="video-upload"
                      type="file"
                      accept="video/*"
                      className="hidden"
                      onChange={handleFileChange}
                    />
                  </label>
                </div>
              ) : (
                <div className="border-2 border-green-200 bg-green-50 rounded-lg p-4">
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0">
                      <CheckCircle2 className="size-6 text-green-600" />
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-medium text-slate-900">{uploadedVideo.name}</p>
                      <p className="text-xs text-slate-600 mt-0.5">
                        {(uploadedVideo.size / (1024 * 1024)).toFixed(2)} MB
                      </p>
                    </div>
                    <Button variant="ghost" size="sm" onClick={() => setUploadedVideo(null)}>
                      <X className="size-4" />
                    </Button>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          <div className="flex gap-3">
            <Button variant="outline" className="flex-1" onClick={() => setCurrentStep(1)}>
              Back to Questions
            </Button>
            <Button
              className="flex-1 bg-gradient-to-r from-teal-600 to-cyan-600 hover:from-teal-700 hover:to-cyan-700"
              onClick={handleSubmitAssessment}
              disabled={!uploadedVideo}
            >
              Submit Assessment
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
