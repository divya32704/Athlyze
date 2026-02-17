import { Card, CardContent } from "../ui/card";
import { Badge } from "../ui/badge";
import { Button } from "../ui/button";
import type {
  Activity,
  FlaggedAlert,
  Notification,
  TeamStats,
  UpcomingSession,
  FeedbackDue,
} from "../../types/dashboard";
import {
  AlertCircle,
  TrendingDown,
  Users,
  Activity as ActivityIcon,
  Calendar,
  Trophy,
  Bell,
  Video,
  CheckCircle,
  Clock,
  MessageSquare,
  ArrowRight,
} from "lucide-react";

// Activity Card Component
export function ActivityCard({ activity }: { activity: Activity }) {
  return (
    <div
      className={`bg-white rounded-lg p-2.5 flex items-center gap-2.5 border-l-4 ${
        activity.status === "flagged" ? "border-red-500" : "border-green-500"
      }`}
    >
      <div
        className={`w-9 h-9 rounded-full flex items-center justify-center text-white text-xs flex-shrink-0 ${
          activity.status === "flagged" ? "bg-red-600" : "bg-teal-600"
        }`}
      >
        {activity.initials}
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-sm text-slate-900">
          <span className="text-teal-700">{activity.athleteName}</span> {activity.action}
        </p>
        <p className="text-xs text-slate-500">{activity.time}</p>
      </div>
      {activity.status === "flagged" && (
        <AlertCircle className="size-5 text-red-600 flex-shrink-0" />
      )}
      {activity.status === "cleared" && (
        <CheckCircle className="size-5 text-green-600 flex-shrink-0" />
      )}
    </div>
  );
}

