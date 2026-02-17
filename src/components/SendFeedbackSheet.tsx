import { useState } from "react";
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from "./ui/sheet";
import { Button } from "./ui/button";
import { Textarea } from "./ui/textarea";
import { Label } from "./ui/label";
import { Badge } from "./ui/badge";
import { Card, CardContent } from "./ui/card";
import { MessageSquare, Send, AlertCircle } from "lucide-react";
import { toast } from "sonner";

interface SendFeedbackSheetProps {
  isOpen: boolean;
  onClose: () => void;
  onFeedbackSent?: (itemId: string) => void;
  itemId?: string;
  athleteName: string;
  athleteInitials: string;
  context: "video" | "fatigue";
  videoDetails?: {
    exerciseType: string;
    lessScore: number;
    slsScore: number;
    issues: string[];
  };
  fatigueDetails?: {
    level: string;
    notes: string;
  };
}

export function SendFeedbackSheet({
  isOpen,
  onClose,
  onFeedbackSent,
  itemId,
  athleteName,
  athleteInitials,
  context,
  videoDetails,
  fatigueDetails,
}: SendFeedbackSheetProps) {
  const [feedback, setFeedback] = useState("");
  const [recommendations, setRecommendations] = useState("");

  const handleSendFeedback = () => {
    if (!feedback.trim()) {
      toast.error("Please enter feedback before sending");
      return;
    }

    // Simulate sending feedback
    toast.success(`Feedback sent to ${athleteName}!`);

    // Notify parent component that feedback was sent
    if (onFeedbackSent && itemId) {
      onFeedbackSent(itemId);
    }

    setFeedback("");
    setRecommendations("");
    onClose();
  };

  return (
    <Sheet open={isOpen} onOpenChange={onClose}>
      <SheetContent side="bottom" className="h-[90vh] overflow-y-auto px-6">
        <SheetHeader className="px-0">
          <SheetTitle className="flex items-center gap-2">
            <MessageSquare className="size-5 text-teal-600" />
            Send Feedback to {athleteName}
          </SheetTitle>
          <SheetDescription>Provide personalized feedback and recommendations</SheetDescription>
        </SheetHeader>

        <div className="mt-6 space-y-4">
          {/* Athlete Info */}
          <Card className="border-2 border-teal-200 bg-gradient-to-r from-teal-50 to-cyan-50">
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-teal-600 rounded-full flex items-center justify-center text-white">
                  {athleteInitials}
                </div>
                <div className="flex-1">
                  <p className="text-sm text-slate-900">{athleteName}</p>
                  <p className="text-xs text-slate-600">
                    {context === "video" ? "Flagged Video Feedback" : "Fatigue Check-in Response"}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Context Details */}
          {context === "video" && videoDetails && (
            <Card className="border-2 border-red-200">
              <CardContent className="p-4 space-y-2">
                <div className="flex items-center gap-2 mb-2">
                  <AlertCircle className="size-4 text-red-600" />
                  <p className="text-sm text-slate-900">Video Analysis Summary</p>
                </div>
                <div className="bg-red-50 rounded-lg p-3 space-y-2">
                  <p className="text-sm text-slate-700">Exercise: {videoDetails.exerciseType}</p>
                  <div className="grid grid-cols-2 gap-2 text-xs">
                    <div>
                      <span className="text-slate-600">LESS Score: </span>
                      <span className="text-red-700">{videoDetails.lessScore}/5</span>
                    </div>
                    <div>
                      <span className="text-slate-600">SLS FPPA: </span>
                      <span className="text-red-700">{videoDetails.slsScore}°</span>
                    </div>
                  </div>
                  <div className="mt-2">
                    <p className="text-xs text-slate-600 mb-1">Issues Detected:</p>
                    <ul className="space-y-1">
                      {videoDetails.issues.map((issue, idx) => (
                        <li key={idx} className="text-xs text-red-700 flex items-start gap-1.5">
                          <span className="text-red-500">•</span>
                          <span>{issue}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          {context === "fatigue" && fatigueDetails && (
            <Card className="border-2 border-amber-200">
              <CardContent className="p-4 space-y-2">
                <div className="flex items-center gap-2 mb-2">
                  <AlertCircle className="size-4 text-amber-600" />
                  <p className="text-sm text-slate-900">Fatigue Report Summary</p>
                </div>
                <div className="bg-amber-50 rounded-lg p-3 space-y-2">
                  <div className="flex items-center gap-2">
                    <Badge
                      className={
                        fatigueDetails.level === "severe"
                          ? "bg-red-600"
                          : fatigueDetails.level === "moderate"
                          ? "bg-amber-600"
                          : "bg-yellow-600"
                      }
                    >
                      {fatigueDetails.level.charAt(0).toUpperCase() + fatigueDetails.level.slice(1)}{" "}
                      Fatigue
                    </Badge>
                  </div>
                  <p className="text-sm text-slate-700">{fatigueDetails.notes}</p>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Feedback Input */}
          <div className="space-y-2">
            <Label htmlFor="feedback">Your Feedback *</Label>
            <Textarea
              id="feedback"
              placeholder="Provide specific, actionable feedback for the athlete..."
              value={feedback}
              onChange={(e) => setFeedback(e.target.value)}
              rows={5}
              className="resize-none"
            />
            <p className="text-xs text-slate-500">
              Be specific and constructive. Include what they did well and areas to improve.
            </p>
          </div>

          {/* Recommendations Input */}
          <div className="space-y-2">
            <Label htmlFor="recommendations">Recommendations (Optional)</Label>
            <Textarea
              id="recommendations"
              placeholder="Suggest specific exercises, drills, or corrective actions..."
              value={recommendations}
              onChange={(e) => setRecommendations(e.target.value)}
              rows={4}
              className="resize-none"
            />
            <p className="text-xs text-slate-500">
              Suggest exercises, modifications, or next steps for the athlete.
            </p>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-3 pt-4 pb-8">
            <Button variant="outline" onClick={onClose} className="flex-1">
              Cancel
            </Button>
            <Button
              onClick={handleSendFeedback}
              className="flex-1 bg-gradient-to-r from-teal-600 to-cyan-600 hover:from-teal-700 hover:to-cyan-700"
            >
              <Send className="size-4 mr-2" />
              Send Feedback
            </Button>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
}
