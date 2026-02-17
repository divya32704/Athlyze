import { useState } from "react";
import { Card } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Input } from "./ui/input";
import {
  Users,
  UserCheck,
  UserPlus,
  TrendingUp,
  AlertTriangle,
  Video,
  Mail,
  Settings,
  Download,
  Search,
  BarChart3,
  Shield,
  Clock,
  CheckCircle,
  XCircle,
  MoreVertical,
  Eye,
  Trash2,
  Ban,
} from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "./ui/dropdown-menu";
import { toast } from "sonner";

interface AdminDashboardProps {
  onManageUsers?: () => void;
  onViewAnalytics?: () => void;
  onManageContent?: () => void;
}

export function AdminDashboard({
  onManageUsers,
  onViewAnalytics,
  onManageContent,
}: AdminDashboardProps) {
  const [searchQuery, setSearchQuery] = useState("");

  // Mock data - would come from API in production
  const stats = {
    totalUsers: 1247,
    activeAthletes: 892,
    activeCoaches: 143,
    newUsersThisWeek: 47,
    totalVideos: 8934,
    flaggedVideos: 23,
    systemHealth: 98.5,
    activeConnections: 456,
  };

  const recentUsers = [
    {
      id: "1",
      name: "Sarah Martinez",
      email: "sarah.m@example.com",
      type: "female_athlete",
      status: "active",
      joinedDate: "2025-10-28",
      lastActive: "2 hours ago",
    },
    {
      id: "2",
      name: "Coach Mike Thompson",
      email: "mthompson@university.edu",
      type: "coach",
      status: "active",
      joinedDate: "2025-10-27",
      lastActive: "1 hour ago",
    },
    {
      id: "3",
      name: "James Rodriguez",
      email: "j.rodriguez@example.com",
      type: "male_athlete",
      status: "pending",
      joinedDate: "2025-10-29",
      lastActive: "30 min ago",
    },
    {
      id: "4",
      name: "Emma Chen",
      email: "echen@example.com",
      type: "female_athlete",
      status: "active",
      joinedDate: "2025-10-26",
      lastActive: "5 hours ago",
    },
    {
      id: "5",
      name: "David Kim",
      email: "david.kim@example.com",
      type: "male_athlete",
      status: "suspended",
      joinedDate: "2025-09-15",
      lastActive: "3 days ago",
    },
  ];

  const systemAlerts = [
    {
      id: "1",
      type: "warning",
      message: "High number of flagged videos requiring review (23)",
      timestamp: "10 min ago",
    },
    {
      id: "2",
      type: "info",
      message: "Database backup completed successfully",
      timestamp: "2 hours ago",
    },
    {
      id: "3",
      type: "success",
      message: "System update deployed - v2.3.1",
      timestamp: "5 hours ago",
    },
  ];

  const handleUserAction = (action: string, userId: string, userName: string) => {
    switch (action) {
      case "view":
        toast.success(`Viewing details for ${userName}`, {
          description: "Opening user profile and activity history",
        });
        if (onManageUsers) onManageUsers();
        break;
      case "suspend":
        toast.success(`${userName} has been suspended`, {
          description: "User account access has been temporarily disabled",
        });
        break;
      case "delete":
        toast.error(`${userName} has been deleted`, {
          description: "All user data and videos have been permanently removed",
        });
        break;
      default:
        break;
    }
  };

  const getUserTypeLabel = (type: string) => {
    switch (type) {
      case "male_athlete":
        return "Male Athlete";
      case "female_athlete":
        return "Female Athlete";
      case "coach":
        return "Coach";
      default:
        return type;
    }
  };

  const getUserTypeBadge = (type: string) => {
    switch (type) {
      case "male_athlete":
        return "bg-blue-100 text-blue-700";
      case "female_athlete":
        return "bg-pink-100 text-pink-700";
      case "coach":
        return "bg-purple-100 text-purple-700";
      default:
        return "bg-slate-100 text-slate-700";
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "active":
        return { variant: "default" as const, className: "bg-green-100 text-green-700" };
      case "pending":
        return { variant: "secondary" as const, className: "bg-amber-100 text-amber-700" };
      case "suspended":
        return { variant: "destructive" as const, className: "bg-red-100 text-red-700" };
      default:
        return { variant: "outline" as const };
    }
  };

  return (
    <div className="p-6 space-y-6">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-slate-900 mb-1">Admin Dashboard</h1>
          <p className="text-slate-600">Platform overview and management</p>
        </div>
        <Button
          className="bg-gradient-to-r from-teal-600 to-cyan-600 hover:from-teal-700 hover:to-cyan-700"
          onClick={() => toast.success("Exporting platform data...")}
        >
          <Download className="size-4 mr-2" />
          Export Data
        </Button>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-2 gap-3">
        <Card className="p-4 bg-gradient-to-br from-teal-50 to-cyan-50 border-teal-100">
          <div className="flex items-start justify-between mb-2">
            <div className="p-2 bg-teal-100 rounded-lg">
              <Users className="size-5 text-teal-700" />
            </div>
            <TrendingUp className="size-4 text-teal-600" />
          </div>
          <p className="text-slate-900 mb-0.5">{stats.totalUsers.toLocaleString()}</p>
          <p className="text-xs text-slate-600">Total Users</p>
        </Card>

        <Card className="p-4 bg-gradient-to-br from-blue-50 to-indigo-50 border-blue-100">
          <div className="flex items-start justify-between mb-2">
            <div className="p-2 bg-blue-100 rounded-lg">
              <UserCheck className="size-5 text-blue-700" />
            </div>
            <TrendingUp className="size-4 text-blue-600" />
          </div>
          <p className="text-slate-900 mb-0.5">{stats.activeAthletes.toLocaleString()}</p>
          <p className="text-xs text-slate-600">Active Athletes</p>
        </Card>

        <Card className="p-4 bg-gradient-to-br from-purple-50 to-pink-50 border-purple-100">
          <div className="flex items-start justify-between mb-2">
            <div className="p-2 bg-purple-100 rounded-lg">
              <Shield className="size-5 text-purple-700" />
            </div>
            <TrendingUp className="size-4 text-purple-600" />
          </div>
          <p className="text-slate-900 mb-0.5">{stats.activeCoaches.toLocaleString()}</p>
          <p className="text-xs text-slate-600">Active Coaches</p>
        </Card>

        <Card className="p-4 bg-gradient-to-br from-green-50 to-emerald-50 border-green-100">
          <div className="flex items-start justify-between mb-2">
            <div className="p-2 bg-green-100 rounded-lg">
              <UserPlus className="size-5 text-green-700" />
            </div>
            <Badge className="bg-green-600 text-white text-xs">+{stats.newUsersThisWeek}</Badge>
          </div>
          <p className="text-slate-900 mb-0.5">{stats.newUsersThisWeek}</p>
          <p className="text-xs text-slate-600">New This Week</p>
        </Card>
      </div>

      {/* Platform Stats */}
      <Card className="p-4">
        <h2 className="text-slate-900 mb-4 flex items-center gap-2">
          <BarChart3 className="size-5 text-teal-600" />
          Platform Statistics
        </h2>
        <div className="grid grid-cols-2 gap-4">
          <div className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
            <div className="flex items-center gap-3">
              <Video className="size-4 text-slate-600" />
              <div>
                <p className="text-xs text-slate-600">Total Videos</p>
                <p className="text-slate-900">{stats.totalVideos.toLocaleString()}</p>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between p-3 bg-red-50 rounded-lg">
            <div className="flex items-center gap-3">
              <AlertTriangle className="size-4 text-red-600" />
              <div>
                <p className="text-xs text-red-600">Flagged Videos</p>
                <p className="text-red-700">{stats.flaggedVideos}</p>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
            <div className="flex items-center gap-3">
              <CheckCircle className="size-4 text-green-600" />
              <div>
                <p className="text-xs text-green-600">System Health</p>
                <p className="text-green-700">{stats.systemHealth}%</p>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
            <div className="flex items-center gap-3">
              <Users className="size-4 text-blue-600" />
              <div>
                <p className="text-xs text-blue-600">Active Now</p>
                <p className="text-blue-700">{stats.activeConnections}</p>
              </div>
            </div>
          </div>
        </div>
      </Card>

      {/* System Alerts */}
      <Card className="p-4">
        <h2 className="text-slate-900 mb-3 flex items-center gap-2">
          <AlertTriangle className="size-5 text-amber-600" />
          System Alerts
        </h2>
        <div className="space-y-2">
          {systemAlerts.map((alert) => (
            <div
              key={alert.id}
              className={`p-3 rounded-lg flex items-start gap-3 ${
                alert.type === "warning"
                  ? "bg-amber-50 border border-amber-200"
                  : alert.type === "success"
                  ? "bg-green-50 border border-green-200"
                  : "bg-blue-50 border border-blue-200"
              }`}
            >
              {alert.type === "warning" && (
                <AlertTriangle className="size-4 text-amber-600 mt-0.5" />
              )}
              {alert.type === "success" && <CheckCircle className="size-4 text-green-600 mt-0.5" />}
              {alert.type === "info" && <Settings className="size-4 text-blue-600 mt-0.5" />}
              <div className="flex-1">
                <p className="text-sm text-slate-900">{alert.message}</p>
                <p className="text-xs text-slate-500 mt-0.5 flex items-center gap-1">
                  <Clock className="size-3" />
                  {alert.timestamp}
                </p>
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* Recent Users */}
      <Card className="p-4">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-slate-900 flex items-center gap-2">
            <Users className="size-5 text-teal-600" />
            Recent Users
          </h2>
          {onManageUsers && (
            <Button variant="ghost" size="sm" onClick={onManageUsers}>
              View All
            </Button>
          )}
        </div>

        {/* Search */}
        <div className="relative mb-4">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-slate-400" />
          <Input
            placeholder="Search users..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-9"
          />
        </div>

        {/* Users List */}
        <div className="space-y-2">
          {recentUsers
            .filter(
              (user) =>
                user.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                user.email.toLowerCase().includes(searchQuery.toLowerCase())
            )
            .map((user) => (
              <div
                key={user.id}
                className="flex items-center justify-between p-3 bg-slate-50 rounded-lg hover:bg-slate-100 transition-colors"
              >
                <div className="flex items-center gap-3 flex-1 min-w-0">
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center ${getUserTypeBadge(
                      user.type
                    )}`}
                  >
                    {user.type === "coach" ? (
                      <Shield className="size-4" />
                    ) : (
                      <Users className="size-4" />
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-0.5">
                      <p className="text-sm text-slate-900 truncate">{user.name}</p>
                      <Badge className={`text-xs ${getStatusBadge(user.status).className}`}>
                        {user.status}
                      </Badge>
                    </div>
                    <p className="text-xs text-slate-500 truncate">{user.email}</p>
                    <p className="text-xs text-slate-400">
                      {getUserTypeLabel(user.type)} • Last active {user.lastActive}
                    </p>
                  </div>
                </div>

                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="sm" className="p-2">
                      <MoreVertical className="size-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuItem onClick={() => handleUserAction("view", user.id, user.name)}>
                      <Eye className="size-4 mr-2" />
                      View Details
                    </DropdownMenuItem>
                    <DropdownMenuItem
                      onClick={() => handleUserAction("suspend", user.id, user.name)}
                    >
                      <Ban className="size-4 mr-2" />
                      Suspend User
                    </DropdownMenuItem>
                    <DropdownMenuItem
                      onClick={() => handleUserAction("delete", user.id, user.name)}
                      className="text-red-600"
                    >
                      <Trash2 className="size-4 mr-2" />
                      Delete User
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
            ))}
        </div>
      </Card>

      {/* Quick Actions */}
      <Card className="p-4">
        <h2 className="text-slate-900 mb-3">Quick Actions</h2>
        <div className="grid grid-cols-2 gap-3">
          <Button variant="outline" className="justify-start h-auto py-3" onClick={onManageUsers}>
            <Users className="size-4 mr-2" />
            <span className="text-sm">Manage Users</span>
          </Button>
          <Button variant="outline" className="justify-start h-auto py-3" onClick={onViewAnalytics}>
            <BarChart3 className="size-4 mr-2" />
            <span className="text-sm">View Analytics</span>
          </Button>
          <Button variant="outline" className="justify-start h-auto py-3" onClick={onManageContent}>
            <Video className="size-4 mr-2" />
            <span className="text-sm">Manage Content</span>
          </Button>
          <Button
            variant="outline"
            className="justify-start h-auto py-3"
            onClick={() => {
              toast.success("Opening settings...");
              window.location.hash = "#settings";
            }}
          >
            <Settings className="size-4 mr-2" />
            <span className="text-sm">System Settings</span>
          </Button>
        </div>
      </Card>
    </div>
  );
}