// Notification Card Component
export function NotificationCard({ notification }: { notification: Notification }) {
  return (
    <div
      className={`bg-white rounded-lg p-2.5 flex items-start gap-2.5 border-l-4 ${
        notification.priority === "high"
          ? "border-red-500"
          : notification.priority === "medium"
          ? "border-amber-500"
          : "border-teal-500"
      }`}
    >
      <div
        className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
          notification.priority === "high"
            ? "bg-red-100"
            : notification.priority === "medium"
            ? "bg-amber-100"
            : "bg-teal-100"
        }`}
      >
        {notification.type === "alert" && <AlertCircle className="size-4 text-red-600" />}
        {notification.type === "milestone" && <Trophy className="size-4 text-teal-600" />}
        {notification.type === "feedback" && <MessageSquare className="size-4 text-amber-600" />}
        {notification.type === "system" && <Bell className="size-4 text-teal-600" />}
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-sm text-slate-900">{notification.message}</p>
        <p className="text-xs text-slate-500">{notification.time}</p>
      </div>
    </div>
  );
}

// Team Stats Cards Component
export function TeamStatsOverview({ stats }: { stats: TeamStats }) {
  return (
    <div className="grid grid-cols-3 gap-3">
      <Card className="bg-gradient-to-br from-teal-50 to-cyan-50 border-2 border-teal-200">
        <CardContent className="pt-4 pb-4">
          <div className="text-center">
            <Users className="size-6 text-teal-600 mx-auto mb-1" />
            <p className="text-2xl text-teal-700">{stats.totalAthletes}</p>
            <p className="text-xs text-slate-600">Athletes</p>
          </div>
        </CardContent>
      </Card>
      <Card className="bg-gradient-to-br from-purple-50 to-pink-50 border-2 border-purple-200">
        <CardContent className="pt-4 pb-4">
          <div className="text-center">
            <Video className="size-6 text-purple-600 mx-auto mb-1" />
            <p className="text-2xl text-purple-700">{stats.averageRisk}%</p>
            <p className="text-xs text-slate-600">Avg Risk</p>
          </div>
        </CardContent>
      </Card>
      <Card className="bg-gradient-to-br from-green-50 to-emerald-50 border-2 border-green-200">
        <CardContent className="pt-4 pb-4">
          <div className="text-center">
            <TrendingDown className="size-6 text-green-600 mx-auto mb-1" />
            <p className="text-2xl text-green-700">{stats.improvingCount}</p>
            <p className="text-xs text-slate-600">Improving</p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

// Session Card Component
export function SessionCard({ session }: { session: UpcomingSession }) {
  return (
    <div
      className={`bg-white rounded-lg p-2.5 border-l-4 ${
        session.type === "team"
          ? "border-teal-500"
          : session.type === "individual"
          ? "border-purple-500"
          : "border-amber-500"
      }`}
    >
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <p className="text-sm text-slate-900">{session.title}</p>
          <p className="text-xs text-slate-600 mt-0.5">
            {session.date}, {session.time}
          </p>
          <div className="flex items-center gap-3 mt-1 text-xs text-slate-500">
            <span className="flex items-center gap-1">
              <Users className="size-3" />
              {session.attendees} {session.attendees === 1 ? "athlete" : "athletes"}
            </span>
            <span>•</span>
            <span>{session.location}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

// Feedback Due Card Component
export function FeedbackDueCard({
  feedback,
  onReview,
}: {
  feedback: FeedbackDue;
  onReview: () => void;
}) {
  return (
    <div className="bg-white rounded-lg p-2.5 border-l-4 border-red-500">
      <div className="flex items-start gap-2.5">
        <div className="w-8 h-8 bg-red-600 rounded-full flex items-center justify-center text-white text-xs flex-shrink-0">
          {feedback.initials}
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-sm text-slate-900">{feedback.athleteName}</p>
          <p className="text-xs text-slate-600">{feedback.videoTitle}</p>
          <p className="text-xs text-red-600 mt-0.5">Due: {feedback.dueDate}</p>
        </div>
        <Button
          size="sm"
          className="bg-gradient-to-r from-teal-600 to-cyan-600 hover:from-teal-700 hover:to-cyan-700 flex-shrink-0"
          onClick={onReview}
        >
          Review
        </Button>
      </div>
    </div>
  );
}

// Flagged Alert Card Component
export function FlaggedAlertCard({
  alert,
  onReview,
}: {
  alert: FlaggedAlert;
  onReview: () => void;
}) {
  return (
    <div
      className={`bg-white rounded-lg p-3 border-2 ${
        alert.severity === "high"
          ? "border-red-300"
          : alert.severity === "medium"
          ? "border-amber-300"
          : "border-yellow-300"
      }`}
    >
      <div className="flex items-start gap-2.5">
        <div
          className={`w-10 h-10 rounded-full flex items-center justify-center text-white flex-shrink-0 ${
            alert.severity === "high"
              ? "bg-red-600"
              : alert.severity === "medium"
              ? "bg-amber-600"
              : "bg-yellow-600"
          }`}
        >
          {alert.initials}
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between mb-1">
            <p className="text-sm text-slate-900">{alert.athleteName}</p>
            <Badge
              variant={alert.severity === "high" ? "destructive" : "secondary"}
              className="text-xs"
            >
              {alert.severity.toUpperCase()}
            </Badge>
          </div>
          <p className="text-sm text-red-700 mb-1">{alert.movement}</p>
          <div className="flex items-center gap-3 text-xs text-slate-600">
            <span>
              LESS Score: <span className="text-red-600">{alert.lessScore}/5</span>
            </span>
            <span>•</span>
            <span>{alert.time}</span>
          </div>
        </div>
        <Button size="sm" variant="outline" className="flex-shrink-0" onClick={onReview}>
          Review
        </Button>
      </div>
    </div>
  );
}

// View All Button Component
export function ViewAllButton({
  onClick,
  children,
}: {
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <Button variant="outline" className="w-full mt-2" onClick={onClick}>
      {children}
      <ArrowRight className="size-4 ml-2" />
    </Button>
  );
}
