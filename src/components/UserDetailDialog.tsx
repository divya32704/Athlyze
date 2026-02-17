import { useState } from "react";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "./ui/dialog";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Separator } from "./ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Card } from "./ui/card";
import {
  User,
  Mail,
  Calendar,
  MapPin,
  Phone,
  Shield,
  Activity,
  TrendingUp,
  Video,
  Clock,
  Award,
} from "lucide-react";

interface UserDetailDialogProps {
  isOpen: boolean;
  onClose: () => void;
  user: {
    id: string;
    name: string;
    email: string;
    type: string;
    status: string;
    joinedDate: string;
    lastActive: string;
    riskScore?: number;
    videosUploaded?: number;
    coachConnected?: string;
  };
}

export function UserDetailDialog({ isOpen, onClose, user }: UserDetailDialogProps) {
  const [activeTab, setActiveTab] = useState("overview");

  const isAthlete = user.type !== "coach";

  // Mock detailed data
  const activityHistory = [
    { date: "2025-10-30", action: "Video Upload", detail: "LESS Assessment" },
    { date: "2025-10-28", action: "Login", detail: "Mobile App" },
    { date: "2025-10-25", action: "Coach Connection", detail: "Connected with Coach Davis" },
    { date: "2025-10-22", action: "Risk Score Updated", detail: "Score improved to 45%" },
  ];

  const assessmentHistory = [
    { date: "2025-10-30", type: "LESS", score: 3, status: "cleared" },
    { date: "2025-10-24", type: "TJA", score: 4, status: "flagged" },
    { date: "2025-10-18", type: "SLS", score: 2, status: "cleared" },
    { date: "2025-10-12", type: "COD", score: 5, status: "cleared" },
  ];

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-3">
            <div className="p-2 bg-teal-100 rounded-lg">
              <User className="size-5 text-teal-700" />
            </div>
            <div>
              <p>{user.name}</p>
              <p className="text-sm text-slate-600 font-normal">{user.email}</p>
            </div>
          </DialogTitle>
          <DialogDescription>
            View complete user profile, activity history, and analytics
          </DialogDescription>
        </DialogHeader>

        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="activity">Activity</TabsTrigger>
            <TabsTrigger value="analytics">Analytics</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-4">
            {/* Basic Info */}
            <Card className="p-4">
              <h3 className="text-sm text-slate-900 mb-3">Basic Information</h3>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-slate-600 flex items-center gap-2">
                    <User className="size-4" />
                    User Type
                  </span>
                  <Badge variant="outline">{user.type}</Badge>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-slate-600 flex items-center gap-2">
                    <Shield className="size-4" />
                    Status
                  </span>
                  <Badge
                    className={
                      user.status === "active"
                        ? "bg-green-100 text-green-700"
                        : user.status === "pending"
                          ? "bg-amber-100 text-amber-700"
                          : "bg-red-100 text-red-700"
                    }
                  >
                    {user.status}
                  </Badge>
                </div>
                <Separator />
                <div className="flex items-center justify-between">
                  <span className="text-sm text-slate-600 flex items-center gap-2">
                    <Calendar className="size-4" />
                    Joined
                  </span>
                  <span className="text-sm text-slate-900">{user.joinedDate}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-slate-600 flex items-center gap-2">
                    <Clock className="size-4" />
                    Last Active
                  </span>
                  <span className="text-sm text-slate-900">{user.lastActive}</span>
                </div>
              </div>
            </Card>

            {/* Athlete-specific info */}
            {isAthlete && (
              <>
                <Card className="p-4">
                  <h3 className="text-sm text-slate-900 mb-3">Performance Metrics</h3>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-slate-600 flex items-center gap-2">
                        <Activity className="size-4" />
                        Current Risk Score
                      </span>
                      <span
                        className={`text-sm ${
                          (user.riskScore || 0) > 70
                            ? "text-red-600"
                            : (user.riskScore || 0) > 50
                              ? "text-amber-600"
                              : "text-green-600"
                        }`}
                      >
                        {user.riskScore}%
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-slate-600 flex items-center gap-2">
                        <Video className="size-4" />
                        Videos Uploaded
                      </span>
                      <span className="text-sm text-slate-900">{user.videosUploaded}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-slate-600 flex items-center gap-2">
                        <Award className="size-4" />
                        Coach Connection
                      </span>
                      <span className="text-sm text-slate-900">
                        {user.coachConnected || "Not connected"}
                      </span>
                    </div>
                  </div>
                </Card>
              </>
            )}

            {/* Contact Info */}
            <Card className="p-4">
              <h3 className="text-sm text-slate-900 mb-3">Contact Information</h3>
              <div className="space-y-3">
                <div className="flex items-start gap-2">
                  <Mail className="size-4 text-slate-600 mt-0.5" />
                  <div>
                    <p className="text-xs text-slate-600">Email</p>
                    <p className="text-sm text-slate-900">{user.email}</p>
                  </div>
                </div>
                <div className="flex items-start gap-2">
                  <Phone className="size-4 text-slate-600 mt-0.5" />
                  <div>
                    <p className="text-xs text-slate-600">Phone</p>
                    <p className="text-sm text-slate-900">(555) 123-4567</p>
                  </div>
                </div>
                <div className="flex items-start gap-2">
                  <MapPin className="size-4 text-slate-600 mt-0.5" />
                  <div>
                    <p className="text-xs text-slate-600">Location</p>
                    <p className="text-sm text-slate-900">New Orleans, LA 70115</p>
                  </div>
                </div>
              </div>
            </Card>
          </TabsContent>

          <TabsContent value="activity" className="space-y-3">
            <h3 className="text-sm text-slate-900">Recent Activity</h3>
            {activityHistory.map((activity, index) => (
              <Card key={index} className="p-3">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-sm text-slate-900 mb-1">{activity.action}</p>
                    <p className="text-xs text-slate-600">{activity.detail}</p>
                  </div>
                  <Badge variant="outline" className="text-xs">
                    {activity.date}
                  </Badge>
                </div>
              </Card>
            ))}
          </TabsContent>

          <TabsContent value="analytics" className="space-y-3">
            {isAthlete && (
              <>
                <h3 className="text-sm text-slate-900">Assessment History</h3>
                {assessmentHistory.map((assessment, index) => (
                  <Card key={index} className="p-3">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm text-slate-900 mb-1">{assessment.type} Assessment</p>
                        <p className="text-xs text-slate-600">Score: {assessment.score}</p>
                      </div>
                      <div className="text-right">
                        <Badge
                          className={
                            assessment.status === "cleared"
                              ? "bg-green-100 text-green-700"
                              : "bg-red-100 text-red-700"
                          }
                        >
                          {assessment.status}
                        </Badge>
                        <p className="text-xs text-slate-600 mt-1">{assessment.date}</p>
                      </div>
                    </div>
                  </Card>
                ))}
              </>
            )}
          </TabsContent>
        </Tabs>

        <div className="flex gap-2 mt-4">
          <Button variant="outline" onClick={onClose} className="flex-1">
            Close
          </Button>
          <Button className="flex-1 bg-gradient-to-r from-teal-600 to-cyan-600">
            Export Report
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
