import { Card, CardContent } from "./ui/card";
import { Avatar, AvatarFallback } from "./ui/avatar";
import { Badge } from "./ui/badge";
import { MessageSquare, Clock, CheckCircle2 } from "lucide-react";

interface CoachMessageData {
  coachName: string;
  coachInitials: string;
  messageDate: string;
  messageTime: string;
  message: string;
  status: "pending" | "sent";
}

interface CoachMessageProps {
  message?: CoachMessageData;
}

export function CoachMessage({ message }: CoachMessageProps) {
  if (!message) return null;

  return (
    <Card className="border-2 border-teal-200 bg-gradient-to-br from-teal-50 to-cyan-50">
      <CardContent className="pt-6">
        {message.status === "pending" ? (
          <div className="flex items-start gap-3">
            <div className="p-2 bg-teal-100 rounded-lg">
              <Clock className="size-6 text-teal-600 animate-pulse" />
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-1">
                <p className="text-teal-900">Message Being Sent</p>
                <Badge
                  variant="outline"
                  className="text-xs bg-teal-100 text-teal-700 border-teal-300"
                >
                  Pending
                </Badge>
              </div>
              <p className="text-sm text-teal-700">
                Your coach {message.coachName} is sending you a message. You'll be notified when it
                arrives.
              </p>
            </div>
          </div>
        ) : (
          <div>
            <div className="flex items-start gap-3 mb-4">
              <Avatar className="size-12">
                <AvatarFallback className="bg-gradient-to-br from-teal-500 to-cyan-500 text-white">
                  {message.coachInitials}
                </AvatarFallback>
              </Avatar>
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <p className="text-teal-900">Coach Message</p>
                  <Badge
                    variant="outline"
                    className="text-xs bg-green-100 text-green-700 border-green-300"
                  >
                    <CheckCircle2 className="size-3 mr-1" />
                    Received
                  </Badge>
                </div>
                <p className="text-sm text-teal-700">
                  {message.coachName} • {message.messageDate} at {message.messageTime}
                </p>
              </div>
            </div>

            <div className="space-y-4">
              <div className="p-4 bg-white rounded-xl border border-teal-200">
                <div className="flex items-start gap-2 mb-2">
                  <MessageSquare className="size-4 text-teal-600 mt-0.5 flex-shrink-0" />
                  <p className="text-sm text-teal-900">Coach's Message</p>
                </div>
                <p className="text-sm text-slate-700 leading-relaxed">{message.message}</p>
              </div>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
