import { Card, CardContent } from "./ui/card";
import { Avatar, AvatarFallback } from "./ui/avatar";
import { Badge } from "./ui/badge";
import { MessageSquare, Clock, CheckCircle2 } from "lucide-react";

interface CoachFeedbackData {
  coachName: string;
  coachInitials: string;
  feedbackDate: string;
  feedbackTime: string;
  comments: string;
  recommendations: string[];
  status: "pending" | "reviewed";
}

interface CoachFeedbackProps {
  feedback?: CoachFeedbackData;
}

export function CoachFeedback({ feedback }: CoachFeedbackProps) {
  if (!feedback) return null;

  return (
    <Card className="border-2 border-purple-200 bg-gradient-to-br from-purple-50 to-pink-50">
      <CardContent className="pt-6">
        {feedback.status === "pending" ? (
          <div className="flex items-start gap-3">
            <div className="p-2 bg-purple-100 rounded-lg">
              <Clock className="size-6 text-purple-600 animate-pulse" />
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-1">
                <p className="text-purple-900">Sent to Coach for Review</p>
                <Badge
                  variant="outline"
                  className="text-xs bg-purple-100 text-purple-700 border-purple-300"
                >
                  Pending
                </Badge>
              </div>
              <p className="text-sm text-purple-700">
                Your coach {feedback.coachName} has been notified and will review your video
                shortly. You'll receive personalized feedback and recommendations.
              </p>
            </div>
          </div>
        ) : (
          <div>
            <div className="flex items-start gap-3 mb-4">
              <Avatar className="size-12">
                <AvatarFallback className="bg-gradient-to-br from-purple-500 to-pink-500 text-white">
                  {feedback.coachInitials}
                </AvatarFallback>
              </Avatar>
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <p className="text-purple-900">Coach Feedback</p>
                  <Badge
                    variant="outline"
                    className="text-xs bg-green-100 text-green-700 border-green-300"
                  >
                    <CheckCircle2 className="size-3 mr-1" />
                    Reviewed
                  </Badge>
                </div>
                <p className="text-sm text-purple-700">
                  {feedback.coachName} • {feedback.feedbackDate} at {feedback.feedbackTime}
                </p>
              </div>
            </div>

            <div className="space-y-4">
              <div className="p-4 bg-white rounded-xl border border-purple-200">
                <div className="flex items-start gap-2 mb-2">
                  <MessageSquare className="size-4 text-purple-600 mt-0.5 flex-shrink-0" />
                  <p className="text-sm text-purple-900">Coach's Comments</p>
                </div>
                <p className="text-sm text-slate-700 leading-relaxed">{feedback.comments}</p>
              </div>

              {feedback.recommendations && feedback.recommendations.length > 0 && (
                <div className="p-4 bg-white rounded-xl border border-purple-200">
                  <p className="text-sm text-purple-900 mb-3">Recommendations</p>
                  <ul className="space-y-2">
                    {feedback.recommendations.map((rec, index) => (
                      <li key={index} className="flex items-start gap-2 text-sm text-slate-700">
                        <span className="text-purple-600 mt-0.5">•</span>
                        <span>{rec}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
