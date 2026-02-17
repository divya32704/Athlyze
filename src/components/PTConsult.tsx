import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Textarea } from "./ui/textarea";
import { Alert, AlertDescription } from "./ui/alert";
import {
  Phone,
  Video,
  Calendar,
  Clock,
  MessageSquare,
  Send,
  Star,
  MapPin,
  Award,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";
import { toast } from "sonner";

interface PTConsultProps {
  ptName?: string;
  ptInitials?: string;
}

export function PTConsult({ ptName = "Dr. Sarah Mitchell", ptInitials = "SM" }: PTConsultProps) {
  const [message, setMessage] = useState("");

  const handleSendMessage = () => {
    if (!message.trim()) {
      toast.error("Please enter a message");
      return;
    }
    toast.success(`Message sent to ${ptName}!`);
    setMessage("");
  };

  const handleCall = () => {
    window.location.href = "tel:5551234567";
  };

  const handleVideoCall = () => {
    toast.success("Starting video consultation...");
  };

  const pastConsultations = [
    {
      date: "Nov 8, 2024",
      time: "2:00 PM",
      duration: "30 min",
      type: "Video Call",
      status: "Completed",
      notes: "Discussed progress on Phase 2 exercises. Approved advancement to single-leg squats.",
      actionItems: [
        "Increase resistance on leg press",
        "Begin balance board exercises",
        "Continue ice after sessions",
      ],
    },
    {
      date: "Nov 1, 2024",
      time: "10:30 AM",
      duration: "45 min",
      type: "Video Call",
      status: "Completed",
      notes: "Mid-phase assessment. Good range of motion improvement. Minimal swelling reported.",
      actionItems: [
        "Add heel slides 3x daily",
        "Reduce pain medication",
        "Schedule next assessment",
      ],
    },
    {
      date: "Oct 25, 2024",
      time: "3:00 PM",
      duration: "30 min",
      type: "Video Call",
      status: "Completed",
      notes: "Phase 2 kick-off session. Reviewed new exercise protocol and safety guidelines.",
      actionItems: [
        "Start quad strengthening program",
        "Monitor pain levels daily",
        "Practice proper form",
      ],
    },
  ];

  return (
    <div className="p-4 space-y-4 max-w-4xl mx-auto">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Consult Your PT</h1>
        <p className="text-slate-600 text-sm">
          Connect with your physical therapist for guidance and support
        </p>
      </div>

      {/* PT Profile Card */}
      <Card className="border-2 border-teal-200 bg-gradient-to-br from-teal-50 to-cyan-50">
        <CardContent className="pt-4 pb-4">
          <div className="flex items-start gap-4">
            <div className="w-16 h-16 bg-teal-600 rounded-full flex items-center justify-center text-white text-xl font-bold flex-shrink-0">
              {ptInitials}
            </div>
            <div className="flex-1">
              <h2 className="text-xl font-bold text-slate-900">{ptName}</h2>
              <p className="text-sm text-slate-700 mb-1">ACL Rehabilitation Specialist</p>
              <div className="flex items-center gap-2 text-xs text-slate-600 mb-2">
                <Badge variant="outline" className="bg-white">
                  PT, DPT, OCS
                </Badge>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-3 mb-3">
                <div className="text-center">
                  <div className="flex items-center justify-center gap-1 mb-0.5">
                    <Star className="size-4 text-amber-500 fill-amber-500" />
                    <span className="text-sm font-semibold text-slate-900">4.9</span>
                  </div>
                  <p className="text-xs text-slate-600">127 reviews</p>
                </div>
                <div className="text-center">
                  <p className="text-sm font-semibold text-slate-900 mb-0.5">12 Years</p>
                  <p className="text-xs text-slate-600">Experience</p>
                </div>
                <div className="text-center">
                  <Award className="size-5 text-teal-600 mx-auto mb-0.5" />
                  <p className="text-xs text-slate-600">Certified</p>
                </div>
              </div>

              <div className="flex items-center gap-2 text-sm text-slate-700 mb-3">
                <MapPin className="size-4 text-slate-500" />
                <span>Downtown Sports Clinic</span>
                <span className="text-slate-400">•</span>
                <Phone className="size-4 text-slate-500" />
                <span>(555) 123-4567</span>
              </div>

              {/* Action Buttons */}
              <div className="grid grid-cols-2 gap-2">
                <Button variant="outline" className="bg-white" onClick={handleCall}>
                  <Phone className="size-4 mr-2" />
                  Call
                </Button>
                <Button
                  className="bg-gradient-to-r from-teal-600 to-cyan-600 hover:from-teal-700 hover:to-cyan-700"
                  onClick={handleVideoCall}
                >
                  <Video className="size-4 mr-2" />
                  Video Call
                </Button>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Next Scheduled Consultation */}
      <Card className="border-2 border-blue-200 bg-gradient-to-br from-blue-50 to-cyan-50">
        <CardHeader className="pb-3">
          <CardTitle className="text-lg">Next Scheduled Consultation</CardTitle>
        </CardHeader>
        <CardContent className="pt-0">
          <div className="flex items-start gap-3 mb-3">
            <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
              <Calendar className="size-5 text-blue-600" />
            </div>
            <div className="flex-1">
              <p className="text-sm font-semibold text-slate-900 mb-1">Weekly Progress Check-in</p>
              <div className="flex items-center gap-3 text-sm text-slate-700">
                <span>📅 Nov 15, 2024</span>
                <span className="text-slate-400">•</span>
                <div className="flex items-center gap-1">
                  <Clock className="size-4 text-slate-500" />
                  <span>2:30 PM</span>
                </div>
                <span className="text-slate-400">•</span>
                <span>30 min</span>
              </div>
              <Badge variant="outline" className="mt-2 bg-blue-100 text-blue-700 border-blue-200">
                <Video className="size-3 mr-1" />
                Video Call
              </Badge>
            </div>
          </div>
          <Button
            className="w-full bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700"
            onClick={handleVideoCall}
          >
            <Video className="size-4 mr-2" />
            Join Video Consultation
          </Button>
        </CardContent>
      </Card>

      {/* Recent Consultations */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-lg">Recent Consultations</CardTitle>
        </CardHeader>
        <CardContent className="pt-0 space-y-3">
          {pastConsultations.map((consultation, idx) => (
            <Card key={idx} className="border-slate-200">
              <CardContent className="pt-3 pb-3">
                <div className="flex items-start justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <div className="flex items-center gap-2 text-sm text-slate-700">
                      <Calendar className="size-4 text-slate-500" />
                      <span className="font-medium">{consultation.date}</span>
                      <span className="text-slate-400">•</span>
                      <Clock className="size-4 text-slate-500" />
                      <span>{consultation.time}</span>
                      <span className="text-slate-400">•</span>
                      <span className="text-slate-600">{consultation.duration}</span>
                    </div>
                  </div>
                  <Badge className="bg-green-100 text-green-700 border-green-200">
                    <CheckCircle2 className="size-3 mr-1" />
                    {consultation.status}
                  </Badge>
                </div>

                <Badge variant="outline" className="mb-2 bg-blue-50 text-blue-700 border-blue-200">
                  <Video className="size-3 mr-1" />
                  {consultation.type}
                </Badge>

                <div className="bg-slate-50 rounded-lg p-3 mb-2">
                  <p className="text-xs font-semibold text-slate-700 mb-1">Clinical Notes:</p>
                  <p className="text-xs text-slate-600">{consultation.notes}</p>
                </div>

                <div className="space-y-1">
                  <p className="text-xs font-semibold text-slate-700 mb-1">Action Items:</p>
                  {consultation.actionItems.map((item, itemIdx) => (
                    <div key={itemIdx} className="flex items-start gap-2 text-xs">
                      <CheckCircle2 className="size-3.5 text-green-600 flex-shrink-0 mt-0.5" />
                      <span className="text-slate-600">{item}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </CardContent>
      </Card>

      {/* Quick Questions */}
      <Card>
        <CardHeader className="pb-3">
          <div className="flex items-center gap-2">
            <MessageSquare className="size-5 text-teal-600" />
            <CardTitle className="text-lg">Have a Quick Question?</CardTitle>
          </div>
        </CardHeader>
        <CardContent className="pt-0 space-y-3">
          <div>
            <label className="text-sm font-medium text-slate-700 mb-2 block">
              Send a message to your PT
            </label>
            <Textarea
              placeholder="Type your question or concern here..."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              rows={4}
              className="resize-none"
            />
            <p className="text-xs text-slate-500 mt-1">
              Your PT will typically respond within 24 hours
            </p>
          </div>
          <Button
            className="w-full bg-gradient-to-r from-teal-600 to-cyan-600 hover:from-teal-700 hover:to-cyan-700"
            onClick={handleSendMessage}
            disabled={!message.trim()}
          >
            <Send className="size-4 mr-2" />
            Send Message
          </Button>
        </CardContent>
      </Card>

      {/* Emergency Support */}
      <Alert className="border-slate-200 bg-slate-50">
        <AlertCircle className="size-4 text-slate-600" />
        <AlertDescription className="text-xs text-slate-700">
          <span className="font-semibold">Emergency Support:</span> If you're experiencing severe
          pain, significant swelling, or any concerning symptoms, please contact your PT immediately
          at (555) 123-4567 or seek emergency medical attention.
        </AlertDescription>
      </Alert>
    </div>
  );
}
